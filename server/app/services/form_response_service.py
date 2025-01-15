import math
from calendar import monthrange
from datetime import date, datetime
from typing import Any, Dict, Optional

from fastapi_pagination.ext.sqlalchemy import paginate
from fastapi_pagination.links import Page
from pydantic import UUID4
from sqlalchemy import distinct, extract, func, select
from sqlalchemy.orm import Session, joinedload

from app.exceptions import FormNotFoundException, FormValidationError
from app.models import (
    Form,
    FormQuestion,
    FormQuestionOption,
    FormSubmission,
    FormSubmissionAnswer,
    QuestionType,
    User,
)
from app.schemas.form_response_schemas import (
    DailySubmissionCount,
    FormResponseFilter,
    FormResponseListRead,
    FormSubmissionsCount,
)


class ResponseFilter:
    pass


class FormSubmissionService:
    def __init__(self, session: Session) -> None:
        from app.services import FormService, QuestionService

        self.model = FormSubmission
        self.session = session
        self.form_service = FormService(session)
        self.question_service = QuestionService(session)

    # def get_paginated_list

    def paginated_list(
        self,
        form_id: UUID4,
        form_response_filter: FormResponseFilter,
        current_user: User,
    ) -> Page[FormResponseListRead]:
        """Get paginated list of form responses for a specific form"""
        # First verify user has access to the form
        form = self.form_service.retrieve(form_id, current_user)

        query = (
            select(self.model)
            .options(
                joinedload(self.model.answers).joinedload(
                    FormSubmissionAnswer.selected_options
                ),
                joinedload(self.model.answers).joinedload(
                    FormSubmissionAnswer.question
                ),
            )
            .filter(self.model.form_id == form.form_id)
        )

        # Apply filters and sorting
        query = form_response_filter.filter(query)
        query = form_response_filter.sort(query)

        return paginate(self.session, query)

    def create_response(
        self, slug: str, answers: Dict[str, Any]
    ) -> FormSubmission:
        """
        Create a form response

        Args:
            slug: Form slug
            answers: Dictionary of question_id: answer_value

        Returns:
            Created FormResponse instance
        """
        # Retrieve the form
        form = self.form_service.public_retrieve_by_slug(slug)

        # Create form response
        form_response = FormSubmission(form_id=form.form_id)
        self.session.add(form_response)
        self.session.flush()  # To get form_response_id

        # Validate and create answers

        self._process_answers(form_response, form, answers)

        # Try to complete the response if all required questions are answered
        form_response.complete()

        self.session.commit()
        self.session.refresh(form_response)

        return form_response

    def _process_answers(
        self,
        form_response: FormSubmission,
        form: Form,
        answers: Dict[str, Any],
    ):
        """
        Process and validate answers for a form response

        Args:
            form_response: FormResponse instance
            form: Form instance
            answers: Dictionary of question_id: answer_value
        """
        # Validate answers against form questions
        for question in form.questions:
            question_id = str(question.form_question_id)

            # Check if answer exists for the question
            if question_id not in answers:
                if question.is_required:
                    raise FormValidationError(
                        f"Required question: '{question.title}' not answered"
                    )
                continue

            answer_value = answers[question_id]

            # Create answer
            answer = FormSubmissionAnswer(
                response_id=form_response.form_response_id,
                question_id=question.form_question_id,
            )
            self.session.add(answer)

            # Handle different question types
            if question.type == QuestionType.TEXT:
                answer.text_value = str(answer_value)
            elif question.type == QuestionType.NUMBER:
                answer.text_value = str(answer_value)
            elif question.type == QuestionType.SELECT:
                self._process_select_answer(answer, question, answer_value)
            elif question.type == QuestionType.MULTI_SELECT:
                self._process_select_answer(answer, question, answer_value)

    def _process_select_answer(
        self,
        answer: FormSubmissionAnswer,
        question: FormQuestion,
        answer_value: Any,
    ):
        """
        Process SELECT and MULTI_SELECT type answers

        Args:
            answer: Answer instance
            question: Question instance
            answer_value: Selected option(s)
        """
        # Ensure answer_value is a list for both single and multi-select
        selected_values = (
            answer_value if isinstance(answer_value, list) else [answer_value]
        )

        # Validate selected options
        options = (
            self.session.query(FormQuestionOption)
            .filter(
                FormQuestionOption.form_question_option_id.in_(
                    selected_values
                ),
                FormQuestionOption.question_id == question.form_question_id,
            )
            .all()
        )

        if len(options) != len(selected_values):
            raise FormValidationError("Invalid options selected")

        # Add selected options to the answer
        answer.selected_options = options

    def get_response_by_id(
        self, response_id: UUID4, current_user: Any
    ) -> FormSubmission:
        """
        Retrieve a form response by its ID

        Args:
            response_id: ID of the form response
            current_user: User retrieving the response

        Returns:
            FormResponse instance
        """
        response = (
            self.session.query(FormSubmission)
            .filter(FormSubmission.form_submission_id == response_id)
            .first()
        )

        if not response:
            raise FormNotFoundException()

        return response

    def list_submissions_count(
        self,
        form_id: UUID4,
        year: Optional[int] = None,
        month: Optional[int] = None,
        current_user: User = None,
    ) -> FormSubmissionsCount:
        """
        Get analytics for form submissions grouped by day.
        Returns all days of the month with their submission counts.
        """
        # Get current date for default values
        current_date = datetime.utcnow()
        selected_year = year or current_date.year
        selected_month = month or current_date.month

        # First verify user has access to the form
        form = self.form_service.retrieve(form_id, current_user)
        published_form_id = form.published_form_id or form.form_id

        # Get all submissions for the month
        query = (
            select(
                func.date_trunc("day", self.model.created_at).label("date"),
                func.count(self.model.form_response_id).label("count"),
            )
            .where(self.model.form_id == published_form_id)
            .where(extract("year", self.model.created_at) == selected_year)
            .where(extract("month", self.model.created_at) == selected_month)
            .group_by(func.date_trunc("day", self.model.created_at))
        )

        # Execute query and convert to dict for easy lookup
        results = self.session.execute(query).all()
        counts_by_date = {row.date.date(): row.count for row in results}

        # Get the number of days in the selected month
        _, days_in_month = monthrange(selected_year, selected_month)

        # Create list of all days in month with their counts
        items = []
        for day in range(1, days_in_month + 1):
            current_date = date(selected_year, selected_month, day)
            items.append(
                DailySubmissionCount(
                    date=current_date.strftime("%Y-%m-%d"),
                    count=counts_by_date.get(current_date, 0),
                )
            )

        # Calculate total submissions
        total_submissions = sum(counts_by_date.values())

        return FormSubmissionsCount(
            items=items,
            total=total_submissions,
            selected_year=selected_year,
            selected_month=selected_month,
        )

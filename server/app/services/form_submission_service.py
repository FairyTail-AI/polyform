from calendar import monthrange
from datetime import date, datetime
from typing import Any, Dict, List, Optional

from fastapi_pagination.ext.sqlalchemy import paginate
from fastapi_pagination.links import Page
from pydantic import UUID4
from sqlalchemy import extract, func, select
from sqlalchemy.orm import Session, joinedload

from app.exceptions import FormNotFoundException, FormValidationError
from app.models import (
    FormSubmission,
    FormSubmissionAnswer,
    PublicForm,
    PublicFormQuestion,
    PublicFormQuestionOption,
    QuestionType,
    User,
)
from app.schemas import (
    DailySubmissionCount,
    FormSubmissionFilter,
    FormSubmissionListRead,
    FormSubmissionsCount,
)


class FormSubmissionService:
    def __init__(self, session: Session) -> None:
        from app.services import FormService, PublicFormService

        self.model = FormSubmission
        self.session = session
        self.form_service = FormService(session)
        self.public_form_service = PublicFormService(session)

    def create(self, slug: str, answers: Dict[str, Any]) -> FormSubmission:
        """Create a form submission for a public form"""
        # Retrieve the public form with ordered questions
        public_form = self.form_service.public_retrieve_by_slug(slug)

        # Get ordered questions
        ordered_questions = (
            self.session.query(PublicFormQuestion)
            .filter(PublicFormQuestion.form_id == public_form.public_form_id)
            .order_by(PublicFormQuestion.order)
            .all()
        )

        # Create form submission
        submission = FormSubmission(
            public_form_id=public_form.public_form_id,
            started_at=datetime.utcnow(),
        )
        self.session.add(submission)
        self.session.flush()

        # Process answers in order
        self._process_answers(submission, ordered_questions, answers)

        # Mark submission as completed
        submission.created_at = datetime.utcnow()

        self.session.commit()
        self.session.refresh(submission)
        return submission

    def _process_answers(
        self,
        submission: FormSubmission,
        ordered_questions: List[PublicFormQuestion],
        answers: Dict[str, Any],
    ) -> None:
        """Process and validate answers for a form submission"""
        for question in ordered_questions:
            question_id = str(question.public_form_question_id)

            # Check required questions
            if question_id not in answers:
                if question.is_required:
                    raise FormValidationError(
                        f"Required question: '{question.title}' not answered"
                    )
                continue

            answer_value = answers[question_id]

            # Validate answer value is not empty
            if answer_value is None or (
                isinstance(answer_value, str) and not answer_value.strip()
            ):
                if question.is_required:
                    raise FormValidationError(
                        f"Required question: '{question.title}' cannot be empty"
                    )
                continue

            # Create answer
            answer = FormSubmissionAnswer(
                form_submission_id=submission.form_submission_id,
                question_id=question.public_form_question_id,
            )
            self.session.add(answer)

            # Handle different question types
            if question.type in [QuestionType.TEXT, QuestionType.NUMBER]:
                # For NUMBER type, validate it's actually a number
                if question.type == QuestionType.NUMBER:
                    try:
                        float(str(answer_value))
                    except (ValueError, TypeError):
                        raise FormValidationError(
                            f"Question '{question.title}' requires a numeric value"
                        )
                answer.text_value = str(answer_value)
            elif question.type in [
                QuestionType.SELECT,
                QuestionType.MULTI_SELECT,
            ]:
                self._process_select_answer(answer, question, answer_value)

    def _process_select_answer(
        self,
        answer: FormSubmissionAnswer,
        question: PublicFormQuestion,
        answer_value: Any,
    ) -> None:
        """Process SELECT and MULTI_SELECT type answers"""
        # Ensure answer_value is a list for MULTI_SELECT or single value for SELECT
        if question.type == QuestionType.MULTI_SELECT:
            if not isinstance(answer_value, list):
                raise FormValidationError(
                    f"Question '{question.title}' requires multiple selections"
                )
            selected_values = answer_value
        else:  # SELECT
            if isinstance(answer_value, list):
                raise FormValidationError(
                    f"Question '{question.title}' requires a single selection"
                )
            selected_values = [answer_value]

        # Validate selected options
        options = (
            self.session.query(PublicFormQuestionOption)
            .filter(
                PublicFormQuestionOption.public_form_question_option_id.in_(
                    selected_values
                ),
                PublicFormQuestionOption.question_id
                == question.public_form_question_id,
            )
            .all()
        )

        if len(options) != len(selected_values):
            raise FormValidationError(
                f"Invalid options selected for question: '{question.title}'"
            )

        answer.selected_options = options

    def paginated_list(
        self,
        public_form_id: UUID4,
        form_submission_filter: FormSubmissionFilter,
        current_user: User,
    ) -> Page[FormSubmissionListRead]:
        """Get paginated list of form submissions"""
        # Verify user has access to the form
        public_form = self.public_form_service.retrieve(public_form_id)

        if not public_form:
            raise FormNotFoundException("No published form found")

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
            .filter(self.model.public_form_id == public_form.public_form_id)
        )

        # Apply filters and sorting
        query = form_submission_filter.filter(query)
        query = form_submission_filter.sort(query)

        return paginate(self.session, query)

    def list_submissions_count(
        self,
        form_id: UUID4,
        year: Optional[int] = None,
        month: Optional[int] = None,
        current_user: User = None,
    ) -> FormSubmissionsCount:
        """Get submissions count analytics"""
        # Verify user has access and get public form
        form = self.form_service.retrieve(form_id, current_user)

        if not form.public_form:
            raise FormNotFoundException("No published form found")

        # Use current date for default values
        current_date = datetime.utcnow()
        selected_year = year or current_date.year
        selected_month = month or current_date.month

        # Get submissions count by day
        query = (
            select(
                func.date_trunc("day", self.model.created_at).label("date"),
                func.count(self.model.form_submission_id).label("count"),
            )
            .where(
                self.model.public_form_id == form.public_form.public_form_id
            )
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

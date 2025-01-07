from typing import Any, Dict
from uuid import UUID

from sqlalchemy.orm import Session

from app.exceptions import FormNotFoundException, FormValidationError
from app.models import Answer, Form, FormResponse, Option, Question


class FormResponseService:
    def __init__(self, session: Session) -> None:
        from app.services import FormService, QuestionService

        self.session = session
        self.form_service = FormService(session)
        self.question_service = QuestionService(session)

    def create_response(
        self, slug: str, answers: Dict[str, Any]
    ) -> FormResponse:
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
        form_response = FormResponse(form_id=form.form_id)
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
        self, form_response: FormResponse, form: Form, answers: Dict[str, Any]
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
            question_id = str(question.question_id)

            # Check if answer exists for the question
            if question_id not in answers:
                if question.is_required:
                    raise FormValidationError(
                        f"Required question: '{question.title}' not answered"
                    )
                continue

            answer_value = answers[question_id]

            # Create answer
            answer = Answer(
                response_id=form_response.form_response_id,
                question_id=question.question_id,
            )
            self.session.add(answer)

            # Handle different question types
            if question.type in ["SELECT", "MULTI_SELECT"]:
                self._process_select_answer(answer, question, answer_value)
            elif question.type == "TEXT":
                answer.text_value = str(answer_value)
            elif question.type == "NUMBER":
                answer.text_value = str(answer_value)
            elif question.type == "BOOLEAN":
                answer.text_value = str(answer_value)

    def _process_select_answer(
        self, answer: Answer, question: Question, answer_value: Any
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
            self.session.query(Option)
            .filter(
                Option.option_id.in_(selected_values),
                Option.question_id == question.question_id,
            )
            .all()
        )

        if len(options) != len(selected_values):
            raise FormValidationError("Invalid options selected")

        # Add selected options to the answer
        answer.selected_options = options

    def get_response_by_id(
        self, response_id: UUID, current_user: Any
    ) -> FormResponse:
        """
        Retrieve a form response by its ID

        Args:
            response_id: ID of the form response
            current_user: User retrieving the response

        Returns:
            FormResponse instance
        """
        response = (
            self.session.query(FormResponse)
            .filter(FormResponse.form_response_id == response_id)
            .first()
        )

        if not response:
            raise FormNotFoundException()

        return response

from typing import List, Optional, Type

from pydantic import UUID4
from sqlalchemy.orm import Session, joinedload

from app.exceptions import FormNotFoundException, PermissionDeniedException
from app.models import Form, Question, User
from app.schemas import FormQuestionCreate


class QuestionService:
    def __init__(self, session: Session) -> None:
        self.model = Question
        self.session = session

    def __get_or_throw_404(self, pk: UUID4) -> Type[Question]:
        """Get question by ID with form relationship loaded"""
        # Check if user has access to the form

        instance = (
            self.session.query(self.model)
            .filter(self.model.question_id == pk)
            .first()
        )

        if not instance:
            raise FormNotFoundException()

        return instance

    def get_latest_by_order(self, form_id: UUID4) -> Optional[Question]:
        """
        Get the latest question for a form based on order number

        Args:
            form_id: UUID of the form

        Returns:
            Latest Question object or None if form has no questions
        """
        return (
            self.session.query(self.model)
            .filter(self.model.form_id == form_id)
            .order_by(self.model.order.desc())
            .first()
        )

    def create_by_form_id(
        self, form_id: UUID4, question_data: FormQuestionCreate
    ) -> Question:
        """Create a new question for form"""

        # Get existing questions to determine the next order number
        latest_question = self.get_latest_by_order(form_id)
        next_order = (latest_question.order + 1) if latest_question else 1

        instance = self.model(
            **question_data.model_dump(), order=next_order, form_id=form_id
        )
        self.session.add(instance)
        self.session.commit()
        self.session.refresh(instance)
        return instance

    def list_by_form_id(self, form_id: UUID4) -> List[Type[Question]]:
        """
        Get all questions for a specific form

        Args:
            form_id: UUID of the form

        Returns:
            List of Question objects
        """
        questions = (
            self.session.query(self.model)
            .join(Form)
            .filter(
                self.model.form_id == form_id,
            )
            .order_by(self.model.order)
            .all()
        )

        return questions

    def delete(self, pk: UUID4) -> None:
        """Delete a question"""
        instance = self.__get_or_throw_404(pk)
        self.session.delete(instance)

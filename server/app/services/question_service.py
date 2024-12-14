from typing import List, Type

from pydantic import UUID4
from sqlalchemy.orm import Session

from app.models import Form, Question
from app.schemas import QuestionCreate


class QuestionService:
    def __init__(self, session: Session) -> None:
        self.model = Question
        self.session = session

    def create_by_form_id(
        self, form_id: UUID4, question_data: QuestionCreate
    ) -> Question:
        """Create a new question for form"""
        instance = self.model(**question_data.model_dump(), form_id=form_id)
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

from typing import List, Optional, Type

from pydantic import UUID4
from sqlalchemy.orm import Session

from app.exceptions import QuestionNotFoundException
from app.models import Form, Option, Question, User
from app.schemas import FormQuestionCreate, QuestionUpdate


class QuestionService:
    def __init__(self, session: Session) -> None:
        self.model = Question
        self.session = session

    def retrieve(self, pk: UUID4, current_user: User) -> Type[Question]:
        """Get question by ID with form relationship loaded"""

        instance = (
            self.session.query(self.model)
            .filter(self.model.question_id == pk)
            .first()
        )

        if not instance:
            raise QuestionNotFoundException()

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

    def delete(self, pk: UUID4, current_user: User) -> None:
        """Delete a question"""
        instance = self.retrieve(pk, current_user)
        self.session.delete(instance)

    def update(
        self, pk: UUID4, data: QuestionUpdate, current_user: User
    ) -> Question:
        """
        Update a question and its associated options

        Args:
            pk: Question ID
            data: Question update data
            current_user: Current user performing the update

        Returns:
            Updated Question instance
        """
        instance = self.retrieve(pk, current_user)

        # Update basic question fields
        update_data = data.model_dump(exclude_unset=True)
        options_data = update_data.pop("options", None)

        # Update question fields
        for field, value in update_data.items():
            setattr(instance, field, value)

        # Handle options update if provided
        if options_data is not None:
            # Create a map of existing options by ID
            existing_options = {opt.option_id: opt for opt in instance.options}
            updated_option_ids = set()

            for idx, option_data in enumerate(options_data):
                option_id = option_data.get("option_id")

                if option_id and option_id in existing_options:
                    # Update existing option
                    option = existing_options[option_id]
                    for field, value in option_data.items():
                        if field != "option_id":
                            setattr(option, field, value)
                    updated_option_ids.add(option_id)
                else:
                    # Create new option
                    new_option = Option(
                        question_id=instance.question_id,
                        **option_data.dict(exclude={"option_id"}),
                    )
                    self.session.add(new_option)
                    instance.options.append(new_option)

            # Remove options that weren't included in the update
            for option in list(instance.options):
                if option.option_id not in updated_option_ids:
                    self.session.delete(option)

        self.session.commit()
        self.session.refresh(instance)
        return instance

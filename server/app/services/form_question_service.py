from typing import List, Optional, Type

from pydantic import UUID4
from sqlalchemy.orm import Session

from app.exceptions import QuestionNotFoundException
from app.models import (
    Form,
    FormQuestion,
    FormQuestionOption,
    PublicForm,
    PublicFormQuestion,
    User,
)
from app.schemas import FormQuestionCreate, FormQuestionUpdate


class QuestionService:
    def __init__(self, session: Session) -> None:
        self.model = FormQuestion
        self.session = session

    def _reorder_questions(
        self, form_id: UUID4, deleted_order: Optional[UUID4] = None
    ) -> None:
        """
        Reorder questions after deletion or order change

        Args:
            form_id: UUID of the form
            deleted_order: Order number of deleted question (if applicable)
        """
        questions = (
            self.session.query(self.model)
            .filter(self.model.form_id == form_id)
            .order_by(self.model.order)
            .all()
        )

        # If we're reordering after deletion, decrement order for all questions
        # that came after the deleted question
        if deleted_order is not None:
            for question in questions:
                if question.order > deleted_order:
                    question.order -= 1
        # Otherwise just ensure sequential ordering
        else:
            for idx, question in enumerate(questions, start=1):
                question.order = idx

    def retrieve(self, pk: UUID4, current_user: User) -> Type[FormQuestion]:
        """Get question by ID with form relationship loaded"""

        instance = (
            self.session.query(self.model)
            .filter(self.model.form_question_id == pk)
            .first()
        )

        if not instance:
            raise QuestionNotFoundException()

        return instance

    def get_latest_by_order(self, form_id: UUID4) -> Optional[FormQuestion]:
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
    ) -> FormQuestion:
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

    def list_by_form_id(self, form_id: UUID4) -> List[Type[FormQuestion]]:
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

    def list_by_public_form_id(
        self, form_id: UUID4
    ) -> List[Type[FormQuestion]]:
        """
        Get all questions for a specific form

        Args:
            form_id: UUID of the form

        Returns:
            List of Question objects
        """
        questions = (
            self.session.query(PublicFormQuestion)
            .join(PublicForm)
            .filter(
                PublicFormQuestion.form_id == form_id,
            )
            .order_by(PublicFormQuestion.order)
            .all()
        )

        # Populate next_question_id
        for i in range(len(questions) - 1):
            questions[i].next_question_id = questions[
                i + 1
            ].public_form_question_id

        return questions

    def delete(self, pk: UUID4, current_user: User) -> None:
        """
        Delete a question and reorder remaining questions

        Args:
            pk: Question ID to delete
            current_user: Current user performing the deletion
        """
        instance = self.retrieve(pk, current_user)
        form_id = instance.form_id
        deleted_order = instance.order

        self.session.delete(instance)
        self._reorder_questions(form_id, deleted_order)
        self.session.commit()

    def update(
        self, pk: UUID4, data: FormQuestionUpdate, current_user: User
    ) -> FormQuestion:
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
        update_data = data.model_dump(exclude_unset=True)
        options_data = update_data.pop("options", None)

        # Update question fields
        for field, value in update_data.items():
            setattr(instance, field, value)

        if options_data is not None:
            existing_options = {
                option.form_question_option_id: option
                for option in instance.options
            }
            max_order = max((opt.order for opt in instance.options), default=0)
            updated_option_ids = set()

            # Update or create options
            for option_data in options_data:
                form_question_option_id = option_data.get(
                    "form_question_option_id"
                )

                if (
                    form_question_option_id
                    and form_question_option_id in existing_options
                ):
                    # Update existing option
                    option = existing_options[form_question_option_id]
                    option.label = option_data.get("label", option.label)
                    option.image_url = option_data.get("image_url")
                    updated_option_ids.add(form_question_option_id)
                else:
                    # Create new option with next order number
                    max_order += 1
                    option_data_dict = {
                        "label": option_data.get("label"),
                        "image_url": option_data.get("image_url"),
                        "question_id": instance.form_question_id,
                        "order": max_order,
                    }
                    new_option = FormQuestionOption(**option_data_dict)
                    self.session.add(new_option)
                    instance.options.append(new_option)

            # Delete options that exist in DB but weren't included in update
            for form_question_option_id, option in existing_options.items():
                if form_question_option_id not in updated_option_ids:
                    self.session.delete(option)

        self.session.commit()
        self.session.refresh(instance)
        return instance

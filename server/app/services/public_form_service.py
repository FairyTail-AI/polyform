from typing import List, Type

from pydantic import UUID4
from sqlalchemy.orm import Session, joinedload

from app.exceptions import FormNotFoundException
from app.models import (
    Form,
    FormQuestion,
    FormQuestionOption,
    PublicForm,
    PublicFormQuestion,
    PublicFormQuestionOption,
)
from app.services import QuestionService


class PublicFormService:
    def __init__(self, session: Session) -> None:
        self.session = session
        self.model = PublicForm
        self.question_service = QuestionService

    def retrieve(self, pk: UUID4) -> Type[PublicForm]:
        """Get form by ID with all relationships loaded"""
        instance = (
            self.session.query(self.model)
            .options(joinedload(PublicForm.questions))
            .filter(self.model.public_form_id == pk)
            .first()
        )

        if instance is None:
            raise FormNotFoundException()

        return instance

    def list_questions_by_pk(self, pk: UUID4) -> List[Type[FormQuestion]]:
        """Get list of questions for a public form by ID"""
        questions = self.question_service(self.session).list_by_public_form_id(
            pk
        )

        return questions

    def sync_form(self, draft_form: Type[Form]) -> PublicForm:
        """Synchronize draft form with its public version"""
        # Get or create public form with same ID
        public_form = (
            self.session.query(PublicForm)
            .filter(PublicForm.public_form_id == draft_form.form_id)
            .first()
        )

        if not public_form:
            public_form = PublicForm(
                public_form_id=draft_form.form_id,
                title=draft_form.title,
                slug=draft_form.slug,
            )
            self.session.add(public_form)
        else:
            # Update existing public form
            public_form.title = draft_form.title
            public_form.slug = draft_form.slug

        self.session.flush()  # Ensure public_form has an ID

        # Get existing public questions for efficient lookups
        existing_public_questions = {
            q.public_form_question_id: q for q in public_form.questions
        }

        # Track processed question IDs to identify deletions
        processed_question_ids = set()

        # Sync each question
        for draft_question in draft_form.questions:
            processed_question_ids.add(draft_question.form_question_id)

            public_question = existing_public_questions.get(
                draft_question.form_question_id
            )

            if not public_question:
                # Create new public question with same ID
                public_question = PublicFormQuestion(
                    public_form_question_id=draft_question.form_question_id,
                    form_id=public_form.public_form_id,
                    type=draft_question.type,
                    title=draft_question.title,
                    placeholder=draft_question.placeholder,
                    help_text=draft_question.help_text,
                    order=draft_question.order,
                    is_required=draft_question.is_required,
                    settings=draft_question.settings,
                )
                self.session.add(public_question)
            else:
                # Update existing public question
                public_question.type = draft_question.type
                public_question.title = draft_question.title
                public_question.placeholder = draft_question.placeholder
                public_question.help_text = draft_question.help_text
                public_question.order = draft_question.order
                public_question.is_required = draft_question.is_required
                public_question.settings = draft_question.settings

            self.session.flush()  # Ensure public_question has an ID

            # Get existing public options for efficient lookups
            existing_public_options = {
                o.public_form_question_option_id: o
                for o in public_question.options
            }

            # Track processed option IDs to identify deletions
            processed_option_ids = set()

            # Sync each option
            for draft_option in draft_question.options:
                processed_option_ids.add(draft_option.form_question_option_id)

                public_option = existing_public_options.get(
                    draft_option.form_question_option_id
                )

                if not public_option:
                    # Create new public option with same ID
                    public_option = PublicFormQuestionOption(
                        public_form_question_option_id=draft_option.form_question_option_id,
                        question_id=public_question.public_form_question_id,
                        label=draft_option.label,
                        image_url=draft_option.image_url,
                        order=draft_option.order,
                    )
                    self.session.add(public_option)
                else:
                    # Update existing public option
                    public_option.label = draft_option.label
                    public_option.image_url = draft_option.image_url
                    public_option.order = draft_option.order

            # Delete removed options
            for option_id, public_option in existing_public_options.items():
                if option_id not in processed_option_ids:
                    self.session.delete(public_option)

        # Delete removed questions
        for question_id, public_question in existing_public_questions.items():
            if question_id not in processed_question_ids:
                self.session.delete(public_question)

        return public_form

    def get_by_slug(self, slug: str) -> Type[PublicForm] | None:
        """Get public form by slug"""
        instance = (
            self.session.query(self.model)
            .filter(self.model.slug == slug)
            .first()
        )

        if instance is None:
            raise FormNotFoundException()

        return instance

    def delete(self, public_form: PublicForm) -> None:
        """Delete public form and all its related entities"""
        self.session.delete(public_form)

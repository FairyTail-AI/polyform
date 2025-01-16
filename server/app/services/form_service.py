from typing import List, Optional, Type

from fastapi_pagination.ext.sqlalchemy import paginate
from fastapi_pagination.links import Page
from pydantic import UUID4
from sqlalchemy import select
from sqlalchemy.orm import Session, joinedload

from app.exceptions import FormNotFoundException, PermissionDeniedException
from app.models import (  # PublicForm,; PublicFormQuestion,; PublicFormQuestionOption,
    Form,
    FormQuestion,
    User,
)
from app.schemas import (
    FormCreate,
    FormFilter,
    FormListRead,
    FormQuestionCreate,
    FormUpdate,
)
from app.utils import generate_short_slug


class FormService:
    def __init__(self, session: Session) -> None:
        from app.services import QuestionService

        self.model = Form
        # self.public_model = PublicForm
        self.session = session
        self.question_service = QuestionService

    def create(self, form_data: FormCreate, current_user: User) -> Form:
        """Create a new draft form"""
        form_dict = form_data.model_dump()

        # Generate slug if not provided
        if form_dict.get("slug") is None:
            form_dict["slug"] = generate_short_slug(self.session)

        instance = self.model(
            **form_dict,
            created_by_id=current_user.id,
        )

        self.session.add(instance)
        self.session.commit()
        self.session.refresh(instance)
        return instance

    def retrieve(self, pk: UUID4, current_user: User) -> Form:
        """Get form by ID with all relationships loaded"""
        instance = (
            self.session.query(self.model)
            .options(
                joinedload(self.model.created_by),
                joinedload(self.model.questions).joinedload(
                    FormQuestion.options
                ),
                # joinedload(self.model.public_form),
            )
            .filter(self.model.form_id == pk)
            .first()
        )

        if instance is None:
            raise FormNotFoundException()

        if instance.created_by_id != current_user.id:
            raise PermissionDeniedException()

        return instance

    # def public_retrieve_by_slug(self, slug: str) -> PublicForm:
    #     """Get public form by slug with all relationships loaded"""
    #     instance = (
    #         self.session.query(self.public_model)
    #         .options(
    #             joinedload(self.public_model.questions).joinedload(
    #                 PublicFormQuestion.options
    #             )
    #         )
    #         .filter(self.public_model.slug == slug)
    #         .first()
    #     )
    #
    #     if instance is None:
    #         raise FormNotFoundException()
    #
    #     return instance

    def update(self, pk: UUID4, data: FormUpdate, current_user: User) -> Form:
        """Update a draft form"""
        instance = self.retrieve(pk, current_user)

        # Update fields
        for field, value in data.model_dump(exclude_unset=True).items():
            setattr(instance, field, value)

        self.session.commit()
        self.session.refresh(instance)
        return instance

    def delete(self, pk: UUID4, current_user: User) -> None:
        """Delete a form and its public version if exists"""
        instance = self.retrieve(pk, current_user)

        # Delete associated public form if exists
        if instance.public_form:
            self.session.delete(instance.public_form)

        self.session.delete(instance)
        self.session.commit()

    # def publish(self, pk: UUID4, current_user: User) -> PublicForm:
    #     """Publish a form by creating/updating its public version"""
    #     # Retrieve the draft form
    #     draft_form = self.retrieve(pk, current_user)
    #
    #     # Create or update public form
    #     if draft_form.public_form:
    #         public_form = draft_form.public_form
    #         public_form.title = draft_form.title
    #         public_form.slug = draft_form.slug
    #
    #         # Clear existing questions to rebuild them
    #         self.session.query(PublicFormQuestion).filter(
    #             PublicFormQuestion.form_id == public_form.public_form_id
    #         ).delete()
    #     else:
    #         public_form = PublicForm(
    #             title=draft_form.title, slug=draft_form.slug
    #         )
    #         self.session.add(public_form)
    #         self.session.flush()
    #
    #         # Link draft to public form
    #         draft_form.public_form = public_form
    #
    #     # Copy questions and options
    #     for question in draft_form.questions:
    #         public_question = PublicFormQuestion(
    #             type=question.type,
    #             title=question.title,
    #             placeholder=question.placeholder,
    #             help_text=question.help_text,
    #             order=question.order,
    #             is_required=question.is_required,
    #             settings=question.settings,
    #             form_id=public_form.public_form_id,
    #         )
    #
    #         # Copy options if they exist
    #         if question.options:
    #             for option in question.options:
    #                 public_option = PublicFormQuestionOption(
    #                     label=option.label,
    #                     image_url=option.image_url,
    #                     order=option.order,
    #                 )
    #                 public_question.options.append(public_option)
    #
    #         self.session.add(public_question)
    #
    #     self.session.commit()
    #     self.session.refresh(public_form)
    #     return public_form

    def paginated_list(
        self,
        form_filter: FormFilter,
        current_user: User,
    ) -> Page[FormListRead]:
        """Get paginated list of draft forms"""
        query = select(self.model).filter(
            self.model.created_by_id == current_user.id
        )

        # Apply filters and sorting
        query = form_filter.filter(query)
        query = form_filter.sort(query)

        return paginate(self.session, query)

    def list_questions_by_pk(
        self, pk: UUID4, current_user: User
    ) -> List[Type[FormQuestion]]:
        """Get list of questions for a draft form"""
        instance = self.retrieve(pk, current_user)

        questions = self.question_service(self.session).list_by_form_id(
            instance.form_id
        )

        return questions

    # def list_questions_by_slug(
    #     self, slug: str
    # ) -> List[Type[PublicFormQuestion]]:
    #     """Get list of questions for a public form by slug"""
    #     instance = self.public_retrieve_by_slug(slug)
    #
    #     questions = (
    #         self.session.query(PublicFormQuestion)
    #         .filter(PublicFormQuestion.form_id == instance.public_form_id)
    #         .order_by(PublicFormQuestion.order)
    #         .all()
    #     )
    #
    #     return questions

    def create_question_by_pk(
        self, pk: UUID4, question_data: FormQuestionCreate, current_user: User
    ) -> FormQuestion:
        """Create a new question for a draft form"""
        instance = self.retrieve(pk, current_user)

        question = self.question_service(self.session).create_by_form_id(
            form_id=instance.form_id, question_data=question_data
        )

        return question

    def delete_question_by_pk(
        self, pk: UUID4, question_id: UUID4, current_user: User
    ) -> None:
        """Delete a question from a draft form"""
        instance = self.retrieve(pk, current_user)

        self.question_service(self.session).delete(
            pk=question_id,
            current_user=current_user,
        )

from typing import List, Type

from fastapi_pagination.ext.sqlalchemy import paginate
from fastapi_pagination.links import Page
from pydantic import UUID4
from sqlalchemy import select
from sqlalchemy.orm import Session, joinedload

from app.exceptions import FormNotFoundException, PermissionDeniedException
from app.models import Form, FormQuestion, FormQuestionOption, User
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
        self.session = session
        self.question_service = QuestionService

    def create(self, form_data: FormCreate, current_user: User):
        form_dict = form_data.model_dump()

        # Generate slug if not provided
        if form_dict.get("slug") is None:
            form_dict["slug"] = generate_short_slug(self.session)

        # Create instance with generated or provided slug
        instance = self.model(
            **form_dict,
            created_by_id=current_user.id,
        )

        self.session.add(instance)
        self.session.commit()
        self.session.refresh(instance)
        return instance

    def __get_or_throw_404(self, pk: UUID4) -> Type[Form]:
        instance = (
            self.session.query(self.model)
            .filter(self.model.form_id == pk)
            .first()
        )

        if not instance:
            raise FormNotFoundException()

        return instance

    def retrieve(self, pk: UUID4, current_user: User):
        """Get form by ID with all relationships loaded"""
        # Check if user has access to the form

        instance = (
            self.session.query(self.model)
            .options(
                joinedload(self.model.created_by),
                joinedload(self.model.questions),
            )
            .filter(self.model.form_id == pk)
            .first()
        )

        if instance is None:
            raise FormNotFoundException()

        if instance.created_by_id != current_user.id:
            raise PermissionDeniedException()

        return instance

    def public_retrieve_by_slug(self, slug: str):
        """Get form by ID with all relationships loaded"""
        # Check if user has access to the form

        instance = (
            self.session.query(self.model)
            .options(
                joinedload(self.model.created_by),
                joinedload(self.model.questions),
            )
            .filter(self.model.slug == slug)
            .first()
        )

        if instance is None:
            raise FormNotFoundException()

        return instance

    def update(self, pk: UUID4, data: FormUpdate, current_user: User):
        """Update a form"""
        instance = self.retrieve(pk, current_user)

        # Update fields
        for field, value in data.model_dump(exclude_unset=True).items():
            setattr(instance, field, value)

        self.session.commit()
        self.session.refresh(instance)
        return instance

    def delete(self, pk: UUID4, current_user: User) -> None:
        """Delete a form"""
        instance = self.retrieve(pk, current_user)
        self.session.delete(instance)

    def paginated_list(
        self,
        form_filter: FormFilter,
        current_user: User,
    ) -> Page[FormListRead]:
        """Get paginated list of forms"""
        query = (
            select(self.model)
            .options(joinedload(self.model.questions))
            .filter(self.model.created_by_id == current_user.id)
            .filter(self.model.is_published == False)
        )

        # Apply filters and sorting
        query = form_filter.filter(query)
        query = form_filter.sort(query)

        return paginate(self.session, query)

    def get_by_slug(
        self,
        slug: str,
        current_user: User,
    ) -> Type[Form]:
        """Get form by slug"""
        instance = (
            self.session.query(self.model)
            .options(
                joinedload(self.model.created_by),
                joinedload(self.model.questions),
            )
            .filter(self.model.slug == slug)
            .first()
        )

        if instance is None:
            raise FormNotFoundException()

        # Check if user has access to the form
        if instance.created_by_id != current_user.id:
            raise PermissionDeniedException()

        return instance

    # def retrieve_question_by_pk(
    #     self, pk: UUID4, question_id: UUID4, current_user: User
    # ) -> Type[Question]:
    #     self.retrieve(pk, current_user)
    #
    #     question = self.question_service(self.session).retrieve(
    #         question_id, current_user
    #     )
    #
    #     return question

    def list_questions_by_pk(
        self, pk: UUID4, current_user: User
    ) -> List[Type[FormQuestion]]:
        instance = self.retrieve(pk, current_user)

        questions = self.question_service(self.session).list_by_form_id(
            instance.form_id
        )

        return questions

    def create_question_by_pk(
        self, pk: UUID4, question_data: FormQuestionCreate, current_user: User
    ) -> FormQuestion:
        instance = self.__get_or_throw_404(pk)

        question = self.question_service(self.session).create_by_form_id(
            form_id=instance.form_id, question_data=question_data
        )

        return question

    def delete_question_by_pk(
        self, pk: UUID4, question_id: UUID4, current_user: User
    ) -> None:
        instance = self.__get_or_throw_404(pk)

        if instance.created_by_id != current_user.id:
            raise PermissionDeniedException()

        self.question_service(self.session).delete(
            pk=question_id,
            current_user=current_user,
        )

        return None

    def publish(self, pk: UUID4, current_user: User) -> Type[Form]:
        """Publish a form by creating a published version"""
        # Retrieve the draft form
        draft_form = self.retrieve(pk, current_user)

        # Create published form
        published_form = self.model(
            **draft_form.model_dump(
                exclude={
                    "form_id",
                    "published_form_id",
                    "is_published",
                }
            ),
            is_published=True,
            published_form_id=None,
        )

        # Update draft form
        draft_form.is_published = False
        draft_form.slug = None

        self.session.add(published_form)
        self.session.flush()

        # Update draft published_form_id
        draft_form.published_form_id = published_form.form_id

        # Copy all questions
        for question in draft_form.questions:
            new_question = FormQuestion(
                **question.model_dump(exclude={"question_id", "form_id"}),
                form_id=published_form.form_id,
            )

            # Copy options if they exist
            if question.options:
                for option in question.options:
                    new_option = FormQuestionOption(
                        **option.model_dump(
                            exclude={"option_id", "question_id"}
                        )
                    )
                    new_question.options.append(new_option)

            self.session.add(new_question)

        self.session.commit()
        self.session.refresh(published_form)

        return published_form

    def list_questions_by_slug(
        self,
        slug: str,
    ) -> List[Type[FormQuestion]]:
        instance = self.public_retrieve_by_slug(slug)

        questions = self.question_service(self.session).list_by_form_id(
            instance.form_id
        )

        return questions

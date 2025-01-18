from typing import List, Optional

from pydantic import UUID4, BaseModel, ConfigDict

from .public_form_question_option_schemas import PublicFormQuestionOptionRead


class FormSubmissionAnswerBase(BaseModel):
    """Base Answer schema with common attributes"""

    form_submission_answer_id: UUID4


class FormSubmissionAnswerRead(FormSubmissionAnswerBase):
    """Schema for reading form answer data"""

    text_value: Optional[str] = None
    form_submission_answer_id: UUID4
    question_id: UUID4  # References PublicFormQuestion
    selected_options: List[PublicFormQuestionOptionRead] = []

    model_config = ConfigDict(from_attributes=True)

import FormQuestionBlockPreviewerView from "./form-question-block-previewer";
import FormQuestionPreviewerToolbar from "./form-question-previewer-toolbar";
import FormQuestionPreviewerWrapper from "./form-question-previewer-wrapper";

export default function FormQuestionPreviewer() {
  return (
    <FormQuestionPreviewerWrapper>
      <FormQuestionPreviewerToolbar/>
      <FormQuestionBlockPreviewerView/>
    </FormQuestionPreviewerWrapper>
  )
}

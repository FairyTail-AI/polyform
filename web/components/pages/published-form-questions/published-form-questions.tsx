import React, { useState } from 'react';
import { PublicFormQuestionRead } from "@/types/generated";
import FormQuestionDetailHeader from "@/components/pages/form-question-detail/form-question-detail-header";
import FormQuestionDetailTitle from "@/components/pages/form-question-detail/form-question-detail-title";
import {
  FormQuestionMultiSelect,
  FormQuestionNumberInput,
  FormQuestionOneSelect,
  FormQuestionTextInput
} from "@/components/form-question-input";
import FormQuestionDetailFooter from "@/components/pages/form-question-detail/form-question-detail-footer";
import { Check } from "lucide-react";
import { motion } from 'framer-motion';

interface PublishedFormQuestionsProps {
  formQuestionsData: PublicFormQuestionRead[];
  formSlug: string;
}

const PublishedFormQuestions = ({ formQuestionsData, formSlug }: PublishedFormQuestionsProps) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const activeQuestionData = formQuestionsData[currentStep];

  const handleNext = () => {
    if (currentStep < formQuestionsData.length - 1) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    setCurrentStep(prev => Math.max(0, prev - 1));
  };

  const handleSubmitSuccess = () => {
    setIsSubmitted(true);
  };

  return (
    <section className="relative">
      {activeQuestionData && (
        <>
          <FormQuestionDetailHeader
            onPrevious={handlePrevious}
            showPrevious={currentStep > 0}
            isSubmitted={isSubmitted}
          />

          {isSubmitted && (
            <div className="my-20 flex items-center justify-center">
              <div className="w-full max-w-md mx-4">
                <div className="pt-6 text-center">
                  <div className="mb-4 flex justify-center">
                    <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center">
                      <Check className="h-6 w-6 text-green-600"/>
                    </div>
                  </div>
                  <h2 className="text-2xl font-semibold mb-2">Thank you!</h2>
                  <p className="text-gray-600">Your form has been submitted successfully.</p>
                </div>
              </div>
            </div>
          )}

          {!isSubmitted && (
            <>
            <motion.div
              key={activeQuestionData.question_id}
              initial={{opacity: 0.0, y: 40}}
              whileInView={{opacity: 1, y: 0}}
              transition={{
                delay: 0.2,
                duration: 0.2,
                ease: "easeInOut",
              }}
              className="container mx-auto px-4 pb-24"
            >
            <div className="max-w-[552px] flex flex-col mx-auto">
              <FormQuestionDetailTitle question={activeQuestionData}/>

              <div className="my-10 w-full">
                {activeQuestionData.type === "text" && (
                  <FormQuestionTextInput
                    question={activeQuestionData}
                    useStoreValue
                  />
                )}
                {activeQuestionData.type === "number" && (
                  <FormQuestionNumberInput
                    question={activeQuestionData}
                    useStoreValue
                  />
                )}
                {activeQuestionData.type === "select" && (
                  <FormQuestionOneSelect
                    question={activeQuestionData}
                    useStoreValue
                  />
                )}
                {activeQuestionData.type === "multi_select" && (
                  <FormQuestionMultiSelect
                    question={activeQuestionData}
                    useStoreValue
                  />
                )}
              </div>
            </div>
            </motion.div>

            <FormQuestionDetailFooter
            question={activeQuestionData}
          formSlug={formSlug}
          onNext={handleNext}
          onSubmitSuccess={handleSubmitSuccess}
        />
        </>
        )}
    </>
  )
}
</section>
)
  ;
};

export default PublishedFormQuestions;
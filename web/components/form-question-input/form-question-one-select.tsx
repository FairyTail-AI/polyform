import {cn} from "@/lib/utils";
import * as React from "react";
import {useState} from "react";
import {PublicFormQuestionRead} from "@/types/generated";
import {Checkbox} from "@/components/ui/checkbox";
import {FormDataType, getFormDataKey} from "@/lib/form-data-helper";
import {useLocalStorage} from "@mantine/hooks";

interface FormQuestionOneSelectProps {
 question: PublicFormQuestionRead;
 useStoreValue?: boolean;
}

export default function FormQuestionOneSelect({
 question,
 useStoreValue = false,
}: FormQuestionOneSelectProps) {
 const formDataKey = getFormDataKey(question.form_id);
 const [localValue, setLocalValue] = useState<string>('');

 const [formData, setFormData] = useLocalStorage<FormDataType>({
   key: formDataKey,
   defaultValue: {}
 });

 const value = useStoreValue ? formData[question.public_form_question_id] : localValue;

 const handleChange = (optionId: string) => {
   if (useStoreValue) {
     setFormData({
       ...formData,
       [question.public_form_question_id]: optionId
     });
   } else {
     setLocalValue(optionId);
   }
 };

 return (
   <div
     className={cn(
       "grid grid-cols-1 gap-4",
     )}
   >
     {question.options?.map(o => (
       <label
         key={o.public_form_question_option_id}
         htmlFor={o.public_form_question_option_id}
         className={cn(
           "p-6 border rounded-2xl cursor-pointer transition-colors border-gray-200",
           value === o.public_form_question_option_id && "bg-gray-200"
         )}
       >
         <div
           className="flex items-center w-full"
         >
           <span className="flex flex-1 text-xl">
             {o.label}
           </span>

           <Checkbox
             id={o.public_form_question_option_id}
             checked={value === o.public_form_question_option_id}
             onCheckedChange={() => handleChange(o.public_form_question_option_id)}
             className="rounded-2xl"
           />
         </div>
       </label>
     ))}
   </div>
 )
}
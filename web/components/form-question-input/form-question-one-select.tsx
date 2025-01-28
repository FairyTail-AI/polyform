import {cn} from "@/lib/utils";
import * as React from "react";
import {useState} from "react";
import {FormQuestionRead, PublicFormQuestionRead} from "@/types/generated";
import {Checkbox} from "@/components/ui/checkbox";
import {FormDataType, getFormDataKey} from "@/lib/form-data-helper";
import {useLocalStorage} from "@mantine/hooks";

interface FormQuestionOneSelectProps {
 question: FormQuestionRead | PublicFormQuestionRead;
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

 const value = useStoreValue ? formData[question.question_id] : localValue;

 const handleChange = (optionId: string) => {
   if (useStoreValue) {
     setFormData({
       ...formData,
       [question.question_id]: optionId
     });
   } else {
     setLocalValue(optionId);
   }
 };

 return (
   <div
     className={cn(
       "grid grid-cols-1 md:grid-cols-2 gap-4",
     )}
   >
     {question.options?.map(o => {
       const optionId = o.option_id;
       const isChecked = value === optionId;

       return (
         <label
           key={optionId}
           htmlFor={optionId}
           className={cn(
             "p-6 border rounded-2xl cursor-pointer transition-colors border-gray-200",
             isChecked && "bg-gray-200"
           )}
         >
           <div
             className="flex items-center w-full gap-2"
           >
             <span className="flex flex-1 text-lg md:text-xl">
               {o.label}
             </span>

             <Checkbox
               id={optionId}
               checked={isChecked}
               onCheckedChange={() => handleChange(optionId)}
               className="rounded-2xl"
             />
           </div>
         </label>
       )
     })}
   </div>
 )
}
import {cn} from "@/lib/utils";
import * as React from "react";
import {useState} from "react";
import {FormQuestionRead, PublicFormQuestionRead} from "@/types/generated";
import {Checkbox} from "@/components/ui/checkbox";
import {FormDataType, getFormDataKey} from "@/lib/form-data-helper";
import {useLocalStorage} from "@mantine/hooks";

interface FormQuestionMultiSelectProps {
 question: FormQuestionRead | PublicFormQuestionRead;
 useStoreValue?: boolean;
}

export default function FormQuestionMultiSelect({
 question,
 useStoreValue = false,
}: FormQuestionMultiSelectProps) {
 const formDataKey = getFormDataKey(question.form_id);
 const [localValue, setLocalValue] = useState<string[]>([]);

 const [formData, setFormData] = useLocalStorage<FormDataType>({
   key: formDataKey,
   defaultValue: {}
 });

 const value = useStoreValue
   ? (formData[question.question_id] as string[] || [])
   : localValue;

 const handleChange = (optionId: string) => {
   const newValue = value.includes(optionId)
     ? value.filter(id => id !== optionId)
     : [...value, optionId];

   if (useStoreValue) {
     setFormData({
       ...formData,
       [question.question_id]: newValue
     });
   } else {
     setLocalValue(newValue);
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
       const isChecked = value.includes(optionId);

       return (
         <label
           key={optionId}
           htmlFor={optionId}
           className={cn(
             "p-6 border rounded-2xl cursor-pointer transition-colors border-gray-200",
             isChecked && "bg-gray-200",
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
             />
           </div>
         </label>
       )
     })}
   </div>
 )
}
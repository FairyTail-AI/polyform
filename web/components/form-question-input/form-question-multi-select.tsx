import {cn} from "@/lib/utils";
import * as React from "react";
import {useState} from "react";
import {FormQuestionRead} from "@/types/generated";
import {Checkbox} from "@/components/ui/checkbox";
import {FormDataType, getFormDataKey} from "@/lib/form-data-helper";
import {useLocalStorage} from "@mantine/hooks";

interface FormQuestionMultiSelectProps {
 question: FormQuestionRead;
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
   ? (formData[question.form_question_id] as string[] || [])
   : localValue;

 const handleChange = (optionId: string) => {
   const newValue = value.includes(optionId)
     ? value.filter(id => id !== optionId)
     : [...value, optionId];

   if (useStoreValue) {
     setFormData({
       ...formData,
       [question.form_question_id]: newValue
     });
   } else {
     setLocalValue(newValue);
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
         key={o.form_question_option_id}
         htmlFor={o.form_question_option_id}
         className={cn(
           "p-6 border rounded-2xl cursor-pointer transition-colors border-gray-200",
           value.includes(o.form_question_option_id) && "bg-gray-200",
         )}
       >
         <div
           className="flex items-center w-full"
         >
           <span className="flex flex-1 text-xl">
             {o.label}
           </span>

           <Checkbox
             id={o.form_question_option_id}
             checked={value.includes(o.form_question_option_id)}
             onCheckedChange={() => handleChange(o.form_question_option_id)}
           />
         </div>
       </label>
     ))}
   </div>
 )
}
import { useFormContext } from "react-hook-form";
import type { ClassMetadata, ConditionNode } from "../../models/rules";
import "./FieldNode.css";

interface FieldNodeProps {
   path: string;
   onFieldChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
   classMetadata: ClassMetadata[];
}


export const FieldNode = ({ path, onFieldChange, classMetadata }: FieldNodeProps) => {
   const { register, watch } = useFormContext();
   const node = watch(path) as ConditionNode | undefined;

   if (!node) return <></>;
   
   return (
      <select
         className="select-field"
         {...register(`${path}.field`, { onChange: onFieldChange })}
         defaultValue={node.field ?? ""}
      >
         <option value="" disabled>
            Selecciona un campo...
         </option>
         {classMetadata.map((f) => (
            <option key={f.id} value={f.fieldName}>
               {f.fieldName}
            </option>
         ))}
      </select>
   )
}
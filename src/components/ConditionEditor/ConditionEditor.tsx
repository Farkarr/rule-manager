import { useMemo, useState } from "react";
import { set, useFormContext } from "react-hook-form";
import type { ClassMetadata, ConditionNode, FieldType, OperatorTypes } from "../../models/rules";
import "./ConditionEditor.css";
import { operators } from "../../constants/operators";
import { FieldNode } from "../FieldNode/FieldNode";
import { AggregatorNode } from "../AggregatorNode/AggregatorNode";

interface ConditionEditorProps {
   path: string;
   onDelete?: () => void;
}




const transactions: ClassMetadata[] = [
   { id: "tx_123_id", type: "string", fieldName: "id", value: "tx_123" },
   { id: "tx_123_amount", type: "number", fieldName: "amount", value: 150 },
   { id: "tx_123_currency", type: "string", fieldName: "currency", value: "EUR" },
   { id: "tx_123_status", type: "enum", fieldName: "status", value: "completed", enumValues: ["pending", "completed", "failed"] },
   { id: "tx_123_isInternational", type: "boolean", fieldName: "isInternational", value: false },
];

export const ConditionEditor = ({ path, onDelete }: ConditionEditorProps) => {
   const { register, watch, setValue, getValues } = useFormContext();

   const node = watch(path) as ConditionNode | undefined;
   const selectedFieldName = watch(`${path}.field`) as string | undefined;

   //se pasa a un Map para acceso rápido 
   const mapTransactions = useMemo(() => new Map(transactions.map((t) => [t.fieldName, t])), []);
   if (!node) return <div>Cargando...</div>;

   const selectedClassMetadata = selectedFieldName ? mapTransactions.get(selectedFieldName) : undefined;
   const selectedFieldType: FieldType = node.left.type === "field" ? (selectedClassMetadata?.type ?? (node.valueType as FieldType) ?? "string") : "number";
   // const [fieldType, setFieldType] = useState<FieldType>(selectedFieldType);
   const operatorsType: OperatorTypes[FieldType] = operators[selectedFieldType] ?? operators.string;




   const onFieldChange = (e: React.ChangeEvent<HTMLSelectElement>) => { 
      const nextFieldName = e.target.value;
      const nextClassMetadata = mapTransactions.get(nextFieldName);
      const nextType: FieldType = nextClassMetadata?.type ?? "string";

      // actualiza valueType (si existe en tu schema)
      setValue(`${path}.valueType`, nextType, { shouldDirty: true, shouldValidate: true });

      // ajusta operator si el actual no encaja con el nuevo tipo
      const currentOperators = getValues(`${path}.operator`);
      const nextOperators = operators[nextType] ?? operators.string;

      if (!currentOperators || !nextOperators.includes(currentOperators)) {
         setValue(`${path}.operator`, nextOperators[0], { shouldDirty: true, shouldValidate: true });
      }

      // resetea value según tipo (opcional, pero suele evitar inconsistencias)
      // switch (nextType) {
      //    case "number":
      //       setValue(`${path}.value`, "", { shouldDirty: true, shouldValidate: true });
      //       break;
      //    case "boolean":
      //       setValue(`${path}.value`, "false", { shouldDirty: true, shouldValidate: true });
      //       break;
      //    case "date":
      //       setValue(`${path}.value`, "", { shouldDirty: true, shouldValidate: true });
      //       break;
      //    case "enum":
      //       setValue(`${path}.value`, meta?.enumValues?.[0] ?? "", { shouldDirty: true, shouldValidate: true });
      //       break;
      //    default:
      //       setValue(`${path}.value`, "", { shouldDirty: true, shouldValidate: true });
      // }
   };

   const onConditionFieldChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
      const nextConditionType = e.target.value as "field" | "aggregation";
      setValue(path, { ...node, left: { type: nextConditionType } }, { shouldDirty: true, shouldValidate: true });
      localStorage.setItem("savedRules", JSON.stringify(getValues("root")));
   }

   return (
      <span className="condition">
         <div>
            <select
               className="condition-field"
               onChange={onConditionFieldChange}
               defaultValue={node.left.type}
            >
               <option value="field">Field</option>
               <option value="aggregation">Aggregation</option>
            </select>
         </div>
         <div>
            {node.left.type === "field"
               ? <FieldNode path={path} onFieldChange={onFieldChange} classMetadata={transactions} /> 
               : <AggregatorNode path={path} />
            }
         </div>

         {/* OPERATOR */}
         <select
            className="condition-field condition-field-operator"
            {...register(`${path}.operator`)}
            defaultValue={node.operator ?? operatorsType ?? "number"}
         >
            {operatorsType.map((op: string) => (
               <option key={op} value={op}>
                  {op}
               </option>
            ))}
         </select>

         {/* VALUE: cambia el input según tipo */}
         {selectedFieldType === "enum" ? (
            <select
               className="condition-field condition-field-value"
               {...register(`${path}.value`)}
               defaultValue={(node.value as FieldType) ?? ""}
            >
               {(selectedClassMetadata?.enumValues ?? []).map((value) => (
                  <option key={value} value={value}>
                     {value}
                  </option>
               ))}
            </select>
         ) : selectedFieldType === "number" ? (
            <input
               className="condition-field condition-field-value"
               type="number"
               step="any"
               {...register(`${path}.value`, { valueAsNumber: true })}
               defaultValue={(node.value as FieldType) ?? ""}
            />
         ) : selectedFieldType === "boolean" ? (
            <input
               className="condition-field condition-field-value"
               type="checkbox"
               {...register(`${path}.value`)}
               defaultValue={(node.value as FieldType) ?? ""}
            />
         ) : selectedFieldType === "date" ? (
            <input
               className="condition-field condition-field-value"
               type="date"
               {...register(`${path}.value`)}
               defaultValue={(node.value as FieldType) ?? ""}
            />
         ) : (
            <input
               className="condition-field condition-field-value"
               type="text"
               {...register(`${path}.value`)}
               defaultValue={(node.value as FieldType) ?? ""}
            />
         )}

         <div className="options">
            <button type="button">Edit</button>
            <button type="button" onClick={onDelete}>
               Delete
            </button>
         </div>
         
      </span>
   );
};

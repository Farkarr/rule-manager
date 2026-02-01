import { useFieldArray, useFormContext } from "react-hook-form";
import type { GroupNode } from "../../models/rules";
import { RuleNodeEditor } from "../RuleNodeEditor/RuleNodeEditor";
import "./GroupEditor.css";
import { useState } from "react";
interface GroupEditorProps {
   path: string
}

const getParentArrayInfo = (path: string) => {
   const parts = path.split(".");
   const last = parts[parts.length - 1];
   const index = Number(last);
   // console.log("parts: ", parts);
   // console.log("last: ", last);
   // console.log("index: ", index);
   // Si el último segmento no es un número => es root o no está en array
   if (!Number.isFinite(index)) return null;

   const parentArrayPath = parts.slice(0, -1).join(".");
   return { parentArrayPath, index };
};

export const GroupEditor = ({ path }: GroupEditorProps) => {
   const { control, watch, getValues, setValue } = useFormContext();
   const node = watch(path) as GroupNode | undefined;
   const childrenPath = `${path}.children`;
   const [showAddNewOptions, setShowAddNewOptions] = useState(false);
   const { fields, append, remove, insert } = useFieldArray({
      control: control,
      name: childrenPath
   });

   // fieldArray del padre (para borrarme a mí mismo)
   const parentInfo = getParentArrayInfo(path);
   const parentArray = useFieldArray({
      control,
      name: parentInfo?.parentArrayPath ?? "__dummy__", // evita crash en root
   });

   const onAddNewClick = () => {
      setShowAddNewOptions(!showAddNewOptions);
   }

   const onGroupClick = () => {
      append({ type: "group", op: "AND", children: [] });
      setShowAddNewOptions(false);
   }

   const onConditionClick = () => {
      insert(0, { type: "condition", left: { type: "field" }, operator: "==", value: "", valueType: "string" });
      setShowAddNewOptions(false);
   }
   const onGroupRemoveClick = () => {
      if (!parentInfo) {
         // root: aquí NO puedes “borrarte”; decide UX:
         // - ocultar botón
         // - o resetear a vacío
         // setValue(path, { type:"group", op:"AND", children: [] })
         return;
      }
      parentArray.remove(parentInfo.index);

      // opcional: persistir
      const root = getValues("root"); // ajusta a tu path real
      localStorage.setItem("savedRules", JSON.stringify(root));

      //localStorage.setItem("savedRules", JSON.stringify(group));
   }

   const removeConditionAtIndex = (index: number) => {
      remove(index);
      const root: GroupNode = getValues(path) as GroupNode;
      localStorage.setItem("savedRules", JSON.stringify(root));
   }

   const onANDOperatorClick = () => {
      const updatedNode = { ...node, op: "AND" };
      setValue(path, updatedNode);
      const root = getValues("root");
      localStorage.setItem("savedRules", JSON.stringify(root));
   }

   const onOROperatorClick = () => {
      const updatedNode = { ...node, op: "OR" };
      setValue(path, updatedNode);
      const root = getValues("root");
      localStorage.setItem("savedRules", JSON.stringify(root));
   }

   if (!node) {
      return <div>Cargando...</div>;
   }


   return (
      <div className="group-container">
         <span className="group-operator-container">
            <span className={`group-operator ${node.op === "AND" ? "active" : ""}`} onClick={onANDOperatorClick}>AND</span>
            <span className={`group-operator ${node.op === "OR" ? "active" : ""}`} onClick={onOROperatorClick}>OR</span>
            <button onClick={onAddNewClick}>Add new</button>
            {showAddNewOptions && (
               <span className="add-new">
                  <button className="" onClick={onGroupClick}>Group</button>
                  <button className="" onClick={onConditionClick}>Condition</button>
               </span>
            )}
            {path !== "root" && (
               <button onClick={onGroupRemoveClick}>Remove</button>
            )}
         </span>
         {fields.map((child, index) => (
            <span key={child.id} className="conditions-container">
               <RuleNodeEditor path={`${path}.children.${index}`} onConditionDelete={() => removeConditionAtIndex(index)} />
            </span>
         ))}
      </div>
   )
}

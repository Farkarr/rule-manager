import {  useFormContext } from "react-hook-form";
import type { RuleNode } from "../../models/rules";
import { GroupEditor } from "../GroupEditor/GroupEditor";
import { ConditionEditor } from "../ConditionEditor/ConditionEditor";

interface RuleNodeProps {
   path: string,
   onConditionDelete?: () => void

}

export const RuleNodeEditor = ({ path, onConditionDelete }: RuleNodeProps) => {
   const { watch } = useFormContext();
   const node = watch(path) as RuleNode | undefined;
   
   if (!node) {
      return <></>;
   }
  
   switch (node.type) {
      case "group":
         return <GroupEditor path={path} />
      case "condition":
        return <ConditionEditor path={path} onDelete={onConditionDelete} />
      case "not":
         return <div>{node.type}</div>
      default:
         return <div>Tipo desconocido</div>
   }
}
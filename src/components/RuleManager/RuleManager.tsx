import { FormProvider, useForm } from "react-hook-form"
import type { GroupNode, RuleNode } from "../../models/rules"
import "./RuleManager.css"
import { RuleNodeEditor } from "../RuleNodeEditor/RuleNodeEditor";
import { Modal } from "../Modal/Modal";
import { useModal } from "../../hooks/useModal";
// import { useEffect } from "react";

interface RuleManagerProps {
   conditions: RuleNode
}

type QueryBuilderFormValues = { root: GroupNode };


export const RuleManager = ({ conditions }: RuleManagerProps) => {

   const emptyRoot = conditions as GroupNode;
   const methods = useForm<QueryBuilderFormValues>({
      defaultValues: { root: emptyRoot },
   });
   
   const { show, closeModal } = useModal();

   const getSQLFromRules = (node: RuleNode): string => {
      let result = "";
      switch (node.type) {
         case "group":
            result += "(";
            node.children.forEach((child, index) => {
               const childSQL = getSQLFromRules(child);
               result += `${childSQL} ${index < node.children.length - 1 ? node.op : ""} `;
            });
            result += ")";
         break;
         case "condition":
            result += `${node.field} ${node.operator} ${node.value}`;
         break;
         case "not":
            
         break;
      }
      return result
   }

   const onSubmit = (data: QueryBuilderFormValues) => {
      localStorage.setItem("savedRules", JSON.stringify(data.root));
      const sql = getSQLFromRules(data.root as RuleNode);
      console.log("sql:", sql);
   }

   return (
      <FormProvider {...methods}>
         <form onSubmit={methods.handleSubmit(onSubmit)}>
            <RuleNodeEditor path="root"  />
            <button type="submit">Guardar</button>
         </form>
         <Modal show={show} onClose={closeModal} />
      </FormProvider>
   )
}
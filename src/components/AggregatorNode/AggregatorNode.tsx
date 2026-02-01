import { useFormContext } from "react-hook-form";
import { useModal } from "../../hooks/useModal";
import "./AggregatorNode.css";

interface AggregatorNodeProps {
   path: string;
}

export const AggregatorNode = ({ path }: AggregatorNodeProps) => {
   const { register, watch } = useFormContext();
   const { show, openModal, closeModal } = useModal();
   const node = watch(path);

   if (!node) {
      return <></>
   }

   return (
      <div className="condition-aggregation-container">
         <select id="aggregation" {...register(`${path}.left.agg`)}>
            <option value="count">Count</option>
            <option value="sum">Sum</option>
            <option value="avg">Average</option>
            <option value="min">Minimum</option>
            <option value="max">Maximum</option>
            <option value="distinct_count">Distinct Count</option>
         </select>
         <select id="event" {...register(`${path}.left.event`)}>
            <option value="page_view">Select event</option>
            <option value="transaction">Transaction</option>   
         </select>
         <div>
            <button onClick={openModal}>edit filter</button>
         </div>
         <div>
            Group By
            <input type="text" {...register(`${path}.left.keyBy`)} placeholder="e.g. user.id" />
         </div>
         <div>
            <input type="number" {...register(`${path}.left.window.value`)} defaultValue={1} />
         </div>
         <select id="">
            <option value="minute">per Minute</option>   
            <option value="hour">per Hour</option>   
            <option value="day">per Day</option>
         </select>
      </div>
   )
}
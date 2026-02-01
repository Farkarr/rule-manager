import type { operators } from "../constants/operators";

// types.ts
export type RuleNode = GroupNode | ConditionNode | NotNode;

export type FieldExpression = {
  type: "field";
  name: string;
};

export type AggregationExpression = {
  type: "aggregation";
  agg: "count" | "sum" | "avg" | "min" | "max" | "distinct_count";
  event: string;
  keyBy: string;
  window: {
    value: number;
    unit: "second" | "minute" | "hour" | "day";
  };
  filter?: RuleNode;
};

export type LeftExpression = FieldExpression | AggregationExpression;

export type GroupNode = {
  id: string;
  type: "group";
  op: "AND" | "OR";
  children: RuleNode[];
};

export type ConditionNode = {
  id: string;
  left: LeftExpression;
  type: "condition";
  field: string; // "x", "user.country", etc.
  operator: "==" | "!=" | ">" | ">=" | "<" | "<=" | "contains";
  value: string | number | boolean | null;
  valueType: "string" | "number" | "boolean" | "null"; // útil para UI/validación
};

export type NotNode = {
  id: string;
  type: "not";
  child: RuleNode;
};

export type AggregateRule = {
  id: string;
  root: RuleNode;
};





export type OperatorTypes = typeof operators;
export type FieldType = keyof OperatorTypes;



export type ClassMetadata = {
   id: string;
   type: FieldType;
   fieldName: string;
   value: unknown;   
   // si es enum y tienes catálogo, ponlo aquí:
   enumValues?: string[];
};
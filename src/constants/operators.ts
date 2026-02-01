export const operators = {
   string: ["==", "!=", "contains", "not_contains", "starts_with", "ends_with"],
   number: ["==", "!=", "<", "<=", ">", ">="],
   boolean: ["==", "!="],
   date: ["==", "!=", "<", "<=", ">", ">="],
   enum: ["==", "!="],
} as const;
export interface Field<T> {
  key: keyof T;
  label: string;
  type?: "text" | "number" | "datetime-local" | "textarea" | "color";
}

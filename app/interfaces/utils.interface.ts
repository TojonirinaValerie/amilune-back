export type DataType = "params" | "body";

export interface MiddlewareFindProps {
  key: string;
  attribut: string;
  dataType?: DataType;
}

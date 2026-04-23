export type TxStatus = "idle" | "pending" | "success" | "failed";

export interface Expense {
  id: string; // BigInt or u64 serialized to string
  creator: string;
  totalAmount: string; // i128 serialized to string
  token: string;
  participants: string[];
  paidStatus: Record<string, boolean>; // map participant -> boolean
}

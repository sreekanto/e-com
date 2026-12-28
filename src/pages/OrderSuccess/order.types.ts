/** What checkout hands to the thank-you page. Never put card details in here:
 * the browser saves it in the session history. */
export interface PlacedOrder {
  orderId: string;
  total: number;
  /** Address lines, ready to show. */
  shipTo: string[];
}

export const isPlacedOrder = (value: unknown): value is PlacedOrder => {
  const order = value as Partial<PlacedOrder> | null;
  return (
    typeof order === "object" &&
    order !== null &&
    typeof order.orderId === "string" &&
    typeof order.total === "number" &&
    Array.isArray(order.shipTo)
  );
};

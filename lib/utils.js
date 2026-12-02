export const cn = (...c) => c.filter(Boolean).join(" ");
export const formatPKR = (n) => `PKR ${Number(n).toLocaleString("en-PK")}`;
export const DELIVERY_FEE = 200;
export const FREE_DELIVERY_OVER = 5000;
export const deliveryFor = (subtotal) => (subtotal === 0 || subtotal >= FREE_DELIVERY_OVER ? 0 : DELIVERY_FEE);

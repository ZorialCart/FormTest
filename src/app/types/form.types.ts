import type dayjs from 'dayjs';

export type PaymentMethod = "card" | "cash" | "transfer";

export interface BookFormValues {
  client: string;
  book: string; 
  delivery: [dayjs.Dayjs, dayjs.Dayjs];
  methodpay: PaymentMethod;
  count: number;
  address: string;
  deliverytype: 1 | 2; 
}
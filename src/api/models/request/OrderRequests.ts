export interface OrderAddressRequest {
  addressId?: number;
  buildingInfo: string;
  city: string;
  country: string;
  landmark?: string;
  name: string;
  phone: string;
  pincode: string;
  state: string;
  streetInfo: string;
  type: string;
}

export type PaymentMode = 'COD' | 'NET_BANKING' | 'CREDIT_CARD' | 'DEBIT_CARD';

export interface PlaceOrderRequest {
  address: OrderAddressRequest;
  paymentMode: PaymentMode;
}

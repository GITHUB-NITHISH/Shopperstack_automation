export interface ShopperUpdateRequest {
  city?: string;
  country?: string;
  dob?: string;
  firstName?: string;
  lastName?: string;
  phone?: number;
  state?: string;
  zoneId?: string;
}

export interface ShopperAddressRequest {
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

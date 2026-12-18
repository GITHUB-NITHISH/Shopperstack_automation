export interface AddToCartRequest {
  productId: number;
  quantity: number;
}

export interface UpdateCartRequest extends AddToCartRequest {}

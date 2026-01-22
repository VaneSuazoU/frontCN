export interface Product {
  id: number;
  nombre: string;
  precio: number;
}

export interface CartItem extends Product {
  cantidad: number;
}

export interface OrderItemRequest {
  productId: number;
  cantidad: number;
}

export interface OrderSummaryItem {
  productId: number;
  nombre: string;
  cantidad: number;
  subtotal: number;
}

export interface OrderResponse {
  items: OrderSummaryItem[];
  total: number;
}

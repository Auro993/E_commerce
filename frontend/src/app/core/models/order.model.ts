export interface OrderItem {
  productId: number;
  name?: string;
  price: number;
  quantity: number;
  image?: string;
}

export interface Order {
  id?: number;
  userId?: number;
  items: OrderItem[];
  total: number;
  status?: string;
  shippingAddress?: any;
  paymentMethod?: string;
  createdAt?: string;
}

import { CartItem } from './cart-item';
import { User } from './user'; // Optional if you want full user details

export class Cart {
  id: number;
  user: User | null; // Or just userId: number if backend changes
  totalPrice: number;
  items: CartItem[]; // You missed this important field

  constructor(
    id: number,
    user: User | null,
    totalPrice: number,
    items: CartItem[]
  ) {
    this.id = id;
    this.user = user;
    this.totalPrice = totalPrice;
    this.items = items;
  }
}

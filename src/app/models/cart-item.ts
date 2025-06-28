
export class CartItem {
  id: number = 0;
  quantity: number;
  totalPrice: number;

  constructor(quantity: number, totalPrice: number) {
    this.quantity = quantity;
    this.totalPrice = totalPrice;
  }
}




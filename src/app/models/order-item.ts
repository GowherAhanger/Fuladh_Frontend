export class OrderItem {
    id: number;
    productId: number;
    quantity: number;
    orderId: number | null;
  
    constructor(id: number, productId: number, quantity: number, orderId: number | null) {
      this.id = id;
      this.productId = productId;
      this.quantity = quantity;
      this.orderId = orderId;
    }
  }
  
  
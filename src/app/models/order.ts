export class Order {
    id: number;
    orderDate: string | null;  // Alternatively, you can use Date type.
    orderStatus: boolean;
    totalPrice: number;
    userId: number | null;
  
    constructor(id: number, orderDate: string | null, orderStatus: boolean, totalPrice: number, userId: number | null) {
      this.id = id;
      this.orderDate = orderDate;
      this.orderStatus = orderStatus;
      this.totalPrice = totalPrice;
      this.userId = userId;
    }
  }
  
  
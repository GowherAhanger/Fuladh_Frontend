import { Product } from './product';




export class CartItem {
  id!:number;
  productId!: number;
  productName!: string;
  price!: number;
  quantity!: number;
  name: any;
  imageUrl!:string;
   product?: Product;

  constructor(quantity: number, price: number,imageUrl:string) {
    this.quantity = quantity;
    this.price = price;
    this.imageUrl=imageUrl;
   
  }
}




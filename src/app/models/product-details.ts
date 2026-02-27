import { Product } from './product';
export class ProductDetails {
  id: number;
  brand: string;
  longDescription: string;
  mfdDate: Date;
  expDate: Date;
  unit: number;
  size: string;
  color: string;
  product?: Product; // <-- now can be undefined

  constructor(
    id: number = 0,
    brand: string = '',
    longDescription: string = '',
    mfdDate: Date = new Date(),
    expDate: Date = new Date(),
    unit: number = 0,
    size: string = '',
    color: string = '',
    product?: Product
  ) {
    this.id = id;
    this.brand = brand;
    this.longDescription = longDescription;
    this.mfdDate = mfdDate;
    this.expDate = expDate;
    this.unit = unit;
    this.size = size;
    this.color = color;
    this.product = product;
  }
}

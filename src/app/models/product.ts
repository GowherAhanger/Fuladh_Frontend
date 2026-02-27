export class Product {
    id: number;
    description: string | null;
    name: string | null;
    price: number;
    categoryId: number | null;
    discription!: string | null;
    imageUrl: string | null;
  category: any;
  
    constructor(id: number, description: string | null, name: string | null, price: number, categoryId: number | null,imageUrl:string |null) {
      this.id = id;
      this.description = description;
      this.name = name;
      this.price = price;
      this.categoryId = categoryId;
      this.imageUrl = imageUrl;
    }
  }
  
  

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../models/product';
import { ProductDetails } from '../models/product-details';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  update(id: any, payload: ProductDetails) {
    throw new Error('Method not implemented.');
  }
  listProducts() {
    throw new Error('Method not implemented.');
  }
  private productUrl='http://localhost:8080/product/getProducts' ;
   private productDetailsUrl = 'http://localhost:8080/productDetails/getProductDetails';
   private addMoreDetailsUrl = 'http://localhost:8080/productDetails/addProductDetails';
  constructor(private http: HttpClient) {}
  getProducts():Observable<Product[]>{
     return this.http.get<Product[]>(`${this.productUrl}`);
  }

  // addProduct(product: any, image: File): Observable<any> {
  //   const formData = new FormData();
  
  //   // Convert product object to JSON string, then append
  //   formData.append('product', new Blob([JSON.stringify(product)], { type: 'application/json' }));
  //   formData.append('file', image); // Must match @RequestParam name
  
  //   return this.http.post('http://localhost:8080/product/addProduct', formData);
  // }

   addProduct(productData: FormData): Observable<any> {
    return this.http.post('http://localhost:8080/product/addProduct', productData);
  }
  
   getProductDetails(id: number): Observable<ProductDetails> {
    debugger;
    return this.http.get<ProductDetails>(`${this.productDetailsUrl}?productId=${id}`);
  }
  //********************************* */
  
addProductDetails(productDetails: FormData): Observable<any> {
  debugger;
    return this.http.post(this.addMoreDetailsUrl, productDetails);
  }

}
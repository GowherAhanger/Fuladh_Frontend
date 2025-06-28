import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private productUrl='http://localhost:8080/product/getProducts' ;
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
  
}

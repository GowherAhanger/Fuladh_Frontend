import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Cart } from '../models/cart';  // Adjust the import path
import { CartItem } from '../models/cart-item';  // Adjust the import path
import { Product } from '../models/product';
import { MatSnackBar } from '@angular/material/snack-bar';


@Injectable({
  providedIn: 'root'
})
export class CartService {
  addItemToCart(product: Product) {
    throw new Error('Method not implemented.');
  }
  private baseUrl = 'http://localhost:8080';

  private apiUrl = 'http://localhost:8080/cart/getCartItems';  // Your backend URL

  constructor(private http: HttpClient) { }

  // Fetch cart items from backend
  getCartItems(): Observable<CartItem[]> {
    return this.http.get<CartItem[]>(`${this.apiUrl}`);
  }

addToCartItem(cartItem: CartItem, userId: number, productId: number): Observable<any> {
  return this.http.post<any>(
    `${this.baseUrl}/cart/addToCart`,
    cartItem,
    {
      params: new HttpParams()
        .set('userId', userId.toString())
        .set('productId', productId.toString())
    }
  );
}



  // You can add other methods here like adding or removing items from the cart
}

import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Cart } from '../models/cart';  // Adjust the import path
import { CartItem } from '../models/cart-item';  // Adjust the import path
import { Product } from '../models/product';
import { MatSnackBar } from '@angular/material/snack-bar';





// @Injectable({
//   providedIn: 'root'
// })
// export class CartService {
  
//   addItemToCart(product: Product) {
//     throw new Error('Method not implemented.');
//   }
//   private baseUrl = 'http://localhost:8080';
  
  
//   constructor(private http: HttpClient) { }

//   // Fetch cart items from backend
  
//   getCartItems(userId: number): Observable<CartItem[]> {
//     const params = new HttpParams().set('userId', userId.toString());
//     console.log(this.http.get<CartItem[]>(`${this.baseUrl}/cart/items`, { params }));

//     return this.http.get<CartItem[]>(`${this.baseUrl}/cart/items`, { params });
  
//   }

// addToCartItem(cartItem: CartItem, userId: number, productId: number): Observable<any> {
//   return this.http.post<any>(
//     `${this.baseUrl}/cart/addToCart`,
//     cartItem,
//     {
//       params: new HttpParams()
//         .set('userId', userId.toString())
//         .set('productId', productId.toString())
//     }
//   );

// }
//  deleteCartItem(id: number): Observable<any> {
//     const params = new HttpParams().set('id', id.toString());
//     return this.http.delete<any>(`${this.baseUrl}/cart/deleteCartItem`, { params });
//   }




//   // You can add other methods here like adding or removing items from the cart
// }



@Injectable({
  providedIn: 'root'
})
export class CartService {
  private baseUrl = 'http://localhost:8080';

  constructor(private http: HttpClient) {}

  // Fetch cart items for a user
  getCartItems(userId: number): Observable<CartItem[]> {
    const params = new HttpParams().set('userId', userId.toString());
    return this.http.get<CartItem[]>(`${this.baseUrl}/cart/items`, { params });
  }

  // Add a cart item (low-level method)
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

addToCart(product: Product, userId: number = 1): Observable<any> {
  const cartItem: CartItem = new CartItem(
    1,                        // default quantity
    product.price,            // total price
    product.imageUrl ?? ''    // safe string
  );
  return this.addToCartItem(cartItem, userId, product.id);
}


  // Delete cart item
  deleteCartItem(id: number): Observable<any> {
    const params = new HttpParams().set('id', id.toString());
    return this.http.delete<any>(`${this.baseUrl}/cart/deleteCartItem`, { params });
  }
}

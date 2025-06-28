import { Component, OnInit } from '@angular/core';
import { Product } from '../../models/product';
import { ProductService } from '../../services/product.service';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { CartService } from '../../services/cart.service';
import { CartItem } from '../../models/cart-item';
import { MatSnackBar } from '@angular/material/snack-bar';


@Component({
  selector: 'app-product',
  standalone: true, // ✅ This is the key missing part
  imports: [CommonModule,MatButtonModule,MatCardModule],
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css'] // ✅ should be `styleUrls` (plural)
})
export class ProductComponent implements OnInit {
  Products: Product[] = [];
constructor(
  private productService: ProductService,
  private cartService: CartService,
  private snackBar: MatSnackBar // ✅ Add this
) {}


  ngOnInit(): void {
    this.productService.getProducts().subscribe({
      next: (res: Product[]) => {
        this.Products = res;
        console.log(res);
      },
      error: (err: any) => {
        console.error('Error loading products:', err);
      },
    });
  }

  getImageUrl(path: string | null){
    return "http://localhost:8080/" + path;
  }
  
addToCart(product: Product): void {
   debugger; 
    const quantity =66666;
    const totalPrice = product.price * quantity;

    const cartItem = new CartItem(quantity, totalPrice);
    const userId = 1; // TODO: Replace with dynamic user ID from auth service

    this.cartService.addToCartItem(cartItem, userId, product.id).subscribe({
      next: () => {
        this.snackBar.open(`${product.name} added to cart`, 'Close', {
          duration: 2000
        });
      },
      error: (err: any) => {
        console.error('Failed to add to cart', err);
        this.snackBar.open(`Failed to add ${product.name}`, 'Close', {
          duration: 2000
        });
      }
    });
  }


}
  


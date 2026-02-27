// // import { Component, OnInit } from '@angular/core';
// // import { Product } from '../../models/product';
// // import { ProductService } from '../../services/product.service';
// // import { CommonModule } from '@angular/common';
// // import { MatButtonModule } from '@angular/material/button';
// // import { MatCardModule } from '@angular/material/card';
// // import { CartService } from '../../services/cart.service';
// // import { CartItem } from '../../models/cart-item';
// // import { MatSnackBar } from '@angular/material/snack-bar';
// // import { MatDividerModule } from "@angular/material/divider";


// // @Component({
// //   selector: 'app-product',
// //   standalone: true, // ✅ This is the key missing part
// //   imports: [CommonModule, MatButtonModule, MatCardModule, MatDividerModule],
// //   templateUrl: './product.component.html',
// //   styleUrls: ['./product.component.css'] // ✅ should be `styleUrls` (plural)
// // })
// // export class ProductComponent implements OnInit {
// // loadProductDetails(arg0: any) {
// // throw new Error('Method not implemented.');
// // }
// //   Products: Product[] = [];
// // isLoading: any;
// // product: any;
// // error: any;
// // route: any;
// // constructor(
// //   private productService: ProductService,
// //   private cartService: CartService,
// //   private snackBar: MatSnackBar // ✅ Add this
// // ) {}


// //   ngOnInit(): void {
// //     this.productService.getProducts().subscribe({
// //       next: (res: Product[]) => {
// //         this.Products = res;
// //         console.log(res);
// //       },
// //       error: (err: any) => {
// //         console.error('Error loading products:', err);
// //       },
// //     });
// //   }

// //   getImageUrl(path: string | null){
// //     return "http://localhost:8080/" + path;
// //   }
  
// // addToCart(product: Product): void {
   
// //     const quantity =1;
// //     const totalPrice = product.price * quantity;
// //     const imageUrl='';

// //     const cartItem = new CartItem(quantity, totalPrice,imageUrl);
// //     const userId = 1; // TODO: Replace with dynamic user ID from auth service

// //     this.cartService.addToCartItem(cartItem, userId, product.id).subscribe({
// //       next: () => {
// //         this.snackBar.open(`${product.name} added to cart`, 'Close', {
// //           duration: 2000
// //         });
// //       },
// //       error: (err: any) => {
// //         console.error('Failed to add to cart', err);
// //         this.snackBar.open(`Failed to add ${product.name}`, 'Close', {
// //           duration: 2000
// //         });
// //       }
// //     });
// //   }


// // }
  
// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { Product } from '../../models/product';
// import { ProductService } from '../../services/product.service';
// import { CartService } from '../../services/cart.service';
// import { CartItem } from '../../models/cart-item';
// import { MatSnackBar } from '@angular/material/snack-bar';
// import { MatButtonModule } from '@angular/material/button';
// import { MatCardModule } from '@angular/material/card';
// import { MatDividerModule } from '@angular/material/divider';
// import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

  
// @Component({
//   selector: 'app-product',
//   standalone: true,
//   imports: [
//     CommonModule,
//     MatButtonModule,
//     MatCardModule,
//     MatDividerModule,
//     MatProgressSpinnerModule
//   ],
//   templateUrl: './product.component.html',
//   styleUrls: ['./product.component.css']
// })
// export class ProductComponent implements OnInit {
// [x: string]: any;
//   products: Product[] = [];
//   isLoading: boolean = true;
//   error: string | null = null;

//   constructor(
//     private productService: ProductService,
//     private cartService: CartService,
//     private snackBar: MatSnackBar
//   ) {}

//   ngOnInit(): void {
//     this.loadProducts();
//   }

//   loadProducts(): void {
//     this.isLoading = true;
//     this.error = null;
    
//     this.productService.getProducts().subscribe({
//       next: (products: Product[]) => {
//         this.products = products;
//         this.isLoading = false;
//       },
//       error: (err) => {
//         console.error('Error loading products:', err);
//         this.error = 'Failed to load products. Please try again.';
//         this.isLoading = false;
//       }
//     });
//   }

//   getImageUrl(path: string | null): string {
//     return path ? `http://localhost:8080/${path}` : 'assets/images/placeholder.png';
//   }

//   addToCart(product: Product): void {
//     const cartItem = new CartItem(
//       1, // quantity
//       product.price, // totalPrice
//       this.getImageUrl(product.imageUrl)
//     );

//     this.cartService.addToCartItem(cartItem, 1, product.id).subscribe({
//       next: () => this.showSuccessMessage(`${product.name} added to cart`),
//       error: (err) => {
//         console.error('Failed to add to cart', err);
//         this.showErrorMessage(`Failed to add ${product.name} to cart`);
//       }
//     });
//   }

//   private showSuccessMessage(message: string): void {
//     this.snackBar.open(message, 'Close', { duration: 2000 });
//   }

//   private showErrorMessage(message: string): void {
//     this.snackBar.open(message, 'Close', { 
//       duration: 2000,
//       panelClass: ['error-snackbar']
//     });
//   }
// }


import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/product';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { CartItem } from '../../models/cart-item';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatCardModule,
    MatDividerModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css']
})
export class ProductComponent implements OnInit {
  products: Product[] = []; // ✅ lowercase and matches HTML
  isLoading = true;
  error: string | null = null;
  

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private snackBar: MatSnackBar,
    private router: Router

  ) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.isLoading = true;
    this.error = null;
    
    this.productService.getProducts().subscribe({
      next: (products: Product[]) => {
        this.products = products;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading products:', err);
        this.error = 'Failed to load products. Please try again.';
        this.isLoading = false;
      }
    });
  }

  getImageUrl(path: string | null): string {
    return path ? `http://localhost:8080/${path}` : 'assets/images/placeholder.png';
  }

  addToCart(product: Product): void {
    const cartItem = new CartItem(
      1, // quantity
      product.price, // totalPrice
      this.getImageUrl(product.imageUrl)
    );

    this.cartService.addToCartItem(cartItem, 1, product.id).subscribe({
      next: () => this.showSuccessMessage(`${product.name} added to cart`),
      error: (err) => {
        console.error('Failed to add to cart', err);
        this.showErrorMessage(`Failed to add ${product.name} to cart`);
      }
    });
  }

  private showSuccessMessage(message: string): void {
    this.snackBar.open(message, 'Close', { duration: 2000 });
  }

  private showErrorMessage(message: string): void {
    this.snackBar.open(message, 'Close', { 
      duration: 2000,
      panelClass: ['error-snackbar']
    });
  }
  
  getProductDetails(id:number){
    debugger;
    this.router.navigate(['/productDetails' ],{
            queryParams: {  productId:id }
          });
  }
}

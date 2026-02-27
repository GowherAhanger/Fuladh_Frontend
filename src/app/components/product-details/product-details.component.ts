
// import { Component, OnInit } from '@angular/core';
// import { ProductDetails } from '../../models/product-details';
// import { ProductService } from '../../services/product.service';
// import { ActivatedRoute } from '@angular/router';
// import { CommonModule } from '@angular/common';
// import { MatCardModule } from '@angular/material/card';
// import { MatDividerModule } from '@angular/material/divider';
// import { MatButtonModule } from '@angular/material/button';
// import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
// import { Product } from '../../models/product';
// import { CartService } from '../../services/cart.service'; // ✅ import your CartService
// import { MatSnackBar } from '@angular/material/snack-bar';

// @Component({
//   selector: 'app-product-details',
//   standalone: true,
//   imports: [
//     CommonModule,
//     MatCardModule,
//     MatDividerModule,
//     MatButtonModule,
//     MatProgressSpinnerModule
//   ],
//   templateUrl: './product-details.component.html',
//   styleUrls: ['./product-details.component.css']
// })
// export class ProductDetailsComponent implements OnInit {
//   product: ProductDetails = new ProductDetails();
//   isLoading = true;
//   error: string | null = null;
//   productId: number = 0;

//   constructor(
//     private snackBar: MatSnackBar,
//     private productService: ProductService,
//     private route: ActivatedRoute,
//     private cartService: CartService 
     
//   ) {}

//   ngOnInit(): void {
//     this.productId = +this.route.snapshot.queryParamMap.get('productId')!;
//     this.loadProductDetails(this.productId);
//   }

//   getImageUrl(path: string | null | undefined): string {
//     return path ? `http://localhost:8080/${path}` : 'assets/images/placeholder.png';
//   }

//   loadProductDetails(productId: number): void {
//     this.isLoading = true;
//     this.error = null;

//     this.productService.getProductDetails(productId).subscribe({
//       next: (response) => {
//         if (response) {
//           this.product = new ProductDetails(
//             response.id,
//             response.brand,
//             response.longDescription,
//             response.mfdDate,
//             response.expDate,
//             response.unit,
//             response.size,
//             response.color,
//             response.product
//           );
//         }
//         this.isLoading = false;
//       },
//       error: () => {
//         this.error = 'Failed to load product details';
//         this.isLoading = false;
//       }
//     });
//   }

//     addToCart(product: Product | undefined): void {
//     if (!product) return;

//     this.cartService.addToCart(product).subscribe({
//       next: () => {
//         this.showSuccessMessage(`${product.name} added to cart`);
//       },
//       error: (err: any) => {
//         console.error('Failed to add to cart', err);
//         this.showErrorMessage(`Failed to add ${product.name} to cart`);
//       }
//     });
//   }

  



//   private showSuccessMessage(message: string) {
//     alert(message); // later replace with MatSnackBar
//   }

//   private showErrorMessage(message: string) {
//     alert(message);
//   }
// }

import { Component, OnInit } from '@angular/core';
import { ProductDetails } from '../../models/product-details';
import { ProductService } from '../../services/product.service';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Product } from '../../models/product';
import { CartService } from '../../services/cart.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatDividerModule,
    MatButtonModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './product-details.component.html',
  styleUrls: ['./product-details.component.css']
})
export class ProductDetailsComponent implements OnInit {
  product: ProductDetails = new ProductDetails();
  isLoading = true;
  error: string | null = null;
  productId: number = 0;

  constructor(
    private productService: ProductService,
    private route: ActivatedRoute,
    private cartService: CartService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.productId = +this.route.snapshot.queryParamMap.get('productId')!;
    this.loadProductDetails(this.productId);
  }

  getImageUrl(path: string | null | undefined): string {
    return path ? `http://localhost:8080/${path}` : 'assets/images/placeholder.png';
  }

  loadProductDetails(productId: number): void {
    debugger;
    this.isLoading = true;
    this.error = null;

    this.productService.getProductDetails(productId).subscribe({
      next: (response) => {
        if (response) {
          this.product = new ProductDetails(
            response.id,
            response.brand,
            response.longDescription,
            response.mfdDate,
            response.expDate,
            response.unit,
            response.size,
            response.color,
            response.product
          );
        }
        this.isLoading = false;
        debugger;
        console.log(response);
      },
      error: () => {
        this.error = 'Failed to load product details';
        this.isLoading = false;
      }
    });
  }

  // ✅ Add to cart method
  addToCart(product: Product | undefined): void {
    if (!product) return;

    this.cartService.addToCart(product).subscribe({
      next: () => {
        this.showSuccessMessage(`${product.name} added to cart`);
      },
      error: (err: any) => {
        console.error('Failed to add to cart', err);
        this.showErrorMessage(`Failed to add ${product.name} to cart`);
      }
    });
  }

  // ✅ Snackbar helpers
  private showSuccessMessage(message: string): void {
    this.snackBar.open(message, 'Close', {
      duration: 3000,
      panelClass: ['success-snackbar']
    });
  }

  private showErrorMessage(message: string): void {
    this.snackBar.open(message, 'Close', {
      duration: 3000,
      panelClass: ['error-snackbar']
    });
  }

}



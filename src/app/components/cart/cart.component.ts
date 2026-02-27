import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';
import { Cart } from '../../models/cart';
import { CartItem } from '../../models/cart-item';
import { MatTableModule } from '@angular/material/table';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatTableModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule
  ],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
  export class CartComponent implements OnInit {
getCartTotal(): number {
  return this.cartItem.controls.reduce((acc, row) => {
    const price = row.get('price')?.value || 0;
    const quantity = row.get('quantity')?.value || 0;
    return acc + price * quantity;
  }, 0);
}

placeOrder() {
  // Add your order placement logic here
  console.log("Order placed!");
}

  cartForm: FormGroup;
  cartItemList: CartItem[] = [];

  displayedColumns: string[] = ['remove', 'product', 'price', 'quantity', 'subtotal'];

  constructor(private fb: FormBuilder, private cartService: CartService) {
    this.cartForm = this.fb.group({
      items: this.fb.array([])
    });
  }

  ngOnInit(): void {
  const userId = 1; // Replace with dynamic userId
    this.getCartItems(userId);
  // this.cartService.getCartItems(userId).subscribe({
  //   next: (items) => {
  //     this.cartItemList = items;
  //     const formGroups = items.map(item =>
  //       this.fb.group({
  //          id: [item.id],
  //         productId: [item.productId],
  //         name: [item.productName],
  //         price: [item.price],
  //         quantity: [item.quantity],
  //         // image: [item.product.image]
  //       })
  //     );
  //     const formArray = this.fb.array(formGroups);
  //     this.cartForm.setControl('items', formArray);
  //   },
  //   error: (err) => {
  //     console.error('Failed to load cart items:', err);
  //   }
  // });
}

getCartItems(userId: number){
  this.cartService.getCartItems(userId).subscribe({
    next: (items) => {
      this.cartItemList = items;
      const formGroups = items.map(item =>
        this.fb.group({
           id: [item.id],
          productId: [item.productId],
          name: [item.productName],
          price: [item.price],
          quantity: [item.quantity],
           imageUrl: [item.product?.imageUrl || item.imageUrl || '']
          
           
        
        })
      );
      const formArray = this.fb.array(formGroups);
      this.cartForm.setControl('items', formArray);
    },
    error: (err) => {
      console.error('Failed to load cart items:', err);
    }
  });
}


  get cartItem(): FormArray {
    console.log(this.cartForm.get('items') as FormArray);
    return this.cartForm.get('items') as FormArray;
  }

  getSubtotal(index: number): number {
    const item = this.cartItem.at(index).value;
    
    return item.price * item.quantity;
  }


onDeleteCartItem(index: number): void {
  const cartItem = this.cartItem.at(index).value;

  const cartItemId = cartItem.id; // ✅ correct cart item ID
  console.log('Deleting cart item with ID:', cartItemId);

  this.cartService.deleteCartItem(cartItemId).subscribe({
    next: () => {
      this.cartItem.removeAt(index); // ✅ removes from form
    },
    error: (err) => {
      console.error('Delete failed:', err);
    }
  });
}




  updateCart(): void {
    console.log('Updated cart values:', this.cartForm.value);
  }
}

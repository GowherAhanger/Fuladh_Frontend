import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormArray, ReactiveFormsModule, AbstractControl } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';


import { CartService } from '../../services/cart.service';
import { CartItem } from '../../models/cart-item';

@Component({
  selector: 'app-cart',
  standalone: true,
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css'],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatTableModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule
  ]
})
export class CartComponent implements OnInit {
  @Input() visible = true;
  cartForm: FormGroup;
  shipping = 45;
  cartId = 1;  // You can make this dynamic if needed
  cartItems: CartItem[] = [];
  items: any;

  constructor(private fb: FormBuilder, private cartService: CartService) {
    this.cartForm = this.fb.group({
      items: this.fb.array([])  // Initialize as an empty array
    });
  }

  ngOnInit(): void {
    this.loadCartItems();
  }

  // Method to load cart items from the backend
  loadCartItems(): void {
    this.cartService.getCartItems().subscribe(
      (items) => {
        this.cartItems = items;
        this.populateCartForm(items);  // Populate the form with the fetched items
      },
      (error) => {
        console.error('Error fetching cart items', error);
      }
    );
  }

  // Populate the cart form with the fetched items
  populateCartForm(items: CartItem[]): void {
    const itemsArray = items.map(item =>
      this.fb.group({
        id: item.id,
        totalPrice: item.totalPrice,
      })
    );
    this.cartForm.setControl('items', this.fb.array(itemsArray));
  }
  
  // get subtotal(): number {
  //   return this.items.reduce((sum: number, ctrl: FormGroup) =>
  //     sum + ctrl.value.totalPrice, 0);
  // }

  get subtotal(): number {
    return this.items.controls.reduce((sum: number, ctrl: AbstractControl) => {
      const group = ctrl as FormGroup;
      return sum + (group.value.totalPrice || 0);
    }, 0);
  }
  get total(): number {
    return this.subtotal + this.shipping;
  }
  

  removeItem(index: number) {
    this.items.removeAt(index);
  }

  updateCart() {
    // Implement logic to update the cart on the backend
  }

  checkOut() {
    // Implement checkout functionality
  }

  columns = ['remove', 'id', 'totalPrice'];

}

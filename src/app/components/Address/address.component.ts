// src/app/address/address.component.ts
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AddressService } from '../../services/address.service';
import { AuthService } from '../../services/auth.service';
import { Address } from '../../models/address';
import {jwtDecode} from 'jwt-decode';


@Component({
  selector: 'app-address',
  standalone: true,
  imports: [
    CommonModule,
    HttpClientModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSnackBarModule
  ],
  templateUrl: './address.component.html',
  styleUrls: ['./address.component.css']
})
export class AddressComponent implements OnInit {
  private addressService = inject(AddressService);
  private authService = inject(AuthService);
  private snackBar = inject(MatSnackBar);

  userId = 1;
  address?: Address;
  showForm = false;

  form = new FormGroup({
    addressLine1: new FormControl('', Validators.required),
    addressLine2: new FormControl(''),
    city: new FormControl('', Validators.required),
    state: new FormControl('', Validators.required),
    pinCode: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email])
  });

  getLoggedInUserId(): number {
    return Number(localStorage.getItem('userId')) || 0;
  }

  ngOnInit() {
    
   

  //  this.userId = this.authService.getLoggedInUserId();
      this.userId =this.getLoggedInUserId();
    if (!this.userId || this.userId <= 0) {
      this.snackBar.open('User not logged in', 'Close', { duration: 3000 });
      return;
    }

    this.loadAddress();
  }

  loadAddress() {
    this.addressService.getAddressByUserId(this.userId).subscribe({
      next: (res) => {
        this.address = new Address(res);
        this.form.patchValue(res);
      },
      error: () => {
        this.address = undefined;
      }
    });
  }

  toggleForm() {
    this.showForm = !this.showForm;

    if (this.showForm && this.address) {
      this.form.patchValue(this.address);
    }
  }

  submit() {
    if (this.form.invalid) return;

    const newAddress = new Address({
      ...this.form.value,
      userId: this.userId,
      id: this.address?.id || 0
    });

    this.addressService.addOrUpdate(newAddress).subscribe({
      next: () => {
        this.snackBar.open('Address saved successfully', 'Close', { duration: 2000 });
        this.loadAddress();
        this.showForm = false;
      },
      error: () => {
        this.snackBar.open('Failed to save address', 'Close', { duration: 2000 });
      }
    });
  }

  confirmOrder() {
    this.snackBar.open('Order Confirmed', 'Close', { duration: 2000 });
  }
}

function decodeJwt(token: string) {
  throw new Error('Function not implemented.');
}


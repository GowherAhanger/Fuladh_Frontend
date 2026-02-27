import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { Moredetails } from '../../models/moredetails';
import { MatIconModule } from '@angular/material/icon';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-moredetails',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatButtonModule,
     MatIconModule
  ],
  templateUrl: './moredetails.component.html',
  styleUrls: ['./moredetails.component.css']
})
export class MoredetailsComponent {
  moreDetailsForm: FormGroup;
  productId:string|null= '';
  
  ngOnInit(): void {
  this.productId = this.route.snapshot.queryParamMap.get('id');
  console.log('Received ID:', this.productId);
  }

  constructor(private fb: FormBuilder, private route: ActivatedRoute ,private productService:ProductService) {
    this.moreDetailsForm = this.fb.group({
      id: [0],
      brand: ['', Validators.required],
      longDescription: ['', Validators.required],
      mfdDate: [null, Validators.required],
      expDate: [null, Validators.required],
      unit: [0, [Validators.required, Validators.min(1)]],
      size: ['', Validators.required],
      color: ['', Validators.required]
    });
  }

  // onSubmit(): void {
  //   if (this.moreDetailsForm.valid) {
  //     const details: Moredetails = this.moreDetailsForm.value;
  //     console.log('Form submitted:', details);
  //   }
  // }

   onSubmit(): void 
  {
      debugger;
    // if (this.moreDetailsForm.invalid) {
    //   return;
    // }

    const formData = new FormData();
    formData.append('brand', this.moreDetailsForm.get('brand')?.value);
    formData.append('longDescription', this.moreDetailsForm.get('longDescription')?.value);
    formData.append('mfdDate', this.moreDetailsForm.get('mfdDate')?.value.toString());
    formData.append('expDate', this.moreDetailsForm.get('expDate')?.value);
     formData.append('unit', this.moreDetailsForm.get('unit')?.value.toString());
    formData.append('size', this.moreDetailsForm.get('size')?.value);
    formData.append('productId', String(this.productId ?? ''));
    
    this.productService.addProductDetails(formData).subscribe({
      
      next: (res) => {
        console.log('ProductDetails added successfully', res);
        debugger;
        console.log(res);
        alert('ProductDetails added!');
       
        
      },
      error: (err) => {
        console.error('Error adding product', err);
        alert('Failed to add product');
      }
    });
  }
}





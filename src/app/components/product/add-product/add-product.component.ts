import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { ProductService } from '../../../services/product.service';
import { CategoryService } from '../../../services/category.service';
import { Category } from '../../../models/category';
import { MatIconModule } from "@angular/material/icon";
import { Router } from '@angular/router';
import { A11yModule } from "@angular/cdk/a11y";  // This import is important!


@Component({
  selector: 'app-add-product',
  imports: [CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule, A11yModule],
  templateUrl: './add-product.component.html',
  styleUrl: './add-product.component.css'
})
export class AddProductComponent {
   productForm: FormGroup;
    selectedImage: File | null = null;
  
    categories :Category[] = [];
  
  
    constructor(private fb: FormBuilder,
       private productService:ProductService,
      private categoryService:CategoryService, 
       private router: Router) {
       this.productForm = this.fb.group({
        name: ['', Validators.required],
        description: ['', Validators.required],
        price: [0, [Validators.required, Validators.min(0)]],
        category: ['', Validators.required],
        //image: [null, Validators.required]
      });
    }
    ngOnInit(): void {
        this.categoryService.getCategory().subscribe({
          next: (res: Category[]) => {
            this.categories = res;
            console.log(res);
          },
          error: (err: any) => {
            console.error('Error loading products:', err);
          },
        });
      }
  
    onImageSelected(event: any) {
      this.selectedImage = event.target.files[0];
    }
  
    // onSubmit() {
    //   debugger;
    //   // if (this.productForm.valid && this.selectedImage) {
    //     if (this.selectedImage) {
    //     const product = {
    //       name: this.productForm.value.name,
    //       discription: this.productForm.value.description,
    //       price: this.productForm.value.price,
    //       category: {
    //         id: this.productForm.value.category
    //       }
    //     };

    //     this.productService.addProduct(product, this.selectedImage).subscribe({
    //       next: res => {
    //         console.log('Product added successfully:', res);
    //         this.productForm.reset();
    //       },
    //       error: err => {
    //         console.error('Error:', err);
    //       }
    //     });
    //   }
    // }
    
    // Add the goToMoreDetails method here
  goToMoreDetails(id: number): void {
    debugger;
    this.router.navigate(['/moreDetails'], { queryParams: {id} });
  }

  onSubmit(): void {
      debugger;
    if (this.productForm.invalid) {
      return;
    }

    const formData = new FormData();
    formData.append('name', this.productForm.get('name')?.value);
    formData.append('description', this.productForm.get('description')?.value);
    formData.append('price', this.productForm.get('price')?.value.toString());
    formData.append('category', this.productForm.get('category')?.value);
    if (this.selectedImage) {
    formData.append('image', this.selectedImage, this.selectedImage.name);
  }
    
    this.productService.addProduct(formData).subscribe({
      
      next: (res) => {
        console.log('Product added successfully', res);
        debugger;
        console.log(res);
        alert('Product added!');
        //this.productForm.reset();
        this.goToMoreDetails(res.id);
      },
      error: (err) => {
        console.error('Error adding product', err);
        alert('Failed to add product');
      }
    });
  }

}

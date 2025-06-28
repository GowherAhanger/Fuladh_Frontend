import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './registration.component.html',
  styleUrls: ['./registration.component.css'],
  imports:[ReactiveFormsModule,
    HttpClientModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,]
})
export class RegistrationComponent {
  registerForm: FormGroup;
  hidePassword = true;
  hideConfirmPassword = true;

  constructor(private fb: FormBuilder, private http: HttpClient,private router:Router) {
    this.registerForm = this.fb.group(
      {
        fullName: ['', [Validators.required]],
        email: ['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, Validators.minLength(6)]],
        confirmPassword: ['', [Validators.required]],
      },
      { validators: this.passwordMatchValidator }
    );
  }

  passwordMatchValidator(form: FormGroup) {
    const password = form.get('password')?.value;
    const confirmPassword = form.get('confirmPassword')?.value;
    return password === confirmPassword ? null : { mismatch: true };
  }
     
  onSubmit() {
    debugger;
    if (this.registerForm.valid) {
      const data = {
        fullName: this.registerForm.value.fullName,
        emailId: this.registerForm.value.email,
        password: this.registerForm.value.password,
        
      };
  
      this.http.post('http://localhost:8080/auth/register', data).subscribe({
        next: (res) => {
          alert('Registration successful!');
          this.router.navigate(['/login']);
          this.registerForm.reset();
        },
        error: (err) => {
          const errorMessage = err.error?.message || 'Registration failed';
          alert('Registration failed: ' + errorMessage);
        }
        
      });
    }
  }
  
}

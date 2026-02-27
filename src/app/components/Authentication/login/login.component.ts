import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { Router } from '@angular/router';



@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  imports:[ReactiveFormsModule,
    HttpClientModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,]
})
export class LoginComponent {
  loginForm: FormGroup;

  constructor(private fb: FormBuilder, private http: HttpClient,private router: Router) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]],
    });
  }

  onSubmit() {
    
    if (this.loginForm.valid) {
      const credentials = {
        emailId: this.loginForm.value.email,
        password: this.loginForm.value.password
      };
      console.log('Cred:'+credentials);
      this.http.post('http://localhost:8080/auth/login', credentials).subscribe({
        next: (res:any) => {
          console.log('Login successful', res);
          //Save token in local storage
          localStorage.setItem('token', res.token);
          localStorage.setItem('userId', res.id.toString());
          console.log(res.token);
          debugger;
          //Navigate to register page
          this.router.navigate(['/products' ],{
            queryParams: {  emailId: credentials.emailId }
          });
        },
        error: (err) => {
          console.error('Login failed', err);
        },
      });
    }
  }
}

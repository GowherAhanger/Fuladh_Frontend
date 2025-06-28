import { Routes } from '@angular/router';
import { LoginComponent } from './components/Authentication/login/login.component';
import { RegistrationComponent } from './components/Authentication/registration/registration.component';
import { AppComponent } from './app.component';
import { UserComponent } from './components/user/user.component';
import { HomeComponent } from './components/home/home.component';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { ProductComponent } from './components/product/product.component';
import { CartComponent } from './components/cart/cart.component';
import { AddProductComponent } from './components/product/add-product/add-product.component';




export const routes: Routes = [
    { path: '', component: AppComponent },
    {path: 'login', component:LoginComponent},
    { path: 'register', component: RegistrationComponent },
    {path: 'getUsers', component:UserComponent},
    {path: 'home', component:HomeComponent},
    {path: 'header', component: HeaderComponent},
    {path: 'footer', component: FooterComponent},
    {path: 'Products', component:ProductComponent},
    {path: 'Cart', component:CartComponent},
    {path: 'addProduct', component: AddProductComponent}

];

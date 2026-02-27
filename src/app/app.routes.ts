import { Routes } from '@angular/router';
import { LoginComponent } from './components/Authentication/login/login.component';
import { RegistrationComponent } from './components/Authentication/registration/registration.component';
import { UserComponent } from './components/user/user.component';
import { HomeComponent } from './components/home/home.component';
import { ProductComponent } from './components/product/product.component';
import { CartComponent } from './components/cart/cart.component';
import { AddProductComponent } from './components/product/add-product/add-product.component';
import { AddressComponent } from './components/Address/address.component';
import { ProductDetailsComponent } from './components/product-details/product-details.component';
import { MoredetailsComponent } from './components/moredetails/moredetails.component';

export const routes: Routes = [
  // Redirect empty path to home
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  
  // Main content routes (with header/footer)
  {
    path: '',
    children: [
      { path: 'home', component: HomeComponent },
      { path: 'products', component: ProductComponent },
      { path: 'Cart', component: CartComponent },
      { path: 'productDetails', component: ProductDetailsComponent},
      { path: 'getUsers', component: UserComponent },
      { path: 'displayAddress', component: AddressComponent },
      { path: 'addProduct', component: AddProductComponent },
      { path: 'moreDetails',component: MoredetailsComponent}
    ]
  },
  
  // Auth routes (no header/footer needed)
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegistrationComponent },

  // Wildcard route for 404 page (create this component if needed)
  // { path: '**', component: NotFoundComponent }
];
import { Injectable } from '@angular/core';
import {jwtDecode} from 'jwt-decode';


@Injectable({
  providedIn: 'root'
})
export class AuthService {
   getLoggedInUserId(): number {
    return Number(localStorage.getItem('userId')) || 0;
  }

  constructor() {}
}
  


// src/app/services/address.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Address } from '../models/address';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AddressService {
  private baseUrl = 'http://localhost:8080/address';

  constructor(private http: HttpClient) {}

  getAddressByUserId(userId: number): Observable<Address> {
    return this.http.get<Address>(`${this.baseUrl}/getAddressById`, {
      params: { userId: userId.toString() }
    });
  }

  addOrUpdate(address: Address): Observable<any> {
    return this.http.post(`${this.baseUrl}/addAddress`, address);
  }
}


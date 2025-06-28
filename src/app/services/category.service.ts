import { Injectable } from '@angular/core';
import { Category } from '../models/category';
import { HttpClient } from '@angular/common/http';
import { Observable} from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class CategoryService {

 private categoryUrl='http://localhost:8080/category/getCategory' ;
   constructor(private http: HttpClient) {}
   getCategory():Observable<Category[]>{
      return this.http.get<Category[]>(`${this.categoryUrl}`);
   }
 
}

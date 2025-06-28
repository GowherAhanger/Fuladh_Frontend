import { HttpClient ,HttpHeaders} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AppService {
  
  private apiUrl = 'http://localhost:8080/user/getUsers';

  constructor(private client: HttpClient) { }

  getUsers():Observable<any>{
   
    return this.client.get<any>(this.apiUrl);
  }
}

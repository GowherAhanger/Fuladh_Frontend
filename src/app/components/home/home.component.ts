import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  emailId: string= '' ;
  
  constructor( private router:ActivatedRoute) {  
  }
  ngOnInit(){
    this.router.queryParams.subscribe(params => {
      this.emailId= params['emailId'];   // 123
    
    });
  }

}

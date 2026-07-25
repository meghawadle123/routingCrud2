import { Component, OnInit } from '@angular/core';
import {  Router } from '@angular/router';
import { AuthService } from 'src/app/service/auth.service';
import { MatsnackbarService } from 'src/app/service/matsnackbar.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit {

  constructor(private _authservice:AuthService,
    private _snackbar:MatsnackbarService,
    private _router:Router
  ) { }

  ngOnInit(): void {

  }

  LogOut(){
    this._authservice.logOut().subscribe({
      next:data=>{
        this._snackbar.Opensnckabr(data.msg);
        this._router.navigate(['']);
      }
    })
  }
}

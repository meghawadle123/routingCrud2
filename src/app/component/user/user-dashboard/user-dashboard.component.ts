import { Component, OnInit } from '@angular/core';
import { IUser } from 'src/app/models/users';
import { UsersService } from 'src/app/service/users.service';

@Component({
  selector: 'app-user-dashboard',
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.scss']
})
export class UserDashboardComponent implements OnInit {
userArr!:Array<IUser>
  constructor(private _userservice:UsersService) { }

  ngOnInit(): void {
    this.fetchAllUserData();
  }

  fetchAllUserData(){
     this._userservice.fetchAllUser().subscribe({
      next:data=>{
        this.userArr=data;
      }
     })
  }

}

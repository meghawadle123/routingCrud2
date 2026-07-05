import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { IUser } from 'src/app/models/users';
import { MatsnackbarService } from 'src/app/service/matsnackbar.service';
import { UsersService } from 'src/app/service/users.service';
import { GetconfirmComponent } from '../../getconfirm/getconfirm.component';

@Component({
  selector: 'app-single-user',
  templateUrl: './single-user.component.html',
  styleUrls: ['./single-user.component.scss']
})
export class SingleUserComponent implements OnInit {
UserDetails!:IUser
UserId!:string

  constructor(private _routes:ActivatedRoute,
    private _userservice:UsersService,
    private _matsnackbar:MatsnackbarService,
    private _matdialog:MatDialog,
    private _router:Router
  ) { }

  ngOnInit(): void {
      this.fetchUserObj();
  }

  fetchUserObj(){
    this._routes.params.subscribe(data=>{
      this.UserId=data['userId'];
      if(this.UserId){
        this._userservice.fetchUserByid(this.UserId).subscribe({
          next:data=>{
            this.UserDetails=data;
          },
          error:err=>{
            this._matsnackbar.Opensnckabr(err);
          }
        })
      }
    })
  }

  Onremove(){
     let config=new MatDialogConfig();
     config.data='Are You Sure?You want to remove It!!',
     config.disableClose=true;
     config.width='450px';
     let confirm=this._matdialog.open(GetconfirmComponent,config);
     confirm.afterClosed().subscribe(data=>{
        if(data){
          this._userservice.onRemove(this.UserId).subscribe({
            next:data=>{
              this._matsnackbar.Opensnckabr(data.msg);
              this._router.navigate(['users'])
            }
          })
        }
      
     })
  }
}

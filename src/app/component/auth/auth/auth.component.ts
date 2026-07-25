import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/service/auth.service';
import { MatsnackbarService } from 'src/app/service/matsnackbar.service';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.scss']
})
export class AuthComponent implements OnInit {
HasAlreadyAccount:boolean=false;
loginForm!:FormGroup;
signUpform!:FormGroup;
  constructor(private _authService:AuthService,
    private _snackbar:MatsnackbarService,
    private _router:Router
  ) { }

  ngOnInit(): void {
    this.createLoginForm();
    this.createSignUpform();
  }

  createLoginForm(){
    this.loginForm=new FormGroup({
      email:new FormControl(null,[Validators.required]),
      password:new FormControl(null,[Validators.required])
    })
  }

  createSignUpform(){
    this.signUpform=new FormGroup({
       email:new FormControl(null,[Validators.required]),
      password:new FormControl(null,[Validators.required]),
      userRole:new FormControl(null,[Validators.required])
    })
  }

  loginformL(){
    if(this.loginForm.invalid){
      return this.loginForm.markAllAsTouched();
    }else{
      let loginObj=this.loginForm.value;
      this._authService.login(loginObj).subscribe({
        next:data=>{
          this._authService.savetoken(data.token);
          this._authService.saveuserRole(data.userRole);
          this._router.navigate(['home']);
          this._snackbar.Opensnckabr(data.message);
        },error:err=>{
          this._snackbar.Opensnckabr(err.message);
        }
      })
    }
  }

  signupforml(){
    if(this.signUpform.invalid){
      return this.signUpform.markAllAsTouched()
    }else{
      let signUpObj=this.signUpform.value;
      this._authService.signUp(signUpObj).subscribe({
        next:data=>{
          
        }
      })
    }
  }
}

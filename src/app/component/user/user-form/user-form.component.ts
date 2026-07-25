import { Component, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { IUser } from 'src/app/models/users';
import { MatsnackbarService } from 'src/app/service/matsnackbar.service';
import { UsersService } from 'src/app/service/users.service';

@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.scss']
})
export class UserFormComponent implements OnInit {
  registerForm!: FormGroup
  IsInEditMode: boolean = false;
UserId!:string;
EditUser!:IUser;

  constructor(private _userService:UsersService,
    private _matsnackbar:MatsnackbarService,
    private _router:Router,
    private _routes:ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.createForm();
    this.AddSkills();
    this.currentValueHandler();
    this.isAddSamehandler();
    this.onEdit();

  }

  createForm() {
    this.registerForm = new FormGroup({
      userName: new FormControl(null, [Validators.required]),
      userRole: new FormControl(null, [Validators.required]),
      profileDescription: new FormControl(null, [Validators.required]),
      profileImage: new FormControl(null, [Validators.required]),
      experience: new FormControl(null, [Validators.required]),
      isActive: new FormControl(null, [Validators.required]),
      isAddSame: new FormControl({ value: null, disabled: true }, [Validators.required]),
      address: new FormGroup({
        currentAddress: new FormGroup({
          city: new FormControl(null, [Validators.required]),
          state: new FormControl(null, [Validators.required]),
          country: new FormControl('India'),
          zipCode: new FormControl(null, [Validators.required])

        }),
        permanentAddress: new FormGroup({
          city: new FormControl(null, [Validators.required]),
          state: new FormControl(null, [Validators.required]),
          country: new FormControl('India'),
          zipCode: new FormControl(null, [Validators.required])

        })
      }),
      skills: new FormArray([])

    })
  }

  AddSkills() {
    if(this.formcontrols['skills'].valid){
    let SkillsControl = new FormControl(null, [Validators.required]);
    this.SkillsArray.push(SkillsControl)
    }
   
  }

  OnuserAdd() {
    let userObj:IUser={
      ...this.registerForm.getRawValue(),
      userId:Date.now().toString()
    }
    this._userService.onAdduser(userObj).subscribe({
      next:data=>{
        this._matsnackbar.Opensnckabr(data.msg);
        this._router.navigate(['users'])
      }
    })
  }


  onremove(id: number) {
    this.SkillsArray.removeAt(id);
  }

  get formcontrols() {
    return this.registerForm.controls;
  }

  get SkillsArray() {
    return this.formcontrols['skills'] as FormArray
  }

  currentValueHandler() {
    this.formcontrols['address'].get('currentAddress')?.valueChanges.subscribe({
      next: data => {
        if (this.formcontrols['address'].get('currentAddress')?.valid) {
          this.formcontrols['isAddSame'].enable();
        } else {
          this.formcontrols['isAddSame'].reset();
          this.formcontrols['isAddSame'].disable();
        }
      }
    })
  }

  isAddSamehandler(){
    this.formcontrols['isAddSame'].valueChanges.subscribe(val => {
      if (val) {
        let currentAddressvalue = this.formcontrols['address'].get('currentAddress')?.value;
        this.formcontrols['address'].get('permanentAddress')?.patchValue(currentAddressvalue);
        this.formcontrols['address'].get('permanentAddress')?.disable();

      } else {
        this.formcontrols['address'].get('permanentAddress')?.reset();
        this.formcontrols['address'].get('permanentAddress')?.enable();
      }

    })
  }


  onEdit(){
    this.UserId=this._routes.snapshot.paramMap.get('userId')!;
    if(this.UserId){
      this.IsInEditMode=true;
      this._userService.fetchUserByid(this.UserId).subscribe({
        next:data=>{
          this.EditUser=data;
          this.registerForm.patchValue(this.EditUser);
          this.SkillsArray.clear();
          this.EditUser.skills.forEach(skill=>{
            let controls=new FormControl(skill,[Validators.required]);
            this.SkillsArray.push(controls);
          })
        }
      })
    }
  }

  Onupdate(){
    let updated_obj:IUser={
      ...this.registerForm.getRawValue(),
      userId:this.UserId
    }
    this._userService.onupdate(updated_obj).subscribe({
      next:data=>{
        this.IsInEditMode=false;
        this._matsnackbar.Opensnckabr(data.msg);
        this._router.navigate(['users']);
      }
    })
  }

   Deactive(){
    if(this.registerForm.dirty && this.IsInEditMode){
      let getconfirmvlaue=confirm(`Are You sure?you want to descards the changes`);
      return getconfirmvlaue;
    }
    return true;
  }
}

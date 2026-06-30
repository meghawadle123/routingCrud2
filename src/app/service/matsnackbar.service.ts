import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class MatsnackbarService {

  constructor(private _matsnackbar:MatSnackBar) { }

  Opensnckabr(msg:string){
    this._matsnackbar.open(msg,'close',{
        horizontalPosition:'left',
        verticalPosition:'top',
        duration:2500
    })
  }
}

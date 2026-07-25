import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { SpinnerService } from './service/spinner.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit{
  isLoading:boolean=false;
  title = 'routingCrud2';
constructor(private _spinnerService:SpinnerService,
  private _cdr:ChangeDetectorRef
){}
  ngOnInit(): void {
    this._spinnerService.spinnerLoading$.subscribe(flag=>{
      this.isLoading=flag;
      this._cdr.detectChanges();
    })
  }

}

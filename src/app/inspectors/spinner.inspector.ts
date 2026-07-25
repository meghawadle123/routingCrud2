import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from "@angular/common/http";
import { finalize, Observable } from "rxjs";
import { SpinnerService } from "../service/spinner.service";
import { inject } from "@angular/core";


export class spinnerInspector implements HttpInterceptor{
    private _spinnerService=inject(SpinnerService)
    intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        this._spinnerService.spinnerLoading$.next(true);
        return next.handle(req).pipe(
            finalize(()=>{
                this._spinnerService.spinnerLoading$.next(false);
            })
        )
    }
    
}
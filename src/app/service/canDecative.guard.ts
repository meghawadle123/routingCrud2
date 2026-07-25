import { Injectable } from "@angular/core";
import { ActivatedRouteSnapshot, CanDeactivate, RouterStateSnapshot, UrlTree } from "@angular/router";
import { IDeactive } from "../models/Decative";
import { Observable } from "rxjs";

@Injectable({
    providedIn:'root'
})
export class CanDecativeGaurd implements CanDeactivate<IDeactive>{
    canDeactivate(component: IDeactive, currentRoute: ActivatedRouteSnapshot, currentState: RouterStateSnapshot, nextState?: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    return component.Deactive();
    }

}
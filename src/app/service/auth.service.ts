import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment";
import { IloginRes, ISignRes } from "../models/auth";
import { Observable, of } from "rxjs";

@Injectable({
    providedIn: 'root'
})
export class AuthService {

    constructor(private _http: HttpClient) {

    }
    BASE_URL = environment.AUTH_BASE_URL;

    login(userDetails: IloginRes): Observable<any> {
        return this._http.post(`${this.BASE_URL}/api/auth/login`, userDetails);
    }

    signUp(userDetails: ISignRes): Observable<any> {
        return this._http.post(`${this.BASE_URL}/api/auth/register`, userDetails);
    }

    logOut():Observable<any>{
        localStorage.removeItem('token');
        localStorage.removeItem('userRole');
        return of({
            msg:'LogOut Successfully!!!'
        })
    }
    
    savetoken(token: string) {
        localStorage.setItem('token', token);
    }

    saveuserRole(userRole: string) {
        localStorage.setItem('userRole', userRole);
    }

    getToken(): null | string {
        return localStorage.getItem('token');
    }

    getUserRole(): null | string {
        return localStorage.getItem('userRole');
    }
}
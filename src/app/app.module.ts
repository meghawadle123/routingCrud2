import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ProductDashboardComponent } from './component/product/product-dashboard/product-dashboard.component';
import { SingleProductComponent } from './component/product/single-product/single-product.component';
import { ProductFormComponent } from './component/product/product-form/product-form.component';
import { HomeDashboardComponent } from './component/home/home-dashboard/home-dashboard.component';
import { UserDashboardComponent } from './component/user/user-dashboard/user-dashboard.component';
import { SingleUserComponent } from './component/user/single-user/single-user.component';
import { UserFormComponent } from './component/user/user-form/user-form.component';
import { NavbarComponent } from './component/navbar/navbar/navbar.component';
import { RoutingModule } from './app-routing.module';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import {MatDialogModule} from '@angular/material/dialog';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import {MatChipsModule} from '@angular/material/chips';


import { GetconfirmComponent } from './component/getconfirm/getconfirm.component';
import {  ReactiveFormsModule } from '@angular/forms';
import {  HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import {  MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AuthComponent } from './component/auth/auth/auth.component';
import { spinnerInspector } from './inspectors/spinner.inspector';

@NgModule({
  declarations: [
    AppComponent,
    ProductDashboardComponent,
    SingleProductComponent,
    ProductFormComponent,
    HomeDashboardComponent,
    UserDashboardComponent,
    SingleUserComponent,
    UserFormComponent,
    NavbarComponent,
    GetconfirmComponent,
    AuthComponent,
    
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    RoutingModule,
    MatButtonModule,
    MatCardModule,
    MatDialogModule,
    MatSnackBarModule,
    MatChipsModule,
    ReactiveFormsModule,
    HttpClientModule,
    MatProgressSpinnerModule
  ],
  providers: [{
    provide:HTTP_INTERCEPTORS,
    useClass:spinnerInspector,
    multi:true
  }],
  bootstrap: [AppComponent]
})
export class AppModule { }

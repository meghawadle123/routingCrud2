import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { HomeDashboardComponent } from "./component/home/home-dashboard/home-dashboard.component";
import { UserDashboardComponent } from "./component/user/user-dashboard/user-dashboard.component";
import { ProductDashboardComponent } from "./component/product/product-dashboard/product-dashboard.component";
import { ProductFormComponent } from "./component/product/product-form/product-form.component";
import { SingleProductComponent } from "./component/product/single-product/single-product.component";
import { UserFormComponent } from "./component/user/user-form/user-form.component";
import { SingleUserComponent } from "./component/user/single-user/single-user.component";
import { AuthComponent } from "./component/auth/auth/auth.component";
import { AuthGaurd } from "./service/auth.guard";
import { CanDecativeGaurd } from "./service/canDecative.guard";
import { UserRoleGaurd } from "./service/userRole.gaurd";


const routes: Routes = [
    {
        path: '',
        component: AuthComponent
    },
    {
        path: 'home',
        component: HomeDashboardComponent,
        canActivate: [AuthGaurd,UserRoleGaurd],
        data:{
            userRole:['buyer','admin','superAdmin']
        }
    },
    {
        path: 'products',
        component: ProductDashboardComponent,
        canActivate: [AuthGaurd,UserRoleGaurd],
        data:{
            userRole:['buyer','admin','superAdmin']
        },
        children: [
            {
                path: 'addProduct',
                component: ProductFormComponent
            },
            {
                path: ':pid',
                component: SingleProductComponent
            },
            {
                path: ':pid/edit',
                component: ProductFormComponent,
                canDeactivate: [CanDecativeGaurd]
            }
        ]
    },

    {
        path: 'users',
        component: UserDashboardComponent,
        canActivate: [AuthGaurd,UserRoleGaurd],
        data:{
            userRole:['buyer','admin','superAdmin']
        },
        children: [
            {
                path: 'addUser',
                component: UserFormComponent
            },
            {
                path: ':userId',
                component: SingleUserComponent
            },
            {
                path: ':userId/edit',
                component: UserFormComponent,
                canDeactivate: [CanDecativeGaurd]
            }
        ]
    },


]
@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule]
})
export class RoutingModule {

}
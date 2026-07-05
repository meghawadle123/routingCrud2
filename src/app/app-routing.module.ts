import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { HomeDashboardComponent } from "./component/home/home-dashboard/home-dashboard.component";
import { UserDashboardComponent } from "./component/user/user-dashboard/user-dashboard.component";
import { ProductDashboardComponent } from "./component/product/product-dashboard/product-dashboard.component";
import { ProductFormComponent } from "./component/product/product-form/product-form.component";
import { SingleProductComponent } from "./component/product/single-product/single-product.component";
import { UserFormComponent } from "./component/user/user-form/user-form.component";
import { SingleUserComponent } from "./component/user/single-user/single-user.component";


const routes: Routes = [

    {
        path: 'home',
        component: HomeDashboardComponent
    },
    {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
    },
    {
        path: 'products',
        component: ProductDashboardComponent,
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
                component: ProductFormComponent
            }
        ]
    },

    {
        path: 'users',
        component: UserDashboardComponent,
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
                component: UserFormComponent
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
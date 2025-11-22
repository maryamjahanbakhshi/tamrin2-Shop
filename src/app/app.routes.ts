import { Routes } from '@angular/router';
import { PublicTemplate } from './+pages/public/public-template/public-template';
import { PrivateTemplate } from './+pages/private/private-template/private-template';
import { HomePage } from './+pages/public/home-page/home-page';
import { AboutPage } from './+pages/public/about-page/about-page';
import { ProductsPage } from './+pages/public/products-page/products-page';
import * as privatePage  from './+pages/private/products-page/products-page';
import { ContactPage } from './+pages/public/contact-page/contact-page';
import { LoginPage } from './+pages/public/login-page/login-page';
import { DasboardPage } from './+pages/private/dasboard-page/dasboard-page';
import { OrderPage } from './+pages/private/order-page/order-page';
import { UserPage } from './+pages/private/user-page/user-page';

export const routes: Routes = [
    {path:'public', component:PublicTemplate,children:[
        {path:'home',component:HomePage},
        {path:'about',component:AboutPage},
        {path:'products',component:ProductsPage},
        {path:'contact',component:ContactPage},
        {path:'login',component:LoginPage},
        {path:'', redirectTo:'home',pathMatch:'prefix'},
        {path:'**',redirectTo:'home'}
    ]},
    {path:'private', component:PrivateTemplate,children:[
        {path:'dashboard',component:DasboardPage},
        {path:'order',component:OrderPage},
        {path:'user',component:UserPage},
        {path:'products',component:privatePage.ProductsPage},
        {path:'',component:DasboardPage,pathMatch:'prefix'},
        {path:'**', component:DasboardPage}

    ]},
    {path:'', redirectTo:'public',pathMatch:'full'},
    {path:'**',redirectTo:'public'}
];

import { Routes } from '@angular/router';
import { Product } from './Ui/product/product';
import { Home } from './Ui/home/home';
import { About } from './Ui/about/about';
import { Cyber } from './Ui/cyber/cyber';
import { Cloud } from './Ui/cloud/cloud';
import { Data } from './Ui/data/data';


export const routes: Routes = [
    { path: '', component: Home },
    { path: 'home', component: Home },
    { path: 'product', component: Product },
    { path: 'about', component: About },
    { path: 'cyber', component: Cyber },
    { path: 'cloud', component: Cloud },
    { path: 'data', component: Data },
 
];

// src/app/app.module.ts
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';

import { AppComponent } from './app.component';
import { NavBarComponent } from './components/nav-bar/nav-bar.component';
import { FooterComponent } from './components/footer/footer.component'; // <-- chemin correct

// NOTE: on met les components "suspects" dans imports au lieu de declarations
import { ProductsComponent } from './components/products/products.component';
import { ProductAddComponent } from './components/product-add/product-add.component';
import { ProductEditComponent } from './components/product-edit/product-edit.component';
import { ProductDetailsComponent } from './components/product-details/product-details.component';
import { CartComponent } from './components/cart/cart.component';
import { CheckoutComponent } from './components/checkout/checkout.component';

const routes: Routes = [
  { path: '', component: ProductsComponent },
  { path: 'products', component: ProductsComponent },
  { path: 'add-product', component: ProductAddComponent },
  { path: 'edit-product/:id', component: ProductEditComponent },
];

@NgModule({
  declarations: [
    AppComponent,
    NavBarComponent,
    ProductDetailsComponent,
    CartComponent,
    CheckoutComponent,
    FooterComponent, // <-- ici

    // note : on retire Products/ProductAdd/ProductEdit de declarations
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule.forRoot(routes),

    // si Angular considère ces composants comme standalone, il faut les importer ici
    ProductsComponent,
    ProductAddComponent,
    ProductEditComponent
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }

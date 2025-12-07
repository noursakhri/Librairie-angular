import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductsService } from '../../services/products.service';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-product-edit',
  templateUrl: './product-edit.component.html',
  styleUrls: ['./product-edit.component.css'],
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule],
  standalone: true
})
export class ProductEditComponent implements OnInit {

productId!: number;
productFormGroup?: FormGroup;
submitted: boolean = false;

constructor(
private activatedRoute: ActivatedRoute,
private productsService: ProductsService,
private fb: FormBuilder
) { }

ngOnInit(): void {
this.productId = +this.activatedRoute.snapshot.params['id'];
this.productsService.getProduct(this.productId).subscribe(product => {
this.productFormGroup = this.fb.group({
id: [product.id, Validators.required],
name: [product.name, Validators.required],
price: [product.price, Validators.required],
quantity: [product.quantity, Validators.required],
selected: [product.selected, Validators.required],
available: [product.available, Validators.required]
});
});
}

onUpdateProduct(): void {
this.submitted = true;
if (!this.productFormGroup || this.productFormGroup.invalid) {
return;
}

this.productsService.updateProduct(this.productFormGroup.value).subscribe(
data => {
alert("Success: Product updated");
},
error => {
alert("Error updating product: " + error.message);
}
);
}
}
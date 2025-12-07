import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { ProductsService } from '../../services/products.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-product-add',
  templateUrl: './product-add.component.html',
  styleUrls: ['./product-add.component.css'],
  // <-- necessary because this component is used as a standalone-like import in AppModule
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule],
  standalone: true
})
export class ProductAddComponent implements OnInit {

  productFormGroup?: FormGroup;
  submitted: boolean = false;

  constructor(
    private fb: FormBuilder,
    private productsService: ProductsService
  ) { }

  ngOnInit(): void {
    this.productFormGroup = this.fb.group({
      name: ['', Validators.required],
      price: [0, Validators.required],
      quantity: [0, Validators.required],
      selected: [true, Validators.required],
      available: [true, Validators.required]
    });
  }

  onSaveProduct(): void {
    this.submitted = true;
    if (!this.productFormGroup || this.productFormGroup.invalid) {
      return;
    }
    this.productsService.save(this.productFormGroup.value).subscribe({
      next: (data) => {
        alert("Success saving product");
      },
      error: (err) => {
        alert("Error saving product: " + (err?.message || err));
      }
    });
  }
}

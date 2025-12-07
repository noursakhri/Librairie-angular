import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../model/product.model';

@Injectable({ providedIn: 'root' })
export class ProductsService {
  private baseUrl = 'http://localhost:3001/products';

  constructor(private http: HttpClient) {}

  getAllProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.baseUrl);
  }

  getProduct(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.baseUrl}/${id}`);
  }

  save(product: Product): Observable<Product> {
    return this.http.post<Product>(this.baseUrl, product);
  }

  updateProduct(product: Product): Observable<Product> {
    return this.http.put<Product>(`${this.baseUrl}/${product.id}`, product);
  }

  deleteProduct(product: Product): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${product.id}`);
  }

  searchProducts(keyword: string): Observable<Product[]> {
    let params = new HttpParams().set('q', keyword);
    return this.http.get<Product[]>(this.baseUrl, { params });
  }

  getSelectedProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.baseUrl}?selected=true`);
  }

  getAvailableProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.baseUrl}?available=true`);
  }
}

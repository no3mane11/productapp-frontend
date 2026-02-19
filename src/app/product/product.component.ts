import { Component, OnInit } from '@angular/core';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css']
})
export class ProductComponent implements OnInit {

  products: Product[] = [];

  newProduct: Product = {
    name: '',
    price: 0
  };

  editingId: number | null = null;

  constructor(private service: ProductService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts() {
    this.service.getAll().subscribe(data => {
      this.products = data;
    });
  }

  save() {
    if (this.editingId) {
      this.service.update(this.editingId, this.newProduct).subscribe(() => {
        this.reset();
        this.loadProducts();
      });
    } else {
      this.service.create(this.newProduct).subscribe(() => {
        this.reset();
        this.loadProducts();
      });
    }
  }

  edit(p: Product) {
    this.newProduct = { ...p };
    this.editingId = p.id!;
  }

  delete(id: number) {
    this.service.delete(id).subscribe(() => {
      this.loadProducts();
    });
  }

  reset() {
    this.newProduct = { name: '', price: 0 };
    this.editingId = null;
  }
}

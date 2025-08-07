import { Component, OnInit } from '@angular/core';
import { UserService, User } from '../../services/user.service';
import { ProductService, Product } from '../../services/product.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css']
})
export class AdminDashboardComponent implements OnInit {
  users: User[] = [];
  products: Product[] = [];
  errorMsg = '';

  constructor(
    private userService: UserService,
    private productService: ProductService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadUsers();
    this.loadProducts();
  }

  loadUsers() {
    this.userService.getUsers().subscribe({
      next: (data) => this.users = data,
      error: (err) => this.errorMsg = err.error?.message || 'Failed to load users'
    });
  }

  loadProducts() {
    this.productService.getProducts().subscribe({
      next: (data) => this.products = data,
      error: (err) => this.errorMsg = err.error?.message || 'Failed to load products'
    });
  }

  deleteUser(userId: string) {
    if (confirm('Are you sure to delete this user?')) {
      this.userService.deleteUser(userId).subscribe({
        next: () => this.loadUsers(),
        error: (err) => alert(err.error?.message || 'Delete failed')
      });
    }
  }

  deleteProduct(productId: string) {
    if (confirm('Are you sure to delete this product?')) {
      this.productService.deleteProduct(productId).subscribe({
        next: () => this.loadProducts(),
        error: (err) => alert(err.error?.message || 'Delete failed')
      });
    }
  }

  editProduct(productId: string) {
    this.router.navigate(['/admin/edit-product', productId]);
  }

  addProduct() {
    this.router.navigate(['/admin/add-product']);
  }
}

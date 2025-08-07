import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product } from './product.service';

export interface CartItem {
  product: Product;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItemsSubject = new BehaviorSubject<CartItem[]>(this.loadCart());
  cartItems$ = this.cartItemsSubject.asObservable();

  constructor() {}

  private loadCart(): CartItem[] {
    const data = localStorage.getItem('cart');
    return data ? JSON.parse(data) : [];
  }

  private saveCart(items: CartItem[]): void {
    localStorage.setItem('cart', JSON.stringify(items));
  }

  getCartItems(): CartItem[] {
    return this.cartItemsSubject.value;
  }

  addToCart(product: Product): void {
    const items = this.cartItemsSubject.value;
    const index = items.findIndex(item => item.product._id === product._id);

    if (index > -1) {
      items[index].quantity += 1;
    } else {
      items.push({ product, quantity: 1 });
    }

    this.cartItemsSubject.next(items);
    this.saveCart(items);
  }

  updateQuantity(productId: string, quantity: number): void {
    let items = this.cartItemsSubject.value;
    items = items.map(item => item.product._id === productId ? { ...item, quantity } : item);
    this.cartItemsSubject.next(items);
    this.saveCart(items);
  }

  removeFromCart(productId: string): void {
    let items = this.cartItemsSubject.value;
    items = items.filter(item => item.product._id !== productId);
    this.cartItemsSubject.next(items);
    this.saveCart(items);
  }

  clearCart(): void {
    this.cartItemsSubject.next([]);
    localStorage.removeItem('cart');
  }
}

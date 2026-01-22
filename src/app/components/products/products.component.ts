import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../auth/auth.service';
import { ProductsService } from '../../services/products.service';
import { OrdersService } from '../../services/orders.service';
import { CartItem, OrderResponse, Product } from '../../models/product.model';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss'],
})
export class ProductsComponent implements OnInit {
  private readonly productsService = inject(ProductsService);
  private readonly ordersService = inject(OrdersService);

  products: Product[] = [];
  cart: CartItem[] = [];
  resumen: OrderResponse | null = null;
  loading = false;
  error: string | null = null;

  constructor(public auth: AuthService) {}

  ngOnInit(): void {
    this.loading = true;
    this.productsService.list().subscribe({
      next: (data) => {
        this.products = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'No se pudieron cargar los productos.';
        this.loading = false;
      },
    });
  }

  add(product: Product): void {
    const existing = this.cart.find((c) => c.id === product.id);
    if (existing) {
      existing.cantidad += 1;
    } else {
      this.cart.push({ ...product, cantidad: 1 });
    }
  }

  total(): number {
    return this.cart.reduce((sum, item) => sum + item.precio * item.cantidad, 0);
  }

  finalizarLocal(): void {
    if (!this.cart.length) {
      return;
    }

    this.loading = true;
    this.error = null;
    const items = this.cart.map((item) => ({
      productId: item.id,
      cantidad: item.cantidad,
    }));

    this.ordersService.checkout(items).subscribe({
      next: (res) => {
        this.resumen = res;
        this.loading = false;
      },
      error: () => {
        this.error = 'No se pudo finalizar la compra.';
        this.loading = false;
      },
    });
  }

  clear(): void {
    this.cart = [];
    this.resumen = null;
  }
}

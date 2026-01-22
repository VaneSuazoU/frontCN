import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { OrderItemRequest, OrderResponse } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class OrdersService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.api.baseUrl}/api/orders`;

  checkout(items: OrderItemRequest[]) {
    return this.http.post<OrderResponse>(this.baseUrl, { items });
  }
}

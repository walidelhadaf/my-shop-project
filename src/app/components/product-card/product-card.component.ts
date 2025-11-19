import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatChipsModule, MatIconModule],
  template: `
    <mat-card class="product-card">
      <mat-card-header>
        <mat-card-title>{{ name }}</mat-card-title>
      </mat-card-header>
      <mat-card-content>
        <div class="product-info">
          <div class="price">€{{ price }}</div>
          <div class="date">{{ created_at | date: 'short' }}</div>
          @if (avgRating !== null && avgRating !== undefined) {
            <div class="rating">
              <mat-icon>star</mat-icon>
              <span>{{ avgRating.toFixed(1) }}</span>
            </div>
          }
        </div>
      </mat-card-content>
    </mat-card>
  `,
  styles: [
    `
      .product-card {
        margin: 0.5rem;
        max-width: 300px;
      }

      .product-info {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
      }

      .price {
        font-size: 1.5rem;
        font-weight: bold;
        color: #1976d2;
      }

      .date {
        color: #666;
        font-size: 0.875rem;
      }

      .rating {
        display: flex;
        align-items: center;
        gap: 0.25rem;
        color: #ffc107;
      }

      .rating mat-icon {
        font-size: 1.2rem;
        width: 1.2rem;
        height: 1.2rem;
      }
    `,
  ],
})
export class ProductCardComponent {
  @Input() name = '';
  @Input() price = 0;
  @Input() created_at = '';
  @Input() avgRating: number | null = null;
}


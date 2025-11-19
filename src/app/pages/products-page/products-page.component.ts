import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatTableModule } from '@angular/material/table';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatChipsModule } from '@angular/material/chips';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { loadProducts } from '../../state/products/products.actions';
import {
  selectProducts,
  selectProductsCount,
  selectProductsLoading,
  selectProductsError,
} from '../../state/products/products.selectors';
import { Product } from '../../../mocks/data';

@Component({
  selector: 'app-products-page',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatTableModule,
    MatProgressSpinnerModule,
    MatChipsModule,
  ],
  template: `
    <div class="products-container">
      <mat-card>
        <mat-card-header>
          <mat-card-title>Products</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <form (ngSubmit)="onSubmit()" #filterForm="ngForm" class="filters-form">
            <div class="filters-grid">
              <mat-form-field appearance="outline">
                <mat-label>Page</mat-label>
                <input matInput type="number" [(ngModel)]="page" name="page" min="1" required />
              </mat-form-field>

              <mat-form-field appearance="outline">
                <mat-label>Page Size</mat-label>
                <input matInput type="number" [(ngModel)]="pageSize" name="pageSize" min="1" required />
              </mat-form-field>

              <mat-form-field appearance="outline">
                <mat-label>Min Rating</mat-label>
                <input matInput type="number" [(ngModel)]="minRating" name="minRating" min="0" step="0.1" />
              </mat-form-field>

              <mat-form-field appearance="outline">
                <mat-label>Ordering</mat-label>
                <mat-select [(ngModel)]="ordering" name="ordering">
                  <mat-option value="-created_at">Newest First</mat-option>
                  <mat-option value="created_at">Oldest First</mat-option>
                  <mat-option value="price">Price: Low to High</mat-option>
                  <mat-option value="-price">Price: High to Low</mat-option>
                  <mat-option value="name">Name: A-Z</mat-option>
                  <mat-option value="-name">Name: Z-A</mat-option>
                </mat-select>
              </mat-form-field>
            </div>

            <button mat-raised-button color="primary" type="submit" [disabled]="loading$ | async">
              @if (loading$ | async) {
                <mat-spinner diameter="20" class="inline-spinner"></mat-spinner>
              } @else {
                Load Products
              }
            </button>
          </form>

          @if (error$ | async; as error) {
            <div class="error-message">{{ error }}</div>
          }

          @if (count$ | async; as count) {
            <div class="count-info">
              <mat-chip>Total: {{ count }} products</mat-chip>
            </div>
          }

          @if (loading$ | async) {
            <div class="loading-container">
              <mat-spinner></mat-spinner>
            </div>
          } @else if (products$ | async; as products) {
            @if (products.length === 0) {
              <p class="no-products">No products found.</p>
            } @else {
              <table mat-table [dataSource]="products" class="products-table">
                <ng-container matColumnDef="id">
                  <th mat-header-cell *matHeaderCellDef>ID</th>
                  <td mat-cell *matCellDef="let product">{{ product.id }}</td>
                </ng-container>

                <ng-container matColumnDef="name">
                  <th mat-header-cell *matHeaderCellDef>Name</th>
                  <td mat-cell *matCellDef="let product">{{ product.name }}</td>
                </ng-container>

                <ng-container matColumnDef="price">
                  <th mat-header-cell *matHeaderCellDef>Price</th>
                  <td mat-cell *matCellDef="let product">€{{ product.price }}</td>
                </ng-container>

                <ng-container matColumnDef="created_at">
                  <th mat-header-cell *matHeaderCellDef>Created</th>
                  <td mat-cell *matCellDef="let product">{{ product.created_at | date: 'short' }}</td>
                </ng-container>

                <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
                <tr mat-row *matRowDef="let row; columns: displayedColumns"></tr>
              </table>
            }
          }
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [
    `
      .products-container {
        padding: 2rem;
        max-width: 1200px;
        margin: 0 auto;
      }

      .filters-form {
        margin-bottom: 2rem;
      }

      .filters-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 1rem;
        margin-bottom: 1rem;
      }

      .error-message {
        color: #f44336;
        margin: 1rem 0;
        font-size: 0.875rem;
      }

      .count-info {
        margin: 1rem 0;
      }

      .loading-container {
        display: flex;
        justify-content: center;
        padding: 2rem;
      }

      .no-products {
        text-align: center;
        padding: 2rem;
        color: #666;
      }

      .products-table {
        width: 100%;
        margin-top: 1rem;
      }

      .inline-spinner {
        display: inline-block;
        margin-right: 0.5rem;
      }
    `,
  ],
})
export class ProductsPageComponent implements OnInit {
  page = 1;
  pageSize = 10;
  minRating = 0;
  ordering = '-created_at';

  displayedColumns: string[] = ['id', 'name', 'price', 'created_at'];

  products$: Observable<Product[]>;
  count$: Observable<number>;
  loading$: Observable<boolean>;
  error$: Observable<string | null>;

  constructor(private store: Store) {
    this.products$ = this.store.select(selectProducts);
    this.count$ = this.store.select(selectProductsCount);
    this.loading$ = this.store.select(selectProductsLoading);
    this.error$ = this.store.select(selectProductsError);
  }

  ngOnInit(): void {
    this.loadProducts();
  }

  onSubmit(): void {
    this.loadProducts();
  }

  private loadProducts(): void {
    this.store.dispatch(
      loadProducts({
        page: this.page,
        pageSize: this.pageSize,
        minRating: this.minRating || undefined,
        ordering: this.ordering || undefined,
      })
    );
  }
}


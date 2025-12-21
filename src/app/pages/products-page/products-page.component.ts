import { Component, OnInit, OnDestroy, DestroyRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Store } from '@ngrx/store';
import { Observable, Subject } from 'rxjs';
import { map, debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { loadProducts } from '../../state/products/products.actions';
import {
  selectProducts,
  selectProductsCount,
  selectProductsLoading,
  selectProductsError,
} from '../../state/products/products.selectors';
import { addItem } from '../../state/cart/cart.actions';
import { Product } from '../../../mocks/data';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { products } from '../../../mocks/data';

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
    MatProgressSpinnerModule,
    MatChipsModule,
    MatIconModule,
    MatSnackBarModule,
    ProductCardComponent,
  ],
  template: `
    <div class="products-container">
      <div class="page-header">
        <h1>Notre Catalogue</h1>
        @if (count$ | async; as count) {
          <p class="product-count">{{ count }} produit{{ count > 1 ? 's' : '' }} disponible{{ count > 1 ? 's' : '' }}</p>
        }
      </div>

      <mat-card class="filters-card">
        <mat-card-content>
          <form (ngSubmit)="onSubmit()" #filterForm="ngForm" class="filters-form">
            <div class="filters-grid">
              <mat-form-field appearance="outline">
                <mat-label>Page</mat-label>
                <input matInput type="number" [(ngModel)]="page" name="page" min="1" required />
              </mat-form-field>

              <mat-form-field appearance="outline">
                <mat-label>Produits par page</mat-label>
                <input matInput type="number" [(ngModel)]="pageSize" name="pageSize" min="1" required />
              </mat-form-field>

              <mat-form-field appearance="outline">
                <mat-label>Note minimum</mat-label>
                <input matInput type="number" [(ngModel)]="minRating" name="minRating" min="0" step="0.1" (ngModelChange)="onFilterChange()" />
              </mat-form-field>

              <mat-form-field appearance="outline">
                <mat-label>Trier par</mat-label>
                <mat-select [(ngModel)]="ordering" name="ordering" (ngModelChange)="onFilterChange()">
                  <mat-option value="-created_at">Plus récents</mat-option>
                  <mat-option value="created_at">Plus anciens</mat-option>
                  <mat-option value="price">Prix : croissant</mat-option>
                  <mat-option value="-price">Prix : décroissant</mat-option>
                  <mat-option value="name">Nom : A-Z</mat-option>
                  <mat-option value="-name">Nom : Z-A</mat-option>
                </mat-select>
              </mat-form-field>
            </div>

            <button mat-raised-button color="primary" type="submit" [disabled]="loading$ | async" class="apply-filters-btn">
              @if (loading$ | async) {
                <mat-spinner diameter="20" class="inline-spinner"></mat-spinner>
              } @else {
                <ng-container>
                  <mat-icon>search</mat-icon>
                  Appliquer les filtres
                </ng-container>
              }
            </button>
          </form>

          @if (error$ | async; as error) {
            <div class="error-container">
              <mat-icon class="error-icon">error_outline</mat-icon>
              <div class="error-content">
                <p class="error-title">Erreur de chargement</p>
                <p class="error-message">{{ error }}</p>
                <button mat-raised-button color="primary" (click)="retryLoad()" class="retry-button">
                  <mat-icon>refresh</mat-icon>
                  Réessayer
                </button>
              </div>
            </div>
          }
        </mat-card-content>
      </mat-card>

      @if (loading$ | async) {
        <div class="products-grid">
          @for (item of [1,2,3,4,5,6]; track item) {
            <mat-card class="product-skeleton">
              <div class="skeleton-image"></div>
              <div class="skeleton-content">
                <div class="skeleton-line skeleton-title"></div>
                <div class="skeleton-line skeleton-price"></div>
              </div>
            </mat-card>
          }
        </div>
      } @else if (error$ | async) {
        <!-- Error already displayed above -->
      } @else if (productsWithRating$ | async; as products) {
        @if (products.length === 0) {
          <div class="no-products">
            <mat-icon class="no-products-icon">filter_alt</mat-icon>
            <h2>Aucun produit ne correspond à vos filtres</h2>
            <p>Essayez de modifier vos critères de recherche pour trouver plus de résultats.</p>
            <button mat-raised-button color="primary" (click)="resetFilters()">
              <mat-icon>refresh</mat-icon>
              Réinitialiser les filtres
            </button>
          </div>
        } @else {
          <div class="products-grid">
            @for (product of products; track product.id) {
              <app-product-card
                [productId]="product.id"
                [name]="product.name"
                [price]="product.price"
                [image]="product.image || ''"
                [avgRating]="product.avgRating"
                [onAddToCartClick]="addToCart"
              />
            }
          </div>
        }
      }
    </div>
  `,
  styles: [
    `
      .products-container {
        padding: 2rem;
        max-width: 1400px;
        margin: 0 auto;
      }

      .page-header {
        margin-bottom: 2rem;
      }

      .page-header h1 {
        margin: 0 0 0.5rem 0;
        font-size: 2rem;
        font-weight: 600;
        color: #1a1038;
      }

      .product-count {
        margin: 0;
        color: #666;
        font-size: 0.95rem;
      }

      .filters-card {
        margin-bottom: 2rem;
        background: white;
        border-radius: 12px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
      }

      .filters-form {
        margin-bottom: 0;
      }

      .filters-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 1rem;
        margin-bottom: 1rem;
      }

      .error-container {
        display: flex;
        align-items: center;
        gap: 1rem;
        padding: 1.5rem;
        background: #ffebee;
        border-radius: 8px;
        border-left: 4px solid #f44336;
        margin: 1rem 0;
      }

      .error-icon {
        color: #f44336;
        font-size: 2rem;
        width: 2rem;
        height: 2rem;
      }

      .error-content {
        flex: 1;
      }

      .error-title {
        font-weight: 600;
        color: #c62828;
        margin: 0 0 0.5rem 0;
      }

      .error-message {
        color: #d32f2f;
        margin: 0 0 1rem 0;
        font-size: 0.875rem;
      }

      .retry-button {
        margin-top: 0.5rem;
      }

      .apply-filters-btn {
        margin-top: 1rem;
        padding: 0.75rem 1.5rem;
      }

      .apply-filters-btn mat-icon {
        margin-right: 0.5rem;
      }

      .loading-container {
        display: flex;
        justify-content: center;
        padding: 2rem;
      }

      .products-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
        gap: 1.5rem;
        margin-top: 2rem;
      }

      .product-skeleton {
        height: 400px;
        border-radius: 12px;
        overflow: hidden;
        animation: pulse 1.5s ease-in-out infinite;
      }

      .skeleton-image {
        width: 100%;
        height: 280px;
        background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
        background-size: 200% 100%;
        animation: loading 1.5s ease-in-out infinite;
      }

      .skeleton-content {
        padding: 1rem;
      }

      .skeleton-line {
        height: 16px;
        background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
        background-size: 200% 100%;
        animation: loading 1.5s ease-in-out infinite;
        border-radius: 4px;
        margin-bottom: 0.5rem;
      }

      .skeleton-title {
        width: 80%;
        height: 20px;
        margin-bottom: 1rem;
      }

      .skeleton-price {
        width: 40%;
        height: 24px;
      }

      @keyframes loading {
        0% {
          background-position: 200% 0;
        }
        100% {
          background-position: -200% 0;
        }
      }

      @keyframes pulse {
        0%, 100% {
          opacity: 1;
        }
        50% {
          opacity: 0.8;
        }
      }

      .no-products {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        padding: 4rem 2rem;
        background: white;
        border-radius: 12px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
        margin-top: 2rem;
      }

      .no-products-icon {
        font-size: 80px;
        width: 80px;
        height: 80px;
        color: #ccc;
        margin-bottom: 1.5rem;
      }

      .no-products h2 {
        color: #1a1038;
        font-size: 1.5rem;
        margin: 0 0 1rem 0;
        font-weight: 600;
      }

      .no-products p {
        color: #666;
        font-size: 1rem;
        margin: 0 0 2rem 0;
        max-width: 400px;
      }

      @media (max-width: 768px) {
        .products-grid {
          grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
          gap: 1rem;
        }
      }

      .inline-spinner {
        display: inline-block;
        margin-right: 0.5rem;
      }
    `,
  ],
})
export class ProductsPageComponent implements OnInit, OnDestroy {
  page = 1;
  pageSize = 12;
  minRating = 0;
  ordering = '-created_at';

  products$: Observable<Product[]>;
  productsWithRating$: Observable<Array<Product & { avgRating: number | null }>>;
  count$: Observable<number>;
  loading$: Observable<boolean>;
  error$: Observable<string | null>;

  private destroyRef = inject(DestroyRef);
  private filterChange$ = new Subject<void>();
  private isInitialLoad = true;

  constructor(
    private store: Store,
    private snackBar: MatSnackBar,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.products$ = this.store.select(selectProducts);
    this.productsWithRating$ = this.products$.pipe(
      map((products) =>
        products.map((product) => ({
          ...product,
          avgRating: product.ratings && product.ratings.length > 0
            ? product.ratings.reduce((sum, r) => sum + r.value, 0) / product.ratings.length
            : null,
        }))
      )
    );
    this.count$ = this.store.select(selectProductsCount);
    this.loading$ = this.store.select(selectProductsLoading);
    this.error$ = this.store.select(selectProductsError);

    // Debounce sur les changements de filtres (minRating, ordering)
    this.filterChange$
      .pipe(
        debounceTime(500), // 500ms de délai
        distinctUntilChanged(),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(() => {
        if (!this.isInitialLoad) {
          this.updateUrlParams();
        }
      });
  }

  addToCart(productId: number): void {
    const product = products.find((p) => p.id === productId);
    if (product) {
      this.store.dispatch(addItem({ product, quantity: 1 }));
      this.snackBar.open(`${product.name} ajouté au panier`, 'Fermer', { duration: 3000 });
    }
  }

  ngOnInit(): void {
    // Lire les query params de l'URL au chargement initial
    const params = this.route.snapshot.queryParams;
    let hasParams = false;
    
    if (params['page']) {
      this.page = Number(params['page']);
      hasParams = true;
    }
    if (params['pageSize']) {
      this.pageSize = Number(params['pageSize']);
      hasParams = true;
    }
    if (params['minRating'] !== undefined && params['minRating'] !== '') {
      this.minRating = Number(params['minRating']);
      hasParams = true;
    }
    if (params['ordering']) {
      this.ordering = params['ordering'];
      hasParams = true;
    }

    // Si pas de query params, mettre les valeurs par défaut dans l'URL
    if (!hasParams) {
      this.updateUrlParams(false);
    }

    // Charger les produits avec les paramètres
    this.loadProducts();
    this.isInitialLoad = false;
  }

  ngOnDestroy(): void {
    this.filterChange$.complete();
  }

  onFilterChange(): void {
    // Déclencher le debounce pour minRating et ordering
    this.filterChange$.next();
  }

  onSubmit(): void {
    this.updateUrlParams();
  }

  retryLoad(): void {
    this.loadProducts();
  }

  resetFilters(): void {
    this.page = 1;
    this.pageSize = 12;
    this.minRating = 0;
    this.ordering = '-created_at';
    this.updateUrlParams();
  }

  private updateUrlParams(shouldLoad: boolean = true): void {
    // Construire les query params
    const queryParams: any = {
      page: this.page,
      pageSize: this.pageSize,
    };

    if (this.minRating && this.minRating > 0) {
      queryParams.minRating = this.minRating;
    }

    if (this.ordering) {
      queryParams.ordering = this.ordering;
    }

    // Naviguer avec les nouveaux query params
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: queryParams,
      replaceUrl: !shouldLoad, // Remplacer seulement au premier chargement
    });

    if (shouldLoad) {
      this.loadProducts();
    }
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


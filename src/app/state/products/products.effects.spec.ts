import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Observable, of, throwError } from 'rxjs';
import { ProductsEffects } from './products.effects';
import * as ProductsActions from './products.actions';
import { ShopApiService } from '../../services/shop-api.service';
import { NotificationService } from '../../services/notification.service';
import { take } from 'rxjs/operators';

describe('ProductsEffects', () => {
  let actions$: Observable<any>;
  let effects: ProductsEffects;
  let apiService: jasmine.SpyObj<ShopApiService>;
  let notificationService: jasmine.SpyObj<NotificationService>;

  beforeEach(() => {
    const apiServiceSpy = jasmine.createSpyObj('ShopApiService', ['getProducts']);
    const notificationServiceSpy = jasmine.createSpyObj('NotificationService', ['error']);

    TestBed.configureTestingModule({
      providers: [
        ProductsEffects,
        provideMockActions(() => actions$),
        { provide: ShopApiService, useValue: apiServiceSpy },
        { provide: NotificationService, useValue: notificationServiceSpy },
      ],
    });

    effects = TestBed.inject(ProductsEffects);
    apiService = TestBed.inject(ShopApiService) as jasmine.SpyObj<ShopApiService>;
    notificationService = TestBed.inject(NotificationService) as jasmine.SpyObj<NotificationService>;
  });

  describe('loadProducts$', () => {
    it('should return loadProductsSuccess on success', (done) => {
      const query = { page: 1, pageSize: 10 };
      const response = {
        count: 1,
        next: null,
        previous: null,
        results: [],
      };

      actions$ = new Observable((subscriber) => {
        subscriber.next(ProductsActions.loadProducts(query));
      });

      apiService.getProducts.and.returnValue(of(response));

      effects.loadProducts$.pipe(take(1)).subscribe((action) => {
        expect(action).toEqual(ProductsActions.loadProductsSuccess({ data: response }));
        expect(apiService.getProducts).toHaveBeenCalledWith(query);
        done();
      });
    });

    it('should return loadProductsFailure on error', (done) => {
      const query = { page: 1, pageSize: 10 };
      const error = new Error('Failed to load products');

      actions$ = new Observable((subscriber) => {
        subscriber.next(ProductsActions.loadProducts(query));
      });

      apiService.getProducts.and.returnValue(throwError(() => error));

      effects.loadProducts$.pipe(take(1)).subscribe((action) => {
        expect(action.type).toBe('[Products] Load Products Failure');
        if (action.type === '[Products] Load Products Failure') {
          expect(action.error).toBe('Failed to load products');
        }
        expect(notificationService.error).toHaveBeenCalled();
        done();
      });
    });
  });
});


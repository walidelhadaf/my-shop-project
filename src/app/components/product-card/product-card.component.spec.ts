import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductCardComponent } from './product-card.component';
import { Router } from '@angular/router';

describe('ProductCardComponent', () => {
  let component: ProductCardComponent;
  let fixture: ComponentFixture<ProductCardComponent>;
  let routerSpy: jasmine.SpyObj<Router>;

  beforeEach(async () => {
    const routerSpyObj = jasmine.createSpyObj('Router', ['navigate']);

    await TestBed.configureTestingModule({
      imports: [ProductCardComponent],
      providers: [{ provide: Router, useValue: routerSpyObj }],
    }).compileComponents();

    routerSpy = TestBed.inject(Router) as jasmine.SpyObj<Router>;
    fixture = TestBed.createComponent(ProductCardComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render product information', () => {
    component.productId = 1;
    component.name = 'Test Product';
    component.price = 10.5;
    component.image = 'test.jpg';
    component.avgRating = 4.5;

    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Test Product');
    expect(compiled.textContent).toContain('€10.50');
  });

  it('should emit onAddToCartClick when add to cart button is clicked', () => {
    let calledWithProductId = 0;
    component.onAddToCartClick = (productId: number) => {
      calledWithProductId = productId;
    };
    component.productId = 5;

    fixture.detectChanges();

    const button = fixture.nativeElement.querySelector('.add-to-cart-btn') as HTMLButtonElement;
    const event = new MouseEvent('click', { bubbles: true });
    button.dispatchEvent(event);

    expect(calledWithProductId).toBe(5);
  });

  it('should display rating when avgRating is provided', () => {
    component.avgRating = 4.5;
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('4.5');
  });

  it('should not display rating when avgRating is null', () => {
    component.avgRating = null;
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    // Rating badge should not be visible
    const ratingBadge = compiled.querySelector('.rating-badge');
    expect(ratingBadge).toBeNull();
  });
});


import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { selectCartItems } from '../state/cart/cart.selectors';
import { map, take } from 'rxjs';
import { NotificationService } from '../services/notification.service';

export const cartGuard: CanActivateFn = () => {
  const store = inject(Store);
  const router = inject(Router);
  const notificationService = inject(NotificationService);

  return store.select(selectCartItems).pipe(
    take(1),
    map((items) => {
      if (items.length === 0) {
        notificationService.warning('Votre panier est vide. Ajoutez des produits avant de passer commande.');
        router.navigate(['/app/products']);
        return false;
      }
      return true;
    })
  );
};


import { Injectable, inject } from '@angular/core';
import { MatSnackBar, MatSnackBarConfig } from '@angular/material/snack-bar';

export interface NotificationConfig {
  message: string;
  action?: string;
  duration?: number;
  type?: 'success' | 'error' | 'warning' | 'info';
}

@Injectable({
  providedIn: 'root',
})
export class NotificationService {
  private snackBar = inject(MatSnackBar);

  private readonly defaultDuration = 3000;

  show(config: NotificationConfig): void {
    const snackBarConfig: MatSnackBarConfig = {
      duration: config.duration ?? this.defaultDuration,
      horizontalPosition: 'end',
      verticalPosition: 'top',
      panelClass: this.getPanelClass(config.type),
    };

    this.snackBar.open(config.message, config.action || 'Fermer', snackBarConfig);
  }

  success(message: string, action?: string, duration?: number): void {
    this.show({ message, action, duration, type: 'success' });
  }

  error(message: string, action?: string, duration?: number): void {
    this.show({ message, action, duration: duration || 5000, type: 'error' });
  }

  warning(message: string, action?: string, duration?: number): void {
    this.show({ message, action, duration, type: 'warning' });
  }

  info(message: string, action?: string, duration?: number): void {
    this.show({ message, action, duration, type: 'info' });
  }

  private getPanelClass(type?: string): string[] {
    const classes = ['notification-snackbar'];
    if (type) {
      classes.push(`notification-${type}`);
    }
    return classes;
  }
}


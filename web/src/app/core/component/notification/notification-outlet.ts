import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NotificationService } from './notification.service';

@Component({
  selector: 'app-notification-outlet',
  templateUrl: './notification-outlet.html',
  styleUrl: './notification-outlet.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotificationOutlet {
  protected readonly notifications = inject(NotificationService);
}
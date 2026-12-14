import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { GlobalLoader } from '@core/component/global-loader';
import { NotificationOutlet } from '@core/component/notification/notification-outlet';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, GlobalLoader, NotificationOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {}
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LoaderService } from '@core/service';
import { Brand } from '../brand/brand';

@Component({
  selector: 'app-global-loader',
  imports: [Brand],
  templateUrl: './global-loader.html',
  styleUrl: './global-loader.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GlobalLoader {
  protected readonly loader = inject(LoaderService);
}
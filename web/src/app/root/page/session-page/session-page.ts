import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-session-page',
  templateUrl: './session-page.html',
  styleUrl: './session-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SessionPage {}
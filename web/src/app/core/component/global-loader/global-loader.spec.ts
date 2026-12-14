import { TestBed } from '@angular/core/testing';
import { LoaderService } from '@core/service';
import { GlobalLoader } from './global-loader';

describe('GlobalLoader', () => {
  it('renders the overlay only during loading', () => {
    const fixture = TestBed.createComponent(GlobalLoader);
    const loader = TestBed.inject(LoaderService);

    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('[role=status]')).toBeNull();

    loader.start();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('[role=status]')).not.toBeNull();

    loader.stop();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('[role=status]')).toBeNull();
  });
});
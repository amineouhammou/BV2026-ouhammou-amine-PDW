import { LoaderStatus } from '@core/data';
import { LoaderService } from './loader.service';

describe('LoaderService', () => {
  it('tracks status, message and visibility', () => {
    const loader = new LoaderService();

    expect(loader.isLoading()).toBe(false);

    loader.start();
    expect(loader.isLoading()).toBe(true);

    loader.setStatus(LoaderStatus.CheckingSession);
    expect(loader.message()).toContain('session');

    loader.stop();
    expect(loader.status()).toBe(LoaderStatus.Ready);
    expect(loader.isLoading()).toBe(false);
  });
});
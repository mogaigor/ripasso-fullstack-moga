import { TestBed } from '@angular/core/testing';
import { QuintettoService } from './quintetto-service';

describe('QuintettoService', () => {
  let service: QuintettoService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(QuintettoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

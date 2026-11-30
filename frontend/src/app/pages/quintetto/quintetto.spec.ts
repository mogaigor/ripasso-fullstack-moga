import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Quintetto } from './quintetto';

describe('Quintetto', () => {
  let component: Quintetto;
  let fixture: ComponentFixture<Quintetto>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Quintetto],
    }).compileComponents();

    fixture = TestBed.createComponent(Quintetto);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

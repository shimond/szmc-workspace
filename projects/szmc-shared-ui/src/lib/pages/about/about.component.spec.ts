import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { AboutComponent } from './about.component';

describe('AboutComponent', () => {
  let component: AboutComponent;
  let fixture: ComponentFixture<AboutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AboutComponent, RouterTestingModule],
    }).compileComponents();

    fixture = TestBed.createComponent(AboutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display 4 stats cards', () => {
    const cards = fixture.nativeElement.querySelectorAll('lib-stats-card');
    expect(cards.length).toBe(4);
  });

  it('should display correct stats', () => {
    expect(component['stats']).toEqual([
      { label: 'Components', value: '2', icon: '📦' },
      { label: 'Active Users', value: '500+', icon: '👥' },
      { label: 'Uptime', value: '99.9%', icon: '⚡' },
      { label: 'Support', value: '24/7', icon: '🎯' },
    ]);
  });
});

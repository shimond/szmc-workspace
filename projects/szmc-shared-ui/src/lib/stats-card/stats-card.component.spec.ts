import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StatsCardComponent, Stat } from './stats-card.component';

describe('StatsCardComponent', () => {
  let component: StatsCardComponent;
  let fixture: ComponentFixture<StatsCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StatsCardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(StatsCardComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display stat value and label', () => {
    const stat: Stat = {
      label: 'Total Users',
      value: '1,234',
      icon: '👥',
    };

    fixture.componentRef.setInput('stat', stat);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.stat-value')?.textContent).toContain('1,234');
    expect(compiled.querySelector('.stat-label')?.textContent).toContain('Total Users');
  });

  it('should display icon if provided', () => {
    const stat: Stat = {
      label: 'Total Users',
      value: '1,234',
      icon: '👥',
    };

    fixture.componentRef.setInput('stat', stat);
    fixture.detectChanges();

    const icon = fixture.nativeElement.querySelector('.icon');
    expect(icon?.textContent).toContain('👥');
  });

  it('should not display icon if not provided', () => {
    const stat: Stat = {
      label: 'Total Users',
      value: '1,234',
    };

    fixture.componentRef.setInput('stat', stat);
    fixture.detectChanges();

    const icon = fixture.nativeElement.querySelector('.icon');
    expect(icon).toBeNull();
  });
});

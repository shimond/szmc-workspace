import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { PocDemoComponent } from './poc-demo.component';

describe('PocDemoComponent', () => {
  let component: PocDemoComponent;
  let fixture: ComponentFixture<PocDemoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PocDemoComponent, RouterTestingModule],
    }).compileComponents();

    fixture = TestBed.createComponent(PocDemoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display demo items', () => {
    const itemElements = fixture.nativeElement.querySelectorAll('.poc-item');
    expect(itemElements.length).toBe(3);
  });

  it('should update selected item when onItemSelected is called', () => {
    const item = component['demoItems'][0];
    component['onItemSelected'](item);
    expect(component['selectedItem']()).toEqual(item);
  });
});

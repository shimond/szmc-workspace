import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PocComponent, PocItem } from './poc.component';

describe('PocComponent', () => {
  let component: PocComponent;
  let fixture: ComponentFixture<PocComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PocComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PocComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display items', () => {
    const items: PocItem[] = [
      { id: '1', title: 'Item 1', description: 'Description 1' },
      { id: '2', title: 'Item 2', description: 'Description 2' },
    ];

    fixture.componentRef.setInput('items', items);
    fixture.detectChanges();

    const listItems = fixture.nativeElement.querySelectorAll('.poc-item');
    expect(listItems.length).toBe(2);
  });

  it('should emit itemSelected when item is clicked', () => {
    const items: PocItem[] = [
      { id: '1', title: 'Item 1', description: 'Description 1' },
    ];

    fixture.componentRef.setInput('items', items);
    fixture.detectChanges();

    let emittedItem: PocItem | undefined;
    component.itemSelected.subscribe((item) => {
      emittedItem = item;
    });

    const listItem = fixture.nativeElement.querySelector('.poc-item');
    listItem.click();

    expect(emittedItem).toEqual(items[0]);
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SzmcSharedUi } from './szmc-shared-ui';

describe('SzmcSharedUi', () => {
  let component: SzmcSharedUi;
  let fixture: ComponentFixture<SzmcSharedUi>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SzmcSharedUi],
    }).compileComponents();

    fixture = TestBed.createComponent(SzmcSharedUi);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

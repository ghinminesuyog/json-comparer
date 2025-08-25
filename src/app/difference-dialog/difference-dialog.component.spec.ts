import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DifferenceDialogComponent } from './difference-dialog.component';

describe('DifferenceDialogComponent', () => {
  let component: DifferenceDialogComponent;
  let fixture: ComponentFixture<DifferenceDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DifferenceDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DifferenceDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

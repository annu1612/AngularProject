import { ComponentFixture, TestBed } from '@angular/core/testing';

import { apartmentForm } from './apartment-form';

describe('apartmentForm', () => {
  let component: apartmentForm;
  let fixture: ComponentFixture<apartmentForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [apartmentForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(apartmentForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

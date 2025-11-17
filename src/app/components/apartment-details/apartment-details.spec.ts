import { ComponentFixture, TestBed } from '@angular/core/testing';

import { apartmentDetails } from './apartment-details';

describe('apartmentDetails', () => {
  let component: apartmentDetails;
  let fixture: ComponentFixture<apartmentDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [apartmentDetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(apartmentDetails);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

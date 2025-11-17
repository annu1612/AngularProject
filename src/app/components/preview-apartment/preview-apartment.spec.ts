import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PreviewApartment } from './preview-apartment';

describe('PreviewApartment', () => {
  let component: PreviewApartment;
  let fixture: ComponentFixture<PreviewApartment>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PreviewApartment]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PreviewApartment);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { favourites } from './favourites';

describe('favourites', () => {
  let component: favourites;
  let fixture: ComponentFixture<favourites>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [favourites]
    })
    .compileComponents();

    fixture = TestBed.createComponent(favourites);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllMenuAndCategory } from './all-menu-and-category';

describe('AllMenuAndCategory', () => {
  let component: AllMenuAndCategory;
  let fixture: ComponentFixture<AllMenuAndCategory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AllMenuAndCategory]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AllMenuAndCategory);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

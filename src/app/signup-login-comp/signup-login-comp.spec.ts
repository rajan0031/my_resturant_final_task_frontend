import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SignupLoginComp } from './signup-login-comp';

describe('SignupLoginComp', () => {
  let component: SignupLoginComp;
  let fixture: ComponentFixture<SignupLoginComp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SignupLoginComp]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SignupLoginComp);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

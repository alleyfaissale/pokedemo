import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyInput } from './my-input';

describe('MyInput', () => {
  let component: MyInput;
  let fixture: ComponentFixture<MyInput>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MyInput],
    }).compileComponents();

    fixture = TestBed.createComponent(MyInput);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

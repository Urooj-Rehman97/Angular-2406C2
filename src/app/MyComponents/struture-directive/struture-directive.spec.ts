import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StrutureDirective } from './struture-directive';

describe('StrutureDirective', () => {
  let component: StrutureDirective;
  let fixture: ComponentFixture<StrutureDirective>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StrutureDirective]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StrutureDirective);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

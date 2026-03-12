import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConditionalflowStatement } from './conditionalflow-statement';

describe('ConditionalflowStatement', () => {
  let component: ConditionalflowStatement;
  let fixture: ComponentFixture<ConditionalflowStatement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConditionalflowStatement]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConditionalflowStatement);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

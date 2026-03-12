import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaterialUI } from './material-ui';

describe('MaterialUI', () => {
  let component: MaterialUI;
  let fixture: ComponentFixture<MaterialUI>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MaterialUI]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MaterialUI);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

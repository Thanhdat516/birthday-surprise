import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DoiloiComponent } from './doiloi.component';

describe('DoiloiComponent', () => {
  let component: DoiloiComponent;
  let fixture: ComponentFixture<DoiloiComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DoiloiComponent]
    });
    fixture = TestBed.createComponent(DoiloiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoveQuizComponent } from './love-quiz.component';

describe('LoveQuizComponent', () => {
  let component: LoveQuizComponent;
  let fixture: ComponentFixture<LoveQuizComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [LoveQuizComponent]
    });
    fixture = TestBed.createComponent(LoveQuizComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

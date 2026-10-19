import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SchedaGiocoComponent } from './scheda-gioco.component';

describe('SchedaGiocoComponent', () => {
  let component: SchedaGiocoComponent;
  let fixture: ComponentFixture<SchedaGiocoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SchedaGiocoComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SchedaGiocoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

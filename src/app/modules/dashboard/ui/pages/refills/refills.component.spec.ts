import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RefillsComponent } from './refills.component';

describe('RefillsComponent', () => {
  let component: RefillsComponent;
  let fixture: ComponentFixture<RefillsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RefillsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RefillsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

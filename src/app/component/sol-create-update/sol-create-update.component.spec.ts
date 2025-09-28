import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SolCreateUpdateComponent } from './sol-create-update.component';

describe('SolCreateUpdateComponent', () => {
  let component: SolCreateUpdateComponent;
  let fixture: ComponentFixture<SolCreateUpdateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SolCreateUpdateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SolCreateUpdateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

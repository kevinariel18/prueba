import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EmpresaInfoComponent } from './empresa-info';

describe('EmpresaInfoComponent', () => {
  let component: EmpresaInfoComponent;
  let fixture: ComponentFixture<EmpresaInfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmpresaInfoComponent] 
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmpresaInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

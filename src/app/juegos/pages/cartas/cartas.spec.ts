import { ComponentFixture, TestBed } from '@angular/core/testing';
import  Cartas  from './cartas';
import { provideRouter } from '@angular/router';

describe('Cartas', () => {
  let component: Cartas;
  let fixture: ComponentFixture<Cartas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cartas],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Cartas);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

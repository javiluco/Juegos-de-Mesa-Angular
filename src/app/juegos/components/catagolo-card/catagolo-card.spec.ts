import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CatagoloCard } from './catagolo-card';
import { provideRouter } from '@angular/router';

describe('CatagoloCard', () => {
  let component: CatagoloCard;
  let fixture: ComponentFixture<CatagoloCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CatagoloCard],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(CatagoloCard);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('categoria', { categoria: 'Cartas', descripcion: 'Juegos de cartas', descuento: 0, img: '/cartas2.png' });
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

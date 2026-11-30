import { ComponentFixture, TestBed } from '@angular/core/testing';
import { JuegoCard } from './juego-card';

describe('JuegoCard', () => {
  let component: JuegoCard;
  let fixture: ComponentFixture<JuegoCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JuegoCard],
    }).compileComponents();

    fixture = TestBed.createComponent(JuegoCard);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('juego', { id: 1, titulo: 'UNO', descripcion: 'Clásico', valor: 6000, descuento: 0, img: '/cartas2.png' });
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

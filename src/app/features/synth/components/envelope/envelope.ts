import { Component, effect, inject, signal } from '@angular/core';
import { EnvelopeService } from '../../../../core/envelope';

@Component({
  selector: 'app-envelope',
  imports: [],
  templateUrl: './envelope.html',
  styleUrl: './envelope.css',
})
export class Envelope {
  private envelope = inject(EnvelopeService)

  ataque = signal<number>(0)
  velocidadAtaque = signal<number>(0.01)
  
  inicioSostenido = signal<number>(1)
  finSostenido = signal<number>(1)
  velocidadSostenido = signal<number>(1)

  caida = signal<number>(0)

  constructor() {
    effect(() => {
      this.envelope.setAtaque(this.ataque())
    })

    effect(() => {
      this.envelope.setVelocidadAtaque(this.velocidadAtaque())
    })

    effect(() => {
      this.envelope.setInicioSostenido(this.inicioSostenido())
    })

    effect(() => {
      this.envelope.setFinSostenido(this.finSostenido())
    })

    effect(() => {
      this.envelope.setVelocidadSostenido(this.velocidadSostenido())
    })
  }
}

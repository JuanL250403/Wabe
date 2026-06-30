import { inject, Injectable } from '@angular/core';
import { AudioRootService } from './audio-root';

@Injectable({
  providedIn: 'root',
})
export class EnvelopeService {
  private audioCtx = inject(AudioRootService);
  private envelope: GainNode;

  private ataque: number = 0;
  private velocidadAtaque = 0;

  private inicioSostenido: number = 1;
  private finSostenido: number = 1;
  private velocidadSostenido: number = 1;
  private caida: number = 1;

  constructor() {
    this.envelope = new GainNode(this.audioCtx.getAudioCtx());
    this.envelope.connect(this.audioCtx.getDestination());
  }

  getEnvelope(): GainNode {
    return this.envelope;
  }

  setAtaque(ataque: number) {
    this.ataque = ataque;
  }

  setVelocidadAtaque(velocidadAtaque: number) {
    this.velocidadAtaque = velocidadAtaque;
  }

  setInicioSostenido(inicioSostenido: number) {
    this.inicioSostenido = inicioSostenido;
  }

  setFinSostenido(finSostenido: number) {
    this.finSostenido = finSostenido;
  }

  setVelocidadSostenido(velocidadSostenido: number) {
    this.velocidadSostenido = velocidadSostenido;
  }

  iniciar() {
    //ataque
    this.envelope.gain.setValueCurveAtTime(
      [0, this.inicioSostenido],
      this.audioCtx.getCurrentTime(),
      this.velocidadAtaque,
    );
    //sostenido
    this.envelope.gain.setValueCurveAtTime(
      [this.inicioSostenido, this.finSostenido],
      this.audioCtx.getCurrentTime() + this.velocidadAtaque,
      this.velocidadSostenido,
    );
  }

  detener() {
    this.envelope.gain.cancelAndHoldAtTime(this.audioCtx.getCurrentTime());

    this.envelope.gain.value = 1;
  }
}

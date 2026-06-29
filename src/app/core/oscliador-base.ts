import { inject, Injectable } from '@angular/core';

import { AudioRootService } from './audio-root';
import { EnvelopeService } from './envelope';

export class OscliadorBaseService {
  protected envelope = inject(EnvelopeService);
  protected audioCtx = inject(AudioRootService);
  protected estereo: StereoPannerNode;
  protected ganancia: GainNode

  protected tipo: OscillatorType = 'sine';
  private desafinacion: number = 0;
  protected oscilador: OscillatorNode;
  protected activo: boolean = true;

  constructor() {
    this.oscilador = this.crearOscilador();
    this.ganancia = new GainNode(this.audioCtx.getAudioCtx())
    this.estereo = new StereoPannerNode(this.audioCtx.getAudioCtx());
  }

  iniciar(frecuencia: number) {
    if (!this.activo) {
      return;
    }

    this.reconstruirOscilador(frecuencia);
    this.oscilador.start();
  }

  detener() {
    if (!this.activo) {
      return;
    }
    this.oscilador.stop();
  }

  setDesafinacion(desafinacion: number) {
    this.desafinacion = desafinacion * 100;
  }

  setActivo(activo: boolean) {
    this.activo = activo;
  }

  seTipo(tipo: string) {
    this.tipo = tipo as OscillatorType;
  }

  setPaneo(lado: number){
    this.estereo.pan.setValueAtTime(lado, this.audioCtx.getCurrentTime());
  }

  setGanancia(ganancia: number) {
    this.ganancia.gain.setValueAtTime(ganancia, this.audioCtx.getCurrentTime())
  }

  protected reconstruirOscilador(frecuencia: number) {
    this.oscilador = this.crearOscilador(frecuencia);
    this.conectaroscilador();
  }

  protected conectaroscilador() {
    this.estereo.connect(this.envelope.getEnvelope())
    this.ganancia.connect(this.estereo)
    this.oscilador.connect(this.ganancia);
  }

  protected crearOscilador(frecuencia: number = 0) {
    return new OscillatorNode(this.audioCtx.getAudioCtx(), {
      frequency: frecuencia,
      type: this.tipo,
      detune: this.desafinacion,
    });
  }
}

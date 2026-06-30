import { inject, Injectable } from '@angular/core';

import { AudioRootService } from './audio-root';
import { EnvelopeService } from './envelope';

export class OscliadorBaseService {
  protected envelope = inject(EnvelopeService);
  protected audioCtx = inject(AudioRootService);
  protected estereo: StereoPannerNode;
  protected ganancia: GainNode;

  protected tipo: OscillatorType = 'sine';
  private desafinacion: number = 0;
  protected oscilador: Array<OscillatorNode> = [];
  protected activo: boolean = true;

  constructor() {
    this.ganancia = new GainNode(this.audioCtx.getAudioCtx());
    this.estereo = new StereoPannerNode(this.audioCtx.getAudioCtx());
  }

  iniciar(frecuencia: number) {
    if (!this.activo) {
      return;
    }

    this.reconstruirOscilador(frecuencia);
  }

  detener(frecuencia: number) {
    if (!this.activo) {
      return;
    }

    this.oscilador.forEach((o) => {
      if(Math.round(o.frequency.value) == Math.round(frecuencia)) {
        o.stop();
        o.disconnect()
        o.onended = () => {
          console.log(o.frequency.value);
        };
      }
    });
    const nuevosOsc = this.oscilador.filter(o => Math.round(o.frequency.value) != Math.round(frecuencia))
    this.oscilador = nuevosOsc
    console.log(this.oscilador);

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

  setPaneo(lado: number) {
    this.estereo.pan.setValueAtTime(lado, this.audioCtx.getCurrentTime());
  }

  setGanancia(ganancia: number) {
    this.ganancia.gain.setValueAtTime(ganancia, this.audioCtx.getCurrentTime());
  }

  protected reconstruirOscilador(frecuencia: number) {
    const oscilador = this.crearOscilador(frecuencia);
    const oscConect = this.conectaroscilador(oscilador);
    oscConect.start();
    this.oscilador.push(oscConect);
  }

  protected conectaroscilador(oscilador: OscillatorNode) {
    this.estereo.connect(this.envelope.getEnvelope());
    this.ganancia.connect(this.estereo);
    oscilador.connect(this.ganancia);
    return oscilador;
  }

  protected crearOscilador(frecuencia: number = 0) {
    return new OscillatorNode(this.audioCtx.getAudioCtx(), {
      frequency: frecuencia,
      type: this.tipo,
      detune: this.desafinacion,
    });
  }
}

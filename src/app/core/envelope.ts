import { inject, Injectable } from '@angular/core';
import { AudioRootService } from './audio-root';

@Injectable({
  providedIn: 'root',
})
export class EnvelopeService {
  private audioCtx = inject(AudioRootService);
  private envelope: GainNode;

  private ataque: number = 1;
  private sostenido: number = 0;
  private caida: number = 0;

  constructor() {
    this.envelope = new GainNode(this.audioCtx.getAudioCtx());
    this.envelope.connect(this.audioCtx.getDestination());
  }

  getEnvelope(): GainNode {
    return this.envelope;
  }

  reiniciar() {
    this.envelope.gain.setValueAtTime(1, this.audioCtx.getCurrentTime());
  }

}

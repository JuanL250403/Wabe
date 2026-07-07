import { inject, Injectable } from '@angular/core';

import { AudioRootService } from './audio-root';
import { Oscilador1 } from './oscilador-1';
import { Oscilador2 } from './oscilador-2';
import { Oscilador3 } from './oscilador-3';
import { EnvelopeService } from './envelope';

@Injectable({
  providedIn: 'root',
})
export class AudioEjecucion {
  oscilador1 = inject(Oscilador1);
  oscilador2 = inject(Oscilador2);
  oscilador3 = inject(Oscilador3);

  envelope = inject(EnvelopeService);

  private presionado: boolean = false

  setPresionado(presionado: boolean){
    this.presionado = presionado
  }

  iniciar(midi: number) {
    const frecuencia = 440 * 2 ** ((midi - 69) / 12);

    this.oscilador1.iniciar(frecuencia);
    this.oscilador2.iniciar(frecuencia);
    this.oscilador3.iniciar(frecuencia);
  }

  detener(midi: number) {
    const frecuencia = 440 * 2 ** ((midi - 69) / 12);

    this.oscilador1.detener(frecuencia);
    this.oscilador2.detener(frecuencia);
    this.oscilador3.detener(frecuencia);
    //if(!this.presionado) this.envelope.detener();
  }
}

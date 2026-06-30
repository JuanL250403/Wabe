import { Component, inject, input } from '@angular/core';
import { AudioEjecucion } from '../../../../../core/audio-ejecucion';
import { Oscilador1 } from '../../../../../core/oscilador-1';


@Component({
  selector: 'app-tecla',
  imports: [],
  templateUrl: './tecla.html',
  styleUrl: './tecla.css',
})
export class Tecla {
  midi = input.required<number>();
  audio = inject(AudioEjecucion)

  play(){
    this.audio.iniciar(this.midi() + 12 * 4)
  }

  stop(){
    this.audio.detener(this.midi() + 12 * 4)
  }
}

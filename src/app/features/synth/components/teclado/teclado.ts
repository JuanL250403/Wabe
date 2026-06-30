import { Component, HostListener, inject } from '@angular/core';
import { Tecla } from './tecla/tecla';
import { bindings } from '../../../../bindings';
import { AudioEjecucion } from '../../../../core/audio-ejecucion';
@Component({
  selector: 'app-teclado',
  imports: [Tecla],
  templateUrl: './teclado.html',
  styleUrl: './teclado.css',
})
export class Teclado {
  private audio = inject(AudioEjecucion);
  readonly bindings = bindings;
  teclas: any = {};
  @HostListener('window:keydown', ['$event'])
  onKeyDown(event: KeyboardEvent) {
    if (event.repeat) {
      return;
    }
    console.log(event)

    const midi = bindings.filter((b) => b.tecla.letra == event.key);
    this.audio.iniciar(midi[0].tecla.midi + 12 * 4);
  }
  @HostListener('window:keyup', ['$event'])
  onKeyUp(event: KeyboardEvent) {
    if (event.repeat) {
      return;
    }
    const midi = bindings.filter((b) => b.tecla.letra == event.key);
    console.log(midi[0].tecla.midi  )
    this.audio.detener(midi[0].tecla.midi + 12 * 4);
  }
}

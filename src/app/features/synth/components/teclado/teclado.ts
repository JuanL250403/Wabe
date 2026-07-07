import { Component, effect, HostListener, inject, signal } from '@angular/core';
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
  presionadas = signal<Array<any>>([])

  constructor(){
    effect(() => {
      this.audio.setPresionado(this.presionadas().length != 0)
    })
  }

  @HostListener('window:keydown', ['$event'])
  onKeyDown(event: KeyboardEvent) {
    if (event.repeat) {
      return;
    }
    
    const midi = bindings.filter((b) => b.tecla.letra == event.key);
    this.audio.iniciar(midi[0].tecla.midi + 12 * 4);

    this.presionadas.update((p) => [...p, event.key])
  }
  @HostListener('window:keyup', ['$event'])
  onKeyUp(event: KeyboardEvent) {
    if (event.repeat) {
      return;
    }

    const midi = bindings.filter((b) => b.tecla.letra == event.key);
    this.audio.detener(midi[0].tecla.midi + 12 * 4);

    this.presionadas.set(this.presionadas().filter(p => p != event.key))

  }
}

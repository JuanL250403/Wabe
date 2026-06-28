import { Component, effect, inject, OnInit, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { Oscilador1 } from '../../../../../core/oscilador-1';
import { OscliadorBaseService } from '../../../../../core/oscliador-base';

export class OsciladorComponentBase {
  protected oscilador: OscliadorBaseService = new OscliadorBaseService();
  desafinacion = signal<number>(0);
  tipo = signal<string>('sine');
  activo = signal<boolean>(true);

  constructor() {
    effect(() => {
      this.oscilador.setActivo(this.activo());
    });

    effect(() => {
      this.oscilador.setDesafinacion(this.desafinacion());
    })

    effect(() => {
      this.oscilador.seTipo(this.tipo())
    })
  }

}

import { Component, effect, inject, OnInit, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { OsciladorComponentBase } from './shared/OsciladorComponentBase';
import { OscliadorBaseService } from '../../../../core/oscliador-base';
import { Oscilador2 } from '../../../../core/oscilador-2';

@Component({
  selector: 'app-oscilador2',
  imports: [],
  templateUrl: './shared/oscilador.html',
})
export class Oscilador2Component extends OsciladorComponentBase{
  protected override oscilador: OscliadorBaseService = inject(Oscilador2)
}

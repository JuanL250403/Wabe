import { Component, effect, inject, OnInit, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { OsciladorComponentBase } from './shared/OsciladorComponentBase';
import { OscliadorBaseService } from '../../../../core/oscliador-base';
import { Oscilador3 } from '../../../../core/oscilador-3';

@Component({
  selector: 'app-oscilador3',
  imports: [],
  templateUrl: './shared/oscilador.html',
})
export class Oscilador3Component extends OsciladorComponentBase{
  protected override oscilador: OscliadorBaseService = inject(Oscilador3)
}

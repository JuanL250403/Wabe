import { Component, effect, inject, OnInit, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { Oscilador1 } from '../../../../core/oscilador-1';
import { OsciladorComponentBase } from './shared/OsciladorComponentBase';
import { OscliadorBaseService } from '../../../../core/oscliador-base';

@Component({
  selector: 'app-oscilador1',
  imports: [],
  templateUrl: './shared/oscilador.html',
})
export class Oscilador1Component extends OsciladorComponentBase{
  protected override oscilador: OscliadorBaseService = inject(Oscilador1)
}

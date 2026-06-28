import { Injectable } from '@angular/core';
import {inject} from '@angular/core'
import { OscliadorBaseService } from './oscliador-base';
import { EnvelopeService } from './envelope';
import { AudioRootService } from './audio-root';

@Injectable({
  providedIn: 'root',
})
export class Oscilador1 extends OscliadorBaseService{

}

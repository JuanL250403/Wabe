import { Component, OnInit } from '@angular/core';
import { inject } from '@angular/core';
import { Tecla } from "./components/teclado/tecla/tecla";
import { Teclado } from "./components/teclado/teclado";
import { Oscilador1Component } from './components/osciladores/oscilador-1-component';
import { Oscilador2Component } from './components/osciladores/oscilador-2-component';
import { Oscilador3Component } from "./components/osciladores/oscilador-3-component";
import { Envelope } from "./components/envelope/envelope";
@Component({
  selector: 'app-synth',
  imports: [Teclado, Oscilador1Component, Oscilador2Component, Oscilador3Component, Envelope],
  templateUrl: './synth.html',
  styleUrl: './synth.css',
})
export class Synth{}

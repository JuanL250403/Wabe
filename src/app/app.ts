import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Synth } from "./features/synth/synth";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Synth],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {

}

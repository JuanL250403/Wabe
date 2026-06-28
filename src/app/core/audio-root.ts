import { Injectable, OnInit } from '@angular/core';


@Injectable({
  providedIn: 'root',
})
export class AudioRootService {
  private audioCtx = new AudioContext()

  getAudioCtx(): AudioContext{
    return this.audioCtx
  }

  getDestination(): AudioDestinationNode {
    return this.audioCtx.destination
  }

  getCurrentTime(): number{
    return this.audioCtx.currentTime
  }
}

import { Directive, HostListener } from '@angular/core';

@Directive({
  selector: '[appCopypaste]'
})
export class Copypaste {

  constructor() { }

  @HostListener('copy')
  onCopy(){
    event?.preventDefault();
  }

}

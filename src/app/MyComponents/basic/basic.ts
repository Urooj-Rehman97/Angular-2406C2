import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-basic',
  imports: [RouterOutlet,RouterLink],
  templateUrl: './basic.html',
  styleUrl: './basic.css'
})
export class Basic {

}

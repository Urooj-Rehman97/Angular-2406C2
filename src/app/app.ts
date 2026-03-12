import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Basic } from './MyComponents/basic/basic';
import { DataBinding } from './MyComponents/data-binding/data-binding';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Basic, DataBinding,RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css',
  // template: '<h1 class="head">Hello World</h1>',
  // styles: ['.head{text-align:center}']
})
export class App {
  protected title = 'MyAngularProject';
}

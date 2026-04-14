import { Component, signal, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MATERIAL_IMPORTS } from './shared/const/material';
import { Navbar } from "./shared/componenets/navbar/navbar";

@Component({
  selector: 'app-root',
  imports: [...MATERIAL_IMPORTS, Navbar, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
  protected readonly title = signal('crud-signal-02');

  ngOnInit(): void {
    
  }
 
}














// import { Component, signal } from '@angular/core';
// import { RouterOutlet } from '@angular/router';
// import { MATERIAL_IMPORTS } from './shared/const/material';

// @Component({
//   selector: 'app-root',
//   imports: [...MATERIAL_IMPORTS],
//   templateUrl: './app.html',
//   styleUrl: './app.scss',
// })
// export class App {
//   protected readonly title = signal('crud-signal-02');
//   isDark = false;

//   toggleTheme() {
//     this.isDark = !this.isDark;

//     document.body.classList.toggle('dark', this.isDark);
//     // document.body.classList.toggle('dark');
//   }
// }

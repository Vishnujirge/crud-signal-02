import { Component, Input, OnInit } from '@angular/core';
import { MATERIAL_IMPORTS } from '../../const/material';

@Component({
  selector: 'app-navbar',
  imports: MATERIAL_IMPORTS,
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar implements OnInit {
  // ✅ default dark
  isDark = true;
@Input() sidenav: any;
  ngOnInit() {
    document.body.classList.add('dark'); // 🌙 default theme
  }

  toggleTheme() {
    this.isDark = !this.isDark;
    document.body.classList.toggle('dark', this.isDark);
  }
  //   toggleTheme() {
  //     this.isDark = !this.isDark;
  //     document.body.classList.toggle('dark-theme');
  //   }
}

import { Component } from '@angular/core';
import { NgIf, NgFor } from '@angular/common';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  standalone: true,
  imports: [NgIf, NgFor, RouterOutlet]
})
export class AppComponent {
  title = 'clase2';
  items: string[] = [];

  showWelcome() {
    alert('¡Bienvenido! Esta es tu sorpresa 🎉');
  }

  addItem() {
    this.items.push('Nuevo elemento');
    alert('¡Elemento agregado!');
  }

  removeItem() {
    if (this.items.length > 0) {
      this.items.pop();
      alert('Elemento eliminado');
    } else {
      alert('No hay elementos para eliminar');
    }
  }
}

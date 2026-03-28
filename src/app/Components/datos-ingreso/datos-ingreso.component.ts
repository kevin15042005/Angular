import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
@Component({
  selector: 'app-datos-ingreso',
  templateUrl: './datos-ingreso.component.html',
  styleUrls: ['./datos-ingreso.component.scss'],
  imports: [ FormsModule,CommonModule,IonicModule],
  standalone: true,
})
export class DatosIngresoComponent {

  datos: any[] = [];

  nuevoProducto = {
    id: 0,
    title: '',
    price: 0,
    description: '',
    category: '',
    image: '',
    rating: {
      rate: 0,
      count: 0


    }
  }

  agregarProducto() {

    console.log("Producto agregado:", this.nuevoProducto);
    this.datos.push({ ...this.nuevoProducto });
    this.nuevoProducto = {
      id: 0,
      title: '',
      price: 0,
      description: '',
      category: '',
      image: '',
      rating: {
        rate: 0,
        count: 0
      }
    }



  }

}

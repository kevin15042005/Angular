import { Component, OnInit } from '@angular/core';
import { IonItem, IonInput, IonLabel, IonButton, IonList, IonContent } from '@ionic/angular'; // Añadí IonList y IonContent para mejor estructura
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-productos',
  templateUrl: './add-productos.component.html',
  styleUrls: ['./add-productos.component.scss'],
  imports: [IonItem, IonInput, IonLabel, IonButton, IonList, IonContent, FormsModule],
  standalone: true,
})
export class AddProductosComponent implements OnInit {

  nombre: string = "";
  precio: number = 0;
  descripcion: string = "";
  urlImagen: string = "";
  puntuacion: number = 0;
  cantPersonas: number = 0;

  constructor() { }

  ngOnInit() {
    console.log("Componente inicializado");
  }

  agregarProducto() {
    console.log("--- Nuevo Producto Registrado ---");
    console.log("Nombre:", this.nombre);
    console.log("Precio:", this.precio);
    console.log("Descripción:", this.descripcion);
    console.log("URL Imagen:", this.urlImagen);
    console.log("Puntuación:", this.puntuacion);
    console.log("Cant. Personas:", this.cantPersonas);
  }
}
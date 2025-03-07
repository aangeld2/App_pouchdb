import { Component, OnInit } from '@angular/core';
import { DbStorageService } from '../services/db-storage.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage implements OnInit{
  
  constructor(private db:DbStorageService,private router: Router) {}

  data:any={
    estado: 'Pendiente'
  }
  searchTerm: string = '';
  datos:any={}
  editar=false
  async ngOnInit() {
      this.datos=  await this.db.getPendingTasks();
      console.log(this.datos)
  }

  async todos(){
    this.datos= await this.db.getData();
  }

  async showCompletedTasks() {
    this.datos = await this.db.getCompletedTasks();
    console.log("Mostrando tareas finalizadas", this.datos);
  }

  async save(){
    let res = await this.db.saveData(this.data)
    console.log(res)
    if (res.ok){
      this.data={}
      this.datos= await this.db.getData();
      console.log(res)
    }else{
      console.log('Error al Guardar')
    }
  }

  async remove(data:any){
    let res = await this.db.removeData(data)
    this.datos= await this.db.getData();
    console.log(res)
  }

  async update(data:any){
    let res= await this.db.updateData(data);
    this.datos= await this.db.getData();
    this.editar=false
  }

  loadData(data:any){
    this.data.titulo = data.titulo
    this.data.descripcion = data.descripcion
    this.data.fecha = data.fecha
    this.data.type = data.type
    this.data._id = data._id
    this.data._rev = data._rev
    this.editar=true
  }

  cancel(){
    this.data={}
    this.editar=false
  }

  async filter(filter:string){
    this.datos = await this.db.filter(filter)
    console.log("datos enviados del filtro",this.datos)
  }

  verDetalles(doc: any) {
    this.router.navigate(['/detalle'], { queryParams: { datos: JSON.stringify(doc) } });
  }

  async buscarTareas() {
    if (!this.searchTerm.trim()) {
      this.datos = await this.db.getData();
      return;
    }
  
    const result = await this.db.buscarPorTitulo(this.searchTerm);
    this.datos = result;
  }
}

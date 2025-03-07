import { Injectable } from '@angular/core';
import  PouchDB  from 'pouchdb';
import  PouchFind  from 'pouchdb-find';
PouchDB.plugin(PouchFind);

@Injectable({
  providedIn: 'root'
})
export class DbStorageService {
  private db:any;
  constructor() {
    this.db = new PouchDB('tareas');
   }
  
  async saveData(data:any){
    return await this.db.post(data);
  }

  async getData(){
    return await this.db.allDocs({include_docs: true});
  }

  async removeData(data:any){
    return await this.db.remove(data);
  }

  async updateData(data:any){
    return await this.db.put(data)
  }

  async filter(filter:string){
    console.log('Filtro aplicado:', filter);
    const result = await this.db.find({
      selector: { type: filter, estado: 'Pendiente' }
    });
    
    return { rows: result.docs.map((doc:any) => ({ doc: doc })) };

      
  }

  async getPendingTasks() {
    const result = await this.db.find({
        selector: { estado: "Pendiente" }
    });
    return { rows: result.docs.map((doc: any) => ({ doc: doc })) };
}

async getCompletedTasks() {
    const result = await this.db.find({
        selector: { estado: "Finalizado" }
    });
    return { rows: result.docs.map((doc: any) => ({ doc: doc })) };
}

async getDataById(id: string) {
  return await this.db.get(id);
}

async buscarPorTitulo(titulo: string) {
  const result = await this.db.find({
    selector: {
      titulo: { $regex: new RegExp(titulo, 'i') }
    }
  });

  return { rows: result.docs.map((doc: any) => ({ doc })) };
}


  //async filter(filter: string) {
  //  console.log('Filtro aplicado:', filter); // Verifica el valor de filter
  //  
  //  const result = await this.db.find({
  //    selector: {
  //      type: filter
  //    }
  //  });
  //  
  //  console.log('Resultado de la búsqueda:', result); // Revisa el resultado completo
  //  
  //  return result;
  //}
  
}

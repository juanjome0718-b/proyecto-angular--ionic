import { Component, OnInit } from '@angular/core';
import { Task, CATEGORIES, PRIORITIES } from '../models/task.model';
import { DatabaseService } from '../data/database.service';
import { ToastController } from '@ionic/angular';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: false
})
export class Tab2Page implements OnInit {

  newTask: Task = this.createEmptyTask();

  readonly categories = CATEGORIES;
  readonly priorities = PRIORITIES;

  constructor(
    private readonly dbService: DatabaseService,
    private readonly toastController: ToastController
  ) {}

  ngOnInit(): void {
    this.dbService.getDatabaseState().subscribe(rdy => {
      if (rdy) console.log('✅ Base de datos lista en Tab2Page');
    });
  }

  /** Crea una nueva tarea vacía, inicializando los valores por defecto */
  private createEmptyTask(): Task {
    const now = new Date().toISOString();
    return {
      title: '',
      description: '',
      category: 'hogar',
      priority: 'media',
      status: 'pendiente',
      createdAt: now,
      updatedAt: now
    };
  }

  /** Guarda la tarea actual en la base de datos */
  async saveTask(): Promise<void> {
    const { title } = this.newTask;

    if (!title.trim()) {
      this.presentToast('El título es obligatorio.', 'danger');
      return;
    }

    try {
      // Convert ModelTask to DataTask format for the database
      const taskToSave = {
        title: this.newTask.title,
        description: this.newTask.description,
        priority: this.newTask.priority,
        category: this.newTask.category as 'trabajo' | 'estudios' | 'hogar' | 'personal' | 'salud' | 'otros' | undefined,
        created_at: new Date().toISOString(),
        estado: 'activa' as const
      };
      
      await this.dbService.addTask(taskToSave);
      this.presentToast('Tarea guardada con éxito.', 'success');
      // Reinicia el formulario
      this.newTask = this.createEmptyTask();
      
      // Opcional: Navegar de vuelta a la lista de tareas
      // this.router.navigate(['/tabs/tab1']);
    } catch (error) {
      console.error('⚠️ Error al guardar tarea:', error);
      this.presentToast('Error al guardar la tarea. Revisa la consola.', 'danger');
    }
  }

  /** Muestra un toast con el mensaje y color indicados */
  private async presentToast(message: string, color: 'success' | 'danger' | 'light' | 'warning'): Promise<void> {
    const toast = await this.toastController.create({
      message,
      duration: 2000,
      color
    });
    toast.present();
  }
}

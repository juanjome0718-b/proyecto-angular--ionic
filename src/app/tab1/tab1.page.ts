import { Component, OnInit, OnDestroy } from '@angular/core';
import { DatabaseService } from '../data/database.service';
import { Task as ModelTask, CATEGORIES, PRIORITIES } from '../models/task.model';
import { Task as DataTask } from '../data/db.types';
import { BehaviorSubject, Observable } from 'rxjs';
import { Platform, AlertController, ToastController, ModalController } from '@ionic/angular'; 
import { EditTaskModalPage } from '../pages/edit-task-modal/edit-task-modal.page'; 

@Component({
 selector: 'app-tab1',
 templateUrl: 'tab1.page.html',
 styleUrls: ['tab1.page.scss'],
 standalone: false
})
export class Tab1Page implements OnInit {

  // === PROPIEDADES ===
  tasks = new BehaviorSubject<ModelTask[]>([]);
  tasks$: Observable<ModelTask[]> = this.tasks.asObservable(); // Exponemos como Observable

  categories = CATEGORIES;
  priorities = PRIORITIES;

  selectedCategoryFilter: string = 'all';
  selectedPriorityFilter: string = 'all';
  selectedStatusFilter: string = 'all';

  constructor(
    private dbService: DatabaseService,
    private platform: Platform,
    private alertController: AlertController, 
    private toastController: ToastController,
    private modalCtrl: ModalController
  ) {}

 ngOnInit() {
  this.dbService.getDatabaseState().subscribe(rdy => {
      if (rdy) {
        this.loadTasks();
      }
    });

    // Suscribirse a cambios en las tareas para actualizar automáticamente
    this.dbService.getTasksUpdated().subscribe(updated => {
      if (updated) {
        this.loadTasks();
      }
    });

    // Recarga las tareas si la app vuelve de segundo plano
    this.platform.resume.subscribe(() => {
      this.loadTasks();
    });
  }

  // === OPERACIÓN DE LECTURA (R) y Recarga ===
  async loadTasks(event?: any) {
    try {
      const data = await this.dbService.getTasks(
        this.selectedCategoryFilter === 'all' ? undefined : this.selectedCategoryFilter,
        this.selectedPriorityFilter === 'all' ? undefined : this.selectedPriorityFilter,
        this.selectedStatusFilter === 'all' ? undefined : this.selectedStatusFilter
      );
      
      // Convert DataTask to ModelTask
      const modelTasks: ModelTask[] = data.map(task => ({
        id: task.id,
        title: task.title,
        description: task.description || '',
        category: task.category || 'otros',
        priority: task.priority,
        status: task.estado === 'cerrada' ? 'completada' : 'pendiente',
        createdAt: task.created_at,
        updatedAt: task.created_at
      }));
      
      this.tasks.next(modelTasks); // Actualiza el BehaviorSubject

      // Detiene la animación de 'Pull to Refresh'
      if (event) {
        event.target.complete();
      }
    } catch (error) {
      console.error('Error al cargar las tareas:', error);
      if (event) { event.target.complete(); }
    }
  }

  doRefresh(event: any) {
    this.loadTasks(event);
  }

  filterTasks() {
    this.loadTasks();
  }
  
  // === TOGGLE DE ESTADO (Completar/Pendiente) ===
  async toggleTaskStatus(task: ModelTask) { 
    const newStatus = task.status === 'completada' ? 'pendiente' : 'completada';

    try {
      if (task.id) {
        if (newStatus === 'completada') {
          await this.dbService.markTaskAsCompleted(task.id);
        } else {
          await this.dbService.updateTask(task.id, { estado: 'activa', status: 'pendiente' });
        }
        this.presentToast(`Tarea "${task.title}" marcada como ${newStatus}.`, 'success');
        this.loadTasks();
      }
    } catch (error) {
      console.error('Error al actualizar estado:', error);
      this.presentToast('Error al actualizar el estado.', 'danger');
    }
  }

  // === ELIMINAR TAREA (D) ===
  async deleteTask(task: ModelTask) {
    const alert = await this.alertController.create({
      header: 'Confirmar Eliminación',
      message: `¿Estás seguro de que deseas eliminar la tarea: <strong>${task.title}</strong>?`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Eliminar',
          handler: async () => {
            try {
              if (task.id) {
                await this.dbService.deleteTask(task.id);
                this.presentToast(`Tarea "${task.title}" eliminada.`, 'warning');
                this.loadTasks(); // Recarga
              }
            } catch (error) {
              console.error('Error al eliminar tarea:', error);
              this.presentToast('Error al eliminar la tarea.', 'danger');
            }
          }
        }
      ]
    });
    await alert.present();
  }

  // === EDITAR TAREA (U) - MODAL COMPLETO ===
  async editTask(task: ModelTask) {
    const modal = await this.modalCtrl.create({
      component: EditTaskModalPage,
      componentProps: {
        task: task 
      }
    });
    await modal.present();

    // Cuando el modal se cierra, verifica si se guardaron cambios
    const { role } = await modal.onWillDismiss();

    if (role === 'confirm') {
      this.loadTasks(); // Recarga la lista para mostrar la tarea actualizada
    }
  }

  // === FUNCIONES DE UTILIDAD ===

  // Asigna colores a la prioridad para las insignias (badges) en el HTML
  getPriorityColor(priority: 'baja' | 'media' | 'alta'): string {
    switch (priority) {
      case 'alta':
        return 'danger'; 
      case 'media':
        return 'warning'; 
      case 'baja':
        return 'success'; 
      default:
        return 'medium';
    }
  }

  async presentToast(message: string, color: string) {
    const toast = await this.toastController.create({
      message: message,
      duration: 2000,
      color: color
    });
    toast.present();
  }
}
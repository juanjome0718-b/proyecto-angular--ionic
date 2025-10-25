import { Component, OnInit, Input } from '@angular/core';
import { ModalController, ToastController } from '@ionic/angular';
import { DatabaseService } from '../../data/database.service';
import { Task, CATEGORIES, PRIORITIES } from '../../models/task.model';

@Component({
  selector: 'app-edit-task-modal',
  templateUrl: './edit-task-modal.page.html',
  styleUrls: ['./edit-task-modal.page.scss'],
  standalone: false
})
export class EditTaskModalPage implements OnInit {
  
  // 1. Usamos '!' para asegurar que la tarea será proporcionada por el ModalController.
  // Esto elimina la necesidad de '?' y 'ngOnChanges'.
  @Input() task!: Task; 
  
  categories = CATEGORIES;
  priorities = PRIORITIES.map(p => p.value);

  // 2. Simplificamos el tipado de editableTask a solo Task.
  editableTask!: Task; 

  constructor(
    private modalCtrl: ModalController,
    private dbService: DatabaseService,
    private toastController: ToastController
  ) {}

  ngOnInit() {
    // 3. Clonación superficial (spread operator) para crear una COPIA de la tarea.
    // Esto es suficiente ya que Task solo contiene tipos primitivos (string, number).
    this.editableTask = { ...this.task };
  }

  // Cierra el modal sin guardar cambios
  cancel() {
    return this.modalCtrl.dismiss(null, 'cancel');
  }

  // Guarda los cambios en la base de datos y cierra el modal
  async save(): Promise<void> {
    const rawTitle = (this.editableTask.title ?? '').toString();
    const title = rawTitle.trim();

    if (!title) {
      await this.presentToast('El título es obligatorio. Por favor, introdúzcalo.', 'warning');
      requestAnimationFrame(() => document.getElementById('task-title')?.focus());
      return;
    }

    if (title.length < 3) {
      await this.presentToast('El título debe tener al menos 3 caracteres.', 'warning');
      requestAnimationFrame(() => document.getElementById('task-title')?.focus());
      return;
    }

    const MAX_TITLE = 100;
    const originalTitle = this.editableTask.title ?? '';
    if (title.length > MAX_TITLE) {
      const truncated = title.slice(0, MAX_TITLE);
      let undone = false;

      const toast = await this.toastController.create({
        message: `Título demasiado largo. Se truncará a ${MAX_TITLE} caracteres.`,
        duration: 4000,
        color: 'warning',
        buttons: [
          {
            text: 'Deshacer',
            role: 'cancel',
            handler: () => {
              // marca que el usuario deshizo la acción
              undone = true;
              // restaura (mantén lo escrito)
              this.editableTask.title = originalTitle;
              // enfoca el campo para que pueda editar
              requestAnimationFrame(() => document.getElementById('task-title')?.focus());
            }
          }
        ]
      });

      await toast.present();
      await toast.onDidDismiss();

      if (undone) {
        // el usuario eligió deshacer; no guardamos
        return;
      }

      // aplicar truncado y continuar
      this.editableTask.title = truncated;
      // informar que se truncó pero se continuará guardando
      await this.presentToast(`Se truncó el título a ${MAX_TITLE} caracteres.`, 'warning');
    } else {
      this.editableTask.title = title;
    }

    try {
      if (this.editableTask.id) {
        // Convert ModelTask to DataTask format for the database
        const updateData = {
          title: this.editableTask.title,
          description: this.editableTask.description,
          priority: this.editableTask.priority,
          category: this.editableTask.category as 'trabajo' | 'estudios' | 'hogar' | 'personal' | 'salud' | 'otros' | undefined,
          estado: this.editableTask.status === 'completada' ? 'cerrada' as const : 'activa' as const
        };
        
        await this.dbService.updateTask(this.editableTask.id, updateData);
        await this.presentToast('Tarea actualizada con éxito.', 'success');
        await this.modalCtrl.dismiss(this.editableTask, 'confirm');
        return;
      }
    } catch (error) {
      console.error('Error al actualizar la tarea:', error);
      await this.presentToast('Error al guardar los cambios.', 'danger');
      return;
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
import { Component, OnInit } from '@angular/core';
import { Platform } from '@ionic/angular';
import { DatabaseService } from './data/database.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false
})
export class AppComponent implements OnInit {
  constructor(
    private platform: Platform,
    private db: DatabaseService
  ) {}

  async ngOnInit() {
    await this.platform.ready();
    try {
      await this.db.init();
      console.log('Aplicación y Base de Datos inicializadas.');
    } catch (e) {
      console.error('Error inicializando la base de datos:', e);
    }
  }
}

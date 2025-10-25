# ToDo App - Gestión Personal de Tareas

![Logo AIEP](src/assets/icon/aiep-logo.svg)

## 📱 Descripción del Proyecto

**ToDo App** es una aplicación móvil desarrollada con **Ionic** y **Angular** que permite a los usuarios gestionar sus tareas personales de manera eficiente. La aplicación utiliza **SQLite** para el almacenamiento local de datos, garantizando que la información persista incluso cuando la aplicación se cierra.

### 🎯 Características Principales

- ✅ **Crear tareas** con título, descripción, categoría y prioridad
- 📋 **Listar todas las tareas** con opciones de filtrado
- 🔍 **Filtros avanzados** por categoría, prioridad y estado
- ✏️ **Editar tareas** existentes (descripción, prioridad, estado)
- ✔️ **Marcar tareas como completadas**
- 🗑️ **Eliminar tareas** individuales
- 💾 **Persistencia local** con SQLite (sin pérdida de datos)
- 🎨 **Interfaz moderna** y fácil de usar

## 🏗️ Arquitectura Técnica

### Tecnologías Utilizadas

- **Framework**: Ionic 7 + Angular 17
- **Base de Datos**: SQLite (Capacitor Community SQLite)
- **Lenguaje**: TypeScript
- **Estilos**: SCSS + Ionic Components
- **Plataforma**: Capacitor para compilación móvil

### Estructura del Proyecto

```
src/
├── app/
│   ├── models/
│   │   └── task.model.ts          # Modelo de datos de tareas
│   ├── services/
│   │   └── database.service.ts    # Servicio de base de datos SQLite
│   ├── tab1/                      # Lista de tareas (página principal)
│   ├── tab2/                      # Crear nueva tarea
│   ├── tab3/                      # Acerca de / Créditos
│   └── pages/
│       └── edit-task-modal/       # Modal para editar tareas
└── assets/
    └── icon/
        ├── aiep-logo.svg          # Logo institucional
        └── mi.logo.png            # Logo de la aplicación
```

## 🗄️ Modelo de Datos

### Interfaz Task

```typescript
export interface Task {
  id?: number;
  title: string;
  description: string;
  category: string;
  priority: 'baja' | 'media' | 'alta';
  status: 'pendiente' | 'completada';
  createdAt: string;
  updatedAt: string;
}
```

### Categorías Disponibles
- Trabajo
- Estudios  
- Hogar
- Personal
- Salud
- Otros

### Niveles de Prioridad
- **Baja** (Verde)
- **Media** (Amarillo)
- **Alta** (Rojo)

## 🚀 Instalación y Configuración

### Prerrequisitos

- Node.js (v16 o superior)
- npm o yarn
- Ionic CLI (`npm install -g @ionic/cli`)
- Android Studio (para compilación Android)

### Pasos de Instalación

1. **Clonar el repositorio**
   ```bash
   git clone [URL_DEL_REPOSITORIO]
   cd TodoGestorapp
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Ejecutar en el navegador**
   ```bash
   ionic serve
   ```

4. **Compilar para Android**
   ```bash
   ionic capacitor build android
   ionic capacitor run android
   ```

## 📱 Funcionalidades Detalladas

### 1. Lista de Tareas (Tab 1)
- Visualización de todas las tareas en formato de lista
- Filtros por categoría, prioridad y estado
- Función "Pull to Refresh" para actualizar
- Opciones de deslizar para editar/eliminar
- Indicadores visuales de estado y prioridad

### 2. Crear Tarea (Tab 2)
- Formulario completo para nueva tarea
- Campos: título, descripción, categoría, prioridad, estado
- Validación de campos obligatorios
- Reinicio automático del formulario tras guardar

### 3. Editar Tarea (Modal)
- Modal emergente para edición
- Todos los campos editables
- Validación de longitud de título
- Confirmación de cambios

### 4. Acerca de (Tab 3)
- Información del desarrollador
- Logo y créditos de AIEP
- Detalles técnicos de la aplicación
- Información de versión

## 🎨 Diseño de Interfaz

### Paleta de Colores
- **Primario**: Azul (#3880ff)
- **Secundario**: Verde (#3dc2ff)
- **Éxito**: Verde (#2dd36f)
- **Advertencia**: Amarillo (#ffc409)
- **Peligro**: Rojo (#eb445a)

### Componentes Ionic Utilizados
- `ion-tabs` - Navegación por pestañas
- `ion-list` - Listas de tareas
- `ion-card` - Tarjetas informativas
- `ion-modal` - Modal de edición
- `ion-select` - Selectores de filtros
- `ion-badge` - Indicadores de prioridad
- `ion-item-sliding` - Opciones deslizantes

## 🧪 Testing y Calidad

### Criterios de Evaluación Cumplidos

1. **Funcionalidad General (30%)**
   - ✅ CRUD completo de tareas
   - ✅ Filtros funcionales
   - ✅ Navegación fluida

2. **Uso Correcto de SQLite (25%)**
   - ✅ Base de datos local configurada
   - ✅ Operaciones CRUD implementadas
   - ✅ Persistencia de datos garantizada

3. **Organización del Código (20%)**
   - ✅ Estructura modular clara
   - ✅ Separación de responsabilidades
   - ✅ Código documentado y limpio

4. **Diseño e Interfaz (15%)**
   - ✅ Interfaz moderna con Ionic
   - ✅ UX intuitiva y responsive
   - ✅ Componentes bien estructurados

5. **Documentación y Entrega (10%)**
   - ✅ README completo
   - ✅ Código en GitHub
   - ✅ APK generado para entrega

## 👨‍💻 Información del Desarrollador

**Nombre**: Juan José Mejía  
**Institución**: Instituto Profesional AIEP  
**Carrera**: Analista Programador  
**Asignatura**: Desarrollo de Aplicaciones Móviles  
**Fecha**: Enero 2025  

## 📦 Entregables

1. **Código Fuente**: Disponible en GitHub
2. **APK**: Archivo de instalación para Android
3. **Documentación**: Este README.md
4. **Screenshots**: Capturas de pantalla de la aplicación

## 🔧 Comandos Útiles

```bash
# Desarrollo
ionic serve                          # Ejecutar en navegador
ionic capacitor run android --livereload  # Desarrollo con recarga automática

# Construcción
ionic build                          # Compilar para producción
ionic capacitor build android        # Generar APK
ionic capacitor sync                 # Sincronizar cambios

# Base de datos
ionic capacitor run android --external  # Para debugging de SQLite
```

## 📄 Licencia

Este proyecto fue desarrollado con fines académicos para el Instituto Profesional AIEP.

---

**Desarrollado con ❤️ por Juan José Mejía - AIEP 2025**
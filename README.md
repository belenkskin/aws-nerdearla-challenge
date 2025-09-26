# Gestor de Plan de Estudios

Una aplicación web interactiva para gestionar y visualizar el progreso académico de estudiantes universitarios.
## 📝 Prompt Original

Esta aplicación fue generada usando Amazon Q Developer con el siguiente prompt:

```
Crear una solucion donde los estudiantes puedan cargar su plan de estudios y cada una de sus materias. Que permita luego actualizar su progreso(seleccionar una materia y pasarla de pendiente a aprobada), y visualizarlo.
Cada materia tiene nombre, año, requisitos (opcionales) y estado (pendiente por default, o aprovado). Las materias se visualizan como nodos conectados por lineas con las materias de requisitos, ordenadas de izquierda a derecha por año academico.
Cada nodo de materia se visualizara pendiente= color rojo, aprobada= verde.
Mostrar un mensaje de progreso dependiento del porcentaje de completitud 
	•	< 50% → "Dale vos podes!"
	•	50%–74% → "Dale que ya tenes la mitad de la carrera adentro!"
	•	≥ 75% → "Ultimo tiron y ya te recibis!!"
ejemplos:
nombre, estado, requisitos, año
Matematica 1, aprobada,'', 1.
Matematica 2, pendiente, Matematica 1,2
Pensamiento logico, pendiente,'',1
Fisica 1, pendiente, [Matematica 1,Pensamiento logico], 2
En la visualizacion se vera que el nodo de Fisica 1 esta conectado con las materias de 1 año matematica 1 y pensamiento logico
```
## 🚀 Características

- **Gestión de materias**: Agregar, editar y actualizar el estado de las materias
- **Visualización gráfica**: Nodos conectados que muestran dependencias entre materias
- **Progreso visual**: Barra de progreso con mensajes motivacionales
- **Organización temporal**: Materias ordenadas por año académico
- **Persistencia de datos**: Almacenamiento local automático

## 🎯 Funcionalidades

### Gestión de Materias
- Cada materia tiene: nombre, año, requisitos (opcionales) y estado
- Estados: **Pendiente** (rojo) y **Aprobada** (verde)
- Actualización de estado con un click

### Visualización Interactiva
- **Nodos**: Representan materias con colores según su estado
- **Conexiones**: Líneas que muestran dependencias entre materias
- **Organización**: De izquierda a derecha por año académico
- **Interactividad**: Click en nodos para cambiar estado

### Sistema de Progreso
- Cálculo automático del porcentaje de completitud
- Mensajes motivacionales dinámicos:
  - < 50%: "Dale vos podes!"
  - 50%-74%: "Dale que ya tenes la mitad de la carrera adentro!"
  - ≥ 75%: "Ultimo tiron y ya te recibis!!"

## 🛠️ Tecnologías

- **HTML5**: Estructura de la aplicación
- **CSS3**: Estilos modernos con gradientes y animaciones
- **JavaScript ES6**: Lógica de la aplicación y manipulación del DOM
- **SVG**: Visualización gráfica de nodos y conexiones
- **LocalStorage**: Persistencia de datos

## 📁 Estructura del Proyecto

```
nerdearla-challenge/
├── index.html          # Página principal
├── styles.css          # Estilos de la aplicación
├── script.js           # Lógica de la aplicación
└── README.md           # Documentación
```

## 🚀 Instalación y Uso

1. **Clonar o descargar** los archivos del proyecto
2. **Abrir** `index.html` en cualquier navegador web moderno
3. **Usar** la aplicación:
   - Click en "Cargar Ejemplo" para ver datos de prueba
   - Click en "Agregar Materia" para añadir nuevas materias
   - Click en nodos o botones para cambiar estados

## 📊 Ejemplo de Datos

La aplicación incluye un ejemplo precargado:

| Materia | Estado | Requisitos | Año |
|---------|--------|------------|-----|
| Matematica 1 | Aprobada | - | 1 |
| Pensamiento logico | Pendiente | - | 1 |
| Matematica 2 | Pendiente | Matematica 1 | 2 |
| Fisica 1 | Pendiente | Matematica 1, Pensamiento logico | 2 |

## 🎨 Características Visuales

- **Diseño responsivo** que se adapta a diferentes pantallas
- **Colores intuitivos**: Rojo para pendientes, verde para aprobadas
- **Animaciones suaves** en hover y transiciones
- **Interfaz moderna** con gradientes y sombras
- **Tipografía clara** y legible

## 💾 Persistencia

Los datos se guardan automáticamente en el navegador usando LocalStorage, por lo que el progreso se mantiene entre sesiones.

## 🔧 Personalización

El código está estructurado en clases para facilitar la extensión:
- `StudyPlanManager`: Clase principal que maneja toda la lógica
- Métodos separados para visualización, almacenamiento y gestión de datos
- CSS modular con variables fáciles de modificar


## 📱 Compatibilidad

- Navegadores modernos (Chrome, Firefox, Safari, Edge)
- Dispositivos móviles y tablets
- No requiere conexión a internet después de la carga inicial

## Conversacion con Amazon Q
<img width="1299" height="962" alt="image" src="https://github.com/user-attachments/assets/09ed287e-873e-4436-b925-782272337c9d" />
<img width="1299" height="962" alt="image" src="https://github.com/user-attachments/assets/e1df6914-3c95-43c6-8382-d566d285194a" />
<img width="1299" height="962" alt="image" src="https://github.com/user-attachments/assets/e342c778-909c-434d-b061-510a5ddb4ded" />



# 📋 Gestor de Tareas

Aplicación web desarrollada con **React (Front-End)** y **Spring Boot (Back-End)** que permite **gestionar tareas de manera eficiente**, ofreciendo una interfaz limpia, moderna y fácil de usar.  
Su objetivo es brindar una herramienta práctica para **organizar actividades personales o laborales**, priorizar pendientes y visualizar su progreso en tiempo real.

---

##  Descripción General

El **Gestor de Tareas** permite registrar y visualizar tareas con información clave como:

- 📝 **Título y descripción** de la tarea  
- ⚙️ **Estado** (Pendiente, En progreso o Completada)  
- 🚦 **Prioridad** (Baja, Media o Alta)  
- 🕓 **Fecha de creación** generada automáticamente  
- 📅 **Fecha de vencimiento** ingresada manualmente por el usuario  

El sistema fue diseñado con un enfoque **minimalista y funcional**, destacando los elementos importantes mediante **Bootstrap** para ofrecer una experiencia visual sobria, pero con toques coloridos que mejoran la lectura y organización de la información.

---

##  Funcionamiento del Sistema

1. El usuario llena el formulario con los datos de la tarea.  
2. Al presionar **“Agregar Tarea”**, los datos se envían al **servidor** mediante una solicitud `POST` a la API REST.  
3. El **back-end (Spring Boot)** valida y guarda la tarea en la base de datos **MySQL**.  
4. La aplicación actualiza automáticamente la **tabla principal**, mostrando la nueva tarea con su respectiva fecha de creación.  
5. Cada tarea puede ser visualizada junto con su **estado y prioridad**, facilitando el seguimiento de las actividades.

---

## 🖥️ Tecnologías Utilizadas

| Componente | Tecnología |
|-------------|-------------|
| **Frontend** | React, Bootstrap 5 |
| **Backend** | Spring Boot |
| **Base de datos** | MySQL |
| **Comunicación** | API REST (Fetch API) |
| **Lenguajes** | JavaScript, Java |

---

##  Objetivo del Proyecto

El propósito principal de este proyecto es **optimizar la gestión del tiempo y las tareas** mediante una aplicación intuitiva que centraliza la información en una sola vista.  
Está pensada tanto para **usuarios individuales** como para **equipos pequeños** que buscan mantener un registro claro de su flujo de trabajo sin depender de herramientas complejas.

---

##  Características Principales

✅ Interfaz moderna y responsiva  
✅ Categorización por prioridad y estado  
✅ Fechas automáticas de creación  
✅ Registro rápido y eficiente de tareas  
✅ Código modular y mantenible  
✅ Compatible con navegadores modernos  

---
## Imagenes 
<img width="1366" height="768" alt="image" src="https://github.com/user-attachments/assets/7084b03e-0829-492e-85eb-5c5928b10b19" />


Este proyecto está estructurado para:

Angular 21

TailwindCSS

GSAP

Arquitectura organizada por feature

Mobile-first

Datos manejados en arrays locales

📱 Restaurant Mobile Menu – Angular 21
📌 Descripción

Aplicación frontend desarrollada en Angular 21 que simula una carta digital de restaurante optimizada para dispositivos móviles.

El proyecto está diseñado bajo arquitectura modular por feature, utilizando:

Angular 21 (Standalone Components)

TailwindCSS (Mobile First)

GSAP (Animaciones suaves)

Datos mockeados mediante arrays locales

No incluye backend. La información de los productos es gestionada localmente mediante estructuras tipadas.
🎯 Objetivo del Proyecto

Construir una carta digital:

Optimizada para celulares

Diseño tipo revista vertical

Animaciones suaves

Fácil de escalar hacia backend futuro

Lista para convertirse en PWA

📂 Estructura del Proyecto
src/
 ├── app/
 │   ├── core/
 │   │     └── (servicios globales futuros)
 │   │
 │   ├── shared/
 │   │     ├── components/
 │   │     └── interfaces/
 │   │
 │   ├── features/
 │   │     └── menu/
 │   │           ├── components/
 │   │           │     └── menu-card/
 │   │           │
 │   │           ├── pages/
 │   │           │     └── menu-page/
 │   │           │
 │   │           ├── models/
 │   │           │     └── menu-item.model.ts
 │   │           │
 │   │           └── data/
 │   │                 └── menu.data.ts
 │   │
 │   └── app.config.ts
 │
 └── assets/
       └── images/

📦 Modelo de Datos

Archivo:
features/menu/models/menu-item.model.ts

export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  isPopular?: boolean;
}

📊 Datos Mock

Archivo:

features/menu/data/menu.data.ts

Contiene un array tipado con todos los productos del restaurante.

Ejemplo:

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 1,
    name: 'Pizza Amazónica',
    description: 'Queso, jamón, chorizo y salsa especial',
    price: 32,
    image: 'assets/images/pizza1.jpg',
    category: 'Pizzas',
    isPopular: true
  }
];

🎨 Diseño Mobile-First

Principios aplicados:

Tamaño mínimo de texto: 16px

Botones grandes y táctiles

Bordes redondeados (rounded-2xl)

Espaciado generoso

Scroll vertical optimizado

Sin dependencia de hover

✨ Animaciones con GSAP

Se utiliza GSAP para:

Animación de entrada de tarjetas

Fade-in suave

Animaciones por categoría

Posible integración futura con ScrollTrigger

Instalación:
npm install gsap

Uso recomendado:

Ejecutar animaciones en ngAfterViewInit

Usar stagger para animaciones progresivas

Evitar animaciones pesadas que afecten rendimiento móvil

📱 Optimización para Restaurante Real

Recomendaciones:

Imágenes comprimidas (WebP recomendado)

Lazy loading de imágenes

Tamaño máximo por imagen: 150kb

Evitar librerías innecesarias

Tiempo de carga objetivo: < 2 segundos
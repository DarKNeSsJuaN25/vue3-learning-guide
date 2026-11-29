# Vue 3 Learning Guide

Proyecto educativo creado con Vue 3.5, Vite y TypeScript para practicar Composition API, props, emits, computed y comunicación simulada con una API falsa.

## Requisitos

- Node.js 18 o superior
- npm

## Ejecutar el proyecto

```bash
npm install
npm run dev
```

Abre la URL que muestre Vite, normalmente `http://localhost:5173`.

## Scripts disponibles

```bash
npm run dev
npm run build
npm run preview
npm run type-check
```

## Conceptos demostrados

- `ref` y `reactive` para manejar estado.
- `computed` para crear valores derivados con caché reactiva.
- Props declaradas con el runtime object sintaxis de Vue.
- Emits declarados con el runtime array sintaxis de Vue.
- PropType para tipar arrays de objetos en props runtime.
- Comunicación padre/hijo mediante props y eventos.
- Estados de carga y error simulados con promesas y `setTimeout`.

## Estructura

```text
src/
├── components/
│   └── CompanyTable.vue
├── services/
│   └── companyApi.ts
├── types/
│   └── Company.ts
├── App.vue
└── main.ts
```

El componente padre `App.vue` consume la API falsa y coordina las operaciones. `CompanyTable.vue` solamente presenta datos y emite acciones al padre.

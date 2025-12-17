# PostsApp - Prueba Técnica Frontend

Una aplicación frontend moderna construida con React + Vite + TypeScript que consume la API de JSONPlaceholder para listar, visualizar y gestionar posts.

## 🚀 Demo

La aplicación permite:
- Ver un listado de posts con información del autor
- Buscar posts por título o contenido
- Ver el detalle de cada post con sus comentarios
- Navegación fluida con estados de carga, error y vacío

## 🛠 Stack Técnico

- **Framework**: React 19 + Vite + SWC
- **Lenguaje**: TypeScript
- **Estado Global**: Zustand
- **Routing**: React Router DOM v7
- **Estilos**: CSS Modules + Variables CSS (Design Tokens)
- **Testing**: Vitest + React Testing Library
- **API**: JSONPlaceholder (REST API pública)

## 📦 Instalación

\`\`\`bash
# Clonar el repositorio
git clone https://github.com/SEGACO4356/PostsApp 

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
\`\`\`

## 🔧 Scripts Disponibles

| Comando | Descripción |
|---------|-------------|
| \`npm run dev\` | Inicia el servidor de desarrollo |
| \`npm run build\` | Compila la aplicación para producción |
| \`npm run preview\` | Preview de la build de producción |
| \`npm run lint\` | Ejecuta ESLint |
| \`npm run test\` | Ejecuta tests en modo watch |
| \`npm run test:run\` | Ejecuta tests una vez |
| \`npm run test:coverage\` | Ejecuta tests con reporte de cobertura |

## 🏗 Arquitectura

\`\`\`
src/
├── components/
│   ├── features/        # Componentes específicos de cada feature
│   │   └── Posts/       # Feature de Posts
│   │       ├── PostCard/
│   │       ├── PostDetail/
│   │       └── PostList/
│   ├── layout/          # Componentes de layout
│   │   └── Layout/
│   └── ui/              # Componentes UI reutilizables
│       ├── Card/
│       ├── EmptyState/
│       ├── ErrorMessage/
│       ├── SearchInput/
│       └── Spinner/
├── config/              # Configuración de la app
├── pages/               # Páginas/Vistas
├── router/              # Configuración de rutas
├── services/            # Servicios para llamadas API
├── store/               # Estado global (Zustand)
├── test/                # Utilidades de testing
└── types/               # Tipos TypeScript
\`\`\`

## 📐 Decisiones Técnicas

### ¿Por qué Zustand en lugar de Redux/Context?
- **Simplicidad**: API minimalista sin boilerplate
- **Performance**: Re-renders selectivos por defecto
- **Bundle size**: ~2KB vs ~7KB de Redux Toolkit
- **TypeScript**: Excelente soporte de tipos

### ¿Por qué CSS Modules?
- **Scoping automático**: Sin conflictos de nombres
- **Sin dependencias extra**: Soportado nativamente por Vite
- **Performance**: CSS puro, sin runtime JS
- **Design Tokens**: Variables CSS para consistencia

### ¿Por qué estructura Feature-Based?
- **Escalabilidad**: Fácil agregar nuevas features
- **Colocación**: Componentes relacionados juntos
- **Mantenibilidad**: Menos acoplamiento entre módulos

### Performance
- **Lazy Loading**: Páginas cargadas bajo demanda
- **Memoización**: \`memo()\` en componentes que reciben props
- **Evitar re-renders**: Zustand selectors específicos
- **Caching**: Los usuarios se cachean para evitar refetch

### Accesibilidad
- **Skip link**: Para saltar al contenido principal
- **ARIA labels**: En todos los elementos interactivos
- **Roles semánticos**: \`role="list"\`, \`role="alert"\`, etc.
- **Navegación por teclado**: Todos los cards son navegables
- **Reduced motion**: Respeta preferencias del usuario

## 🧪 Testing

La aplicación incluye tests unitarios y de integración:

- **Componentes UI**: Tests de renderizado y comportamiento
- **Store**: Tests de acciones y estado
- **Cobertura**: Componentes críticos cubiertos

\`\`\`bash
# Ejecutar tests
npm run test

# Ver cobertura
npm run test:coverage
\`\`\`

## 🔮 Mejoras Futuras (con más tiempo)

1. **React Query**: Para mejor manejo de cache y estados de servidor
2. **Paginación/Infinite Scroll**: Para listas grandes
3. **E2E Tests**: Con Playwright o Cypress
4. **PWA**: Service worker para offline support
5. **i18n**: Internacionalización
6. **Storybook**: Documentación de componentes
7. **CI/CD**: Pipeline de despliegue automático
8. **Error Boundary**: Manejo global de errores
9. **Skeleton Loaders**: Mejor UX durante carga
10. **Optimistic Updates**: Para operaciones de escritura

## 📝 API Utilizada

[JSONPlaceholder](https://jsonplaceholder.typicode.com/)

- \`GET /posts\` - Lista de posts
- \`GET /posts/:id\` - Detalle de post
- \`GET /users\` - Lista de usuarios
- \`GET /comments?postId=:id\` - Comentarios de un post

## 👤 Autor

Desarrollado como prueba técnica para ClicOH.

---

## 📄 Licencia

Este proyecto es solo para fines de evaluación técnica.

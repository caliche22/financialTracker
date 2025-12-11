# Personal Finance Tracker 💰

Una aplicación web moderna para gestionar tus finanzas personales, construida con React, TypeScript y Vite.

## 📋 Descripción del Proyecto

**Personal Finance Tracker** es una aplicación frontend desarrollada en **React** que permite a los usuarios gestionar sus ingresos y gastos de manera eficiente. La aplicación cuenta con un diseño completamente **responsive** que se adapta a dispositivos móviles, tablets y escritorio.

### Arquitectura del Proyecto

Este es un proyecto **frontend-only** donde el backend está actualmente **mockeado** (simulado) para permitir el desarrollo y pruebas sin dependencias externas. 

- **Frontend**: React 19 + TypeScript + Vite
- **Backend**: Mock API (datos simulados en memoria)
- **Diseño**: Responsive design con CSS vanilla

#### 🔌 Servicios y Backend Futuro

La carpeta `src/services/` contiene la capa de servicios que actualmente utiliza datos mockeados:

```
src/services/
├── authApi.ts          # Servicios de autenticación (mockeado)
└── transaccionApi.ts   # Servicios de transacciones (mockeado)
```

**Cuando se integre un backend real**, solo será necesario:
1. Actualizar las funciones en `authApi.ts` y `transaccionApi.ts`
2. Reemplazar las respuestas mockeadas con llamadas HTTP reales (fetch/axios)
3. Configurar la URL base del backend

**No se requieren cambios** en componentes, contextos ni lógica de negocio.

## ✨ Características

- ✅ **Autenticación**: Sistema de login con manejo de sesión
- ✅ **Gestión de Transacciones**: Crear, editar y eliminar ingresos/gastos
- ✅ **Dashboard Interactivo**: Visualización de resumen financiero
- ✅ **Filtros y Ordenamiento**: Filtrar por tipo y ordenar por fecha
- ✅ **Estados de Carga**: Feedback visual para todas las operaciones
- ✅ **Diseño Responsive**: Optimizado para móvil, tablet y desktop
- ✅ **Validación de Formularios**: Con React Hook Form + Zod
- ✅ **Gestión de Estado**: Context API + useReducer

## 🚀 Tecnologías Utilizadas

### Core
- **React 19.2** - Biblioteca UI
- **TypeScript 5.9** - Tipado estático
- **Vite 7.2** - Build tool y dev server

### Librerías  
- **React Router DOM 7.10** - Navegación
- **React Hook Form 7.68** - Manejo de formularios
- **Zod 4.1** - Validación de esquemas

### Desarrollo
- **ESLint** - Linting de código
- **TypeScript ESLint** - Reglas específicas para TS

## 📦 Instalación y Configuración

### Prerequisitos

- Node.js v18+ 
- npm o yarn

### Pasos de Instalación

1. **Clonar el repositorio**
   ```bash
   git clone <repository-url>
   cd personal-finance-tracker
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Ejecutar en modo desarrollo**
   ```bash
   npm run dev
   ```

   La aplicación estará disponible en: `http://localhost:5173`

4. **Construir para producción**
   ```bash
   npm run build
   ```

5. **Previsualizar build de producción**
   ```bash
   npm run preview
   ```

## 🔐 Usuarios de Prueba

El sistema actualmente usa **autenticación mockeada**. Puedes usar cualquiera de estos usuarios:

| Email | Contraseña | Descripción |
|-------|------------|-------------|
| `demo@finance.com` | Cualquiera | Usuario de demostración |
| `test@example.com` | Cualquiera | Usuario de prueba |
| `user@test.com` | Cualquiera | Usuario genérico |

> **Nota**: El sistema está configurado para aceptar **cualquier contraseña** ya que es un mock. En producción con backend real, se validarían credenciales reales.

## 📁 Estructura del Proyecto

```
personal-finance-tracker/
├── src/
│   ├── components/          # Componentes reutilizables
│   │   └── transaccions/    # Componentes de transacciones
│   ├── pages/               # Páginas de la aplicación
│   │   ├── dashboardPage.tsx
│   │   └── logingPage.tsx
│   ├── services/            # ⚡ Capa de servicios (API Mock)
│   │   ├── authApi.ts      # Autenticación
│   │   └── transaccionApi.ts # Transacciones
│   ├── store/               # Gestión de estado global
│   │   ├── auth/           # Context y reducer de autenticación
│   │   └── transaction/    # Context y reducer de transacciones
│   ├── types/               # Definiciones de tipos TypeScript
│   ├── routes/              # Configuración de rutas
│   ├── App.tsx             # Componente raíz
│   ├── main.tsx            # Punto de entrada
│   └── index.css           # Estilos globales
├── public/                  # Archivos estáticos
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 🎨 Características de Diseño

### Responsive Design

La aplicación se adapta perfectamente a tres breakpoints:

- **Móvil** (< 640px): Layout vertical, tarjetas de transacciones
- **Tablet** (640px - 1024px): Layout híbrido
- **Desktop** (> 1024px): Tabla completa, máximo aprovechamiento del espacio

### Estados de la UI

- **Loading**: Spinner animado con mensaje
- **Error**: Mensaje de error con botón de reintentar
- **Empty**: Estado vacío con CTA para agregar datos
- **Filtered Empty**: Diferenciación cuando hay datos pero el filtro no muestra resultados
- **Success**: Visualización de datos en tabla/tarjetas

## 🧪 Testing

Este proyecto incluye una suite completa de pruebas unitarias con Jest y React Testing Library.

### Ejecutar Tests

```bash
# Ejecutar todos los tests
npm test

# Ejecutar tests con coverage
npm run test:coverage

# Ejecutar tests en modo watch
npm run test:watch
```

### Coverage Actual

La suite de tests actual cubre:

| Component | Coverage | Estado |
|-----------|----------|--------|
| **Services** | 100% | ✅ Complete |
| `authApi.ts` | 100% | ✅ |
| `transaccionApi.ts` | 100% | ✅ |
| **Reducers** | 100% | ✅ Complete |
| `authReducer.ts` | 100% | ✅ |
| `transaccionReducer.ts` | 100% | ✅ |  
| **Context** | ~67-76% | ✅ Bueno |
| `authContext.tsx` | 71% | ✅ |
| `transaccionContext.tsx` | 67% | ⚠️ |
| **Components** | ~56-92% | ✅ Bueno |
| `TransactionForm` | 92% | ✅ |
| `DashboardPage` | 68% | ⚠️ |
| `LoginPage` | 56% | ✅ |

**Coverage Global**: ~72% (Target: 60%+) ✅

### Tests Implementados

#### Services (100% Coverage) ✅
- ✅ Login con credenciales válidas
- ✅ Rechazo con credenciales inválidas
- ✅ CRUD completo de transacciones
- ✅ Validación de errores
- ✅ Delays simulados

#### Reducers (100% Coverage) ✅
- ✅ Todos los action types cubiertos
- ✅ Estados iniciales
- ✅ Transformaciones de estado
- ✅ Casos edge

#### Components (Parcial)
- ✅ LoginPage: renderizado básico y interacciones
- ⚠️ DashboardPage: pendiente
- ⚠️ TransactionForm: pendiente

### Próximos Pasos para Alcanzar 80%

Para completar el objetivo de 80% de coverage, se necesita:

1. **Tests de Context Providers** (~20% adicional)
   - Agregar tests para `TransactionsProvider`
   - Tests de integración entre providers
   
2. **Tests de Componentes** (~25% adicional)
   - `DashboardPage`: estados de loading, empty, error
   - `TransactionForm`: validación y submit
   - Componentes de UI (SummaryCard, TransactionCard)

3. **Tests de Rutas**
   - `appRouter.tsx`
   - `protectedRoute.tsx`

**Estimación**: 2-3 horas adicionales de trabajo para alcanzar 80% coverage.

## 🛠️ Scripts Disponibles

```bash
npm run dev          # Servidor de desarrollo
npm run build        # Build de producción
npm run preview      # Preview del build
npm run lint         # Ejecutar ESLint
npm test             # Ejecutar tests unitarios
npm run test:coverage # Coverage report
```

## 🔄 Flujo de Datos

```
Usuario → Componente → Context (useAuth/useTransactions)
                           ↓
                        Reducer
                           ↓
                     Services (API Mock)
                           ↓
                      Estado Global
                           ↓
                    Re-render componentes
```

## 🚧 Roadmap Futuro

- [ ] Integración con backend real
- [ ] Gráficos y visualizaciones
- [ ] Exportación de datos (CSV, PDF)
- [ ] Categorías personalizadas
- [ ] Multi-moneda
- [ ] Modo oscuro
- [ ] PWA (Progressive Web App)

## 🤝 Contribución

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Notas Técnicas

### ¿Por qué Mock API?

El uso de APIs mockeadas permite:
- Desarrollo independiente del backend
- Pruebas sin dependencias externas
- Prototipado rápido
- Testing más sencillo
- Demos y presentaciones sin infraestructura

### Migración a Backend Real

Para migrar a un backend real, actualizar en `src/services/`:

```typescript
// Antes (Mock)
export const getTransactions = async (): Promise<Transaction[]> => {
    return Promise.resolve(mockTransactions);
};

// Después (Backend Real)
export const getTransactions = async (): Promise<Transaction[]> => {
    const response = await fetch('https://api.example.com/transactions', {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    return await response.json();
};
```

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 👨‍💻 Autor

Desarrollado con ❤️ usando React + TypeScript

---

**¿Preguntas o sugerencias?** No dudes en abrir un issue o contactar al equipo de desarrollo.

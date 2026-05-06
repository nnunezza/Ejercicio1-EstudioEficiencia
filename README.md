# PokéAPI Vue App - Listado y Detalles de Pokémon

Aplicación web interactiva que consume datos de la **PokéAPI** para mostrar un listado de Pokémon con paginación y una página de detalle completa de cada Pokémon.

## 📋 Características

✅ **Listado paginado** - Visualización de Pokémon con 20 items por página  
✅ **Página de detalle** - Información completa (nombre, ID, sprite, tipos, altura, peso)  
✅ **Manejo de estados** - Loading, error con reintento, y estado vacío  
✅ **Gestión de errores** - Manejo de timeouts, desconexiones y fallos de API  
✅ **Paginación robusta** - Navegación entre páginas (mínimo 3 páginas)  
✅ **Type Safety** - Código completamente tipado con TypeScript  
✅ **Responsive** - Interfaz adaptable a diferentes tamaños de pantalla  

## 🛠️ Stack Técnico

| Componente | Versión | Propósito |
|-----------|---------|----------|
| **Vue** | 3.5.32 | Framework UI |
| **TypeScript** | 6.0.0 | Type safety |
| **Pinia** | 3.0.4 | State management |
| **Vue Router** | 5.0.6 | Routing y navegación |
| **Axios** | 1.15.2 | Cliente HTTP |
| **Vite** | 8.0.8 | Build tool y dev server |

## 📦 Requisitos Previos

- **Node.js**: v20.19.0 o superior / v22.12.0 o superior
- **npm**: v10+ (incluido con Node.js)

## 🚀 Setup e Instalación

### 1. Clonar el repositorio
```bash
git clone https://github.com/tu-usuario/Ejercicio1-EstudioEficiencia.git
cd Ejercicio1-EstudioEficiencia
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Iniciar servidor de desarrollo
```bash
npm run dev
```

La aplicación estará disponible en: `http://localhost:5173` (por defecto)

### 4. Compilar para producción
```bash
npm run build
```

Los archivos compilados estarán en la carpeta `dist/`.

### 5. Vista previa de producción
```bash
npm run preview
```

## 🏗️ Estructura del Proyecto

```
src/
├── components/              # Componentes reutilizables
│   ├── PokemonList.vue     # Contenedor del listado
│   ├── PokemonCard.vue     # Tarjeta individual de Pokémon
│   └── PaginationControls.vue  # Controles de paginación
├── views/                   # Páginas/Vistas
│   ├── ListView.vue        # Página de listado
│   └── DetailView.vue      # Página de detalle
├── services/               # Lógica de API
│   └── pokemonService.ts   # Llamadas HTTP a PokéAPI
├── stores/                 # State management (Pinia)
│   └── pokemonStore.ts     # Store centralizado
├── types/                  # Definiciones de tipos TypeScript
│   └── pokemon.ts          # Interfaces de datos
├── router/                 # Configuración de rutas
│   └── index.ts            # Definición de rutas
├── assets/                 # Estilos globales
└── App.vue                 # Componente raíz
```

## 🔧 Decisiones Técnicas

### 1. **Pinia para State Management**
- **Razón**: Store centralizado para compartir estado entre componentes
- **Beneficio**: Control predictible del estado loading/error, evita prop drilling
- **Implementación**: `pokemonStore.ts` gestiona pokemons, página actual, errores y estados

### 2. **Axios con Timeout Configurado**
- **Razón**: Manejo robusto de errores de red
- **Timeout**: 10 segundos por defecto
- **Ventaja**: Detecta conexiones lentas y desconexiones automáticamente
- **Errores manejados**:
  - Timeout (`ECONNABORTED`)
  - Sin conexión (`!error.response`)
  - Pokémon no encontrado (404 en detalle)

### 3. **IDs Derivados del Offset**
```typescript
// En lugar de usar un array secundario, calculamos los IDs
id: currentOffset.value + index + 1
```
- **Ventaja**: No requiere llamadas extras a la API
- **Precisión**: Los IDs coinciden con el orden de PokéAPI (1-indexed)

### 4. **TypeScript Estricto**
- **Tipos completos**: `Pokemon`, `PokemonDetail`, `LoadingState`, `PokemonListResponse`
- **Beneficio**: Errores detectados en tiempo de compilación
- **Seguridad**: Autocomplete en IDE y prevención de bugs

### 5. **Vue Router para Navegación**
- **Rutas**:
  - `/` → Listado de Pokémon
  - `/detail/:id` → Página de detalle del Pokémon
- **Ventaja**: URLs shareable y navegación con historial

### 6. **Fallback para Sprites**
```typescript
onSpriteError(event) {
  img.src = 'data:image/svg+xml,...' // Imagen SVG placeholder
}
```
- **Razón**: No todos los Pokémon tienen sprites disponibles
- **UX**: Muestra placeholder elegante en lugar de imagen rota

### 7. **Paginación con Límite Fijo**
- **Límite**: 20 Pokémon por página
- **Ventaja**: Equilibrio entre rendimiento y cantidad de datos
- **Cálculo**: `totalPages = Math.ceil(totalCount / 20)`

## 🎯 Flujo de la Aplicación

### Listado (ListView)
```
Carga inicial
    ↓
state = 'loading' → Spinner
    ↓
fetchPokemons() → PokéAPI (/pokemon?limit=20&offset=X)
    ↓
✓ Éxito → state = 'idle' → Mostrar Pokémon
✗ Error → state = 'error' → Mostrar error con botón reintentar
```

### Detalle (DetailView)
```
Click en Pokémon
    ↓
Navegar a /detail/:id
    ↓
state = 'loading' → Spinner
    ↓
fetchDetail(id) → PokéAPI (/pokemon/:id)
    ↓
✓ Éxito → Mostrar datos completos
✗ Error → Mostrar error con reintento
```

### Paginación
```
Botón "Siguiente/Anterior"
    ↓
nextPage() / prevPage()
    ↓
Validar límites (canNextPage, canPrevPage)
    ↓
currentPage++ / currentPage--
    ↓
fetchPokemons() con nuevo offset
```

## 📊 Ejemplos de Uso

### Fetching del Listado
```typescript
const store = usePokemonStore();

// Cargar primera página
await store.fetchPokemons();

// Ir a siguiente página
store.nextPage();

// Ir a página específica
store.goToPage(2);
```

### Fetching del Detalle
```typescript
// Cargar detalle de Pokémon con ID 25 (Pikachu)
await store.fetchDetail(25);

// Acceder a los datos
console.log(store.currentDetail.name);     // "pikachu"
console.log(store.currentDetail.height);   // 4
console.log(store.currentDetail.weight);   // 60
```

## ⚙️ Configuración de API

### Endpoint Base
```
https://pokeapi.co/api/v2
```

### Endpoints Utilizados

#### Listado de Pokémon
```
GET /pokemon?limit=20&offset=0
```
Respuesta:
```json
{
  "count": 1302,
  "next": "...",
  "previous": null,
  "results": [
    {
      "name": "bulbasaur",
      "url": "https://pokeapi.co/api/v2/pokemon/1/"
    }
  ]
}
```

#### Detalle de Pokémon
```
GET /pokemon/:id
```
Respuesta:
```json
{
  "id": 1,
  "name": "bulbasaur",
  "sprites": {
    "front_default": "https://raw.githubusercontent.com/..."
  },
  "types": [
    {
      "type": {
        "name": "grass"
      }
    }
  ],
  "height": 7,
  "weight": 69
}
```

## 🔴 Limitaciones Documentadas

### 1. **Límite de Resultados por Página**
- **Actual**: 20 Pokémon por página
- **Razón**: Rendimiento y UX
- **No configurable**: Valor hardcoded en `pokemonService.ts`
- **Solución futura**: Hacer configurable vía store o componente

### 2. **IDs Derivados del Offset**
- **Situación**: Los IDs no coinciden exactamente con la API en todas las paginaciones
- **Causa**: PokéAPI usa índices 0-based, mostramos 1-based
- **Impacto**: Leve, pero conforme para usuarios familiarizados con Pokédex
- **Nota**: Los datos oficiales del Pokémon (desde `/pokemon/:id`) son correctos

### 3. **Sprites Limitados**
- **Problema**: Algunos Pokémon antiguos o miticos no tienen `front_default`
- **Solución**: Fallback a SVG placeholder
- **Mejora futura**: Usar sprite alternativo o mostrar múltiples versiones

### 4. **Timeout Global de 10 Segundos**
- **Aplicable a**: Todas las solicitudes HTTP
- **Limitación**: No diferencia entre listado y detalle
- **Escenario problema**: Conexión muy lenta
- **Mejora futura**: Timeouts específicos por tipo de request

### 5. **Sin Caché Local**
- **Actual**: Cada navegación recarga datos del servidor
- **Limitación**: Mayor consumo de datos y latencia
- **Potencial mejora**: Implementar caché con `IndexedDB` o `LocalStorage`

### 6. **Búsqueda/Filtrado**
- **No implementado**: Solo navegación por paginación
- **Razón**: Fuera del scope del ejercicio
- **Mejora futura**: Agregar filtro por nombre o tipo

### 7. **Información Limitada en Listado**
- **Mostrado**: Nombre, imagen, ID
- **Disponible en API**: Imagen, nombre, URL
- **No utilizado**: Tipos (requeriría fetch adicional)
- **Razón**: Optimización de performance

## 🧪 Pruebas Manuales Sugeridas

### Caso 1: Flujo Normal
1. Abrir aplicación → Esperar a que cargue listado
2. Ver 20 Pokémon con imagen y nombre
3. Hacer clic en un Pokémon → Ir a detalle
4. Verificar nombre, tipos, altura, peso y sprite
5. Volver al listado → Datos deben estar intactos

### Caso 2: Paginación (Mínimo 3 páginas)
1. En el listado, hacer clic en "Siguiente"
2. Verificar que se carguen nuevos Pokémon (offset correcto)
3. Hacer clic en "Anterior" → Volver a página anterior
4. Ir a página 1, 2 y 3 directamente

### Caso 3: Error y Reintento
1. **Simular error**:
   - Abrir DevTools (F12) → Network
   - Activar "Offline" modo avión
2. **En listado**:
   - Hacer clic en "Siguiente" → Error
   - Botón "Reintentar" debe estar visible
   - Desactivar modo avión
   - Hacer clic "Reintentar" → Datos cargan correctamente
3. **En detalle**:
   - Navegar a detalle con modo avión activo
   - Ver error con opción de reintento
   - Desactivar modo avión y reintentar

### Caso 4: Timeout
1. Abrir DevTools → Network → Throttling "Offline"
2. Cambiar límite en `pokemonService.ts` a 1 segundo
3. Hacer clic en "Siguiente" → Debe fallar por timeout
4. Mensaje debe indicar "La solicitud tardó demasiado"

### Caso 5: Pokémon sin Sprite
1. Intentar encontrar un Pokémon sin `front_default`
2. Debe mostrar placeholder SVG gris
3. No debe haber imagen rota

## 🌐 Endpoints de Ejemplo

### Listar Pokémon (Página 1)
```
https://pokeapi.co/api/v2/pokemon?limit=20&offset=0
```

### Listar Pokémon (Página 2)
```
https://pokeapi.co/api/v2/pokemon?limit=20&offset=20
```

### Detalle de Pikachu
```
https://pokeapi.co/api/v2/pokemon/25
```

## 🚨 Manejo de Errores

La aplicación maneja estos escenarios:

| Escenario | Código | Mensaje |
|-----------|--------|---------|
| Timeout | `ECONNABORTED` | "La solicitud tardó demasiado. Verifica tu conexión." |
| Sin conexión | `!error.response` | "No hay conexión a internet. Verifica tu conexión y reintentar." |
| Pokémon no encontrado | `404` | "Pokémon no encontrado." |
| Error desconocido | `any` | "Error desconocido" / "Error al cargar detalle" |

Todos los errores permiten reintentar mediante botón visible en la UI.

## 📝 Notas Adicionales

- **API Gratuita**: PokéAPI no requiere autenticación
- **CORS**: Habilitado en PokéAPI para navegadores
- **Actualización de Datos**: PokéAPI se actualiza continuamente
- **Total Pokémon**: ~1,302 (varía con nuevas generaciones)

## 📄 Licencia

Este proyecto es parte de un ejercicio educativo.


---

**Última actualización**: Mayo 2026

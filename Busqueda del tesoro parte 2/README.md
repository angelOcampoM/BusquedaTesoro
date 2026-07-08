# Búsqueda del Tesoro — Microfrontends

Proyecto demo de microfrontends con dos enfoques: **Module Federation (runtime)** y **Workspaces (build-time)**.

---

## Incidencias corregidas

### 01-runtime-module-federation

| # | Archivo | Línea | Bug | Solución |
|---|---------|-------|-----|----------|
| 1 | `apps/webshell/vite.config.ts` | 12 | URL del `remoteEntry.js` sin prefijo `/assets/` | `http://localhost:5001/remoteEntry.js` → `http://localhost:5001/assets/remoteEntry.js` |
| 2 | `commons/src/store/createMemoryStore.ts` | 38-44 | `update()` mutaba el array in‑place (`items[index] = updated`) impidiendo que React detectase el cambio | `items = items.map(...)` creando una nueva referencia |
| 3 | `apps/pets-front/src/PetsModule.tsx` | 24 | Búsqueda con `.startsWith(q)` en vez de `.includes(q)` | Solo coincidía por prefijo, no por substring |
| 4 | `apps/webshell/remotes.d.ts` | — | El archivo estaba fuera de `src/`, el `tsconfig` no lo incluía → error `TS2307` | Movido a `apps/webshell/src/remotes.d.ts` |

### 02-buildtime-workspaces

| # | Archivo | Línea | Bug | Solución |
|---|---------|-------|-----|----------|
| 5 | `apps/pets-front/src/petsStore.ts` | 5 | Seed data de "Luna" con `breed: ''` (vacío), inconsistente con runtime | `breed: ''` → `breed: 'Labrador'` |

---

## Cómo ejecutar

### Requisitos

- Node.js >= 18
- npm >= 9

### 01 — Module Federation (runtime)

```bash
cd "01-runtime-module-federation"
npm install

# Opción 1: todo en uno (build + preview)
npm run start:federated
# pets-front → http://localhost:5001
# webshell   → http://localhost:5000

# Opción 2: desarrollo (dos terminales)
npm run dev:front    # pets-front en :5001
npm run dev:shell    # webshell   en :5000
```

### 02 — Workspaces (build-time)

```bash
cd "02-buildtime-workspaces"
npm install

# Un solo comando (todo en el mismo bundle)
npm run dev          # webshell en :4000
```

---

## Estructura

```
01-runtime-module-federation/     # Module Federation con @originjs/vite-plugin-federation
  commons/                         #   Librería compartida (temas, tipos, store, UI)
  apps/
    pets-front/                    #   Microfront remoto (expone PetsModule)
    webshell/                      #   Host que consume el remoto
  package.json

02-buildtime-workspaces/          # Composición en build-time con npm workspaces
  commons/                         #   Librería compartida
  apps/
    pets-front/                    #   Paquete del workspace (import normal)
    webshell/                      #   Host que importa el paquete
  package.json
```

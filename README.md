# Fitness Kevin Lovera - FitTrack

Proyecto: `fitness-kevin-lovera-pfy2202`  
Asignatura: Desarrollo Frontend II (PFY2202) · Semana 8

Aplicación React ligera para consultar planes de entrenamiento.

## Instalar y ejecutar
Requiere Node.js 18 o superior.

```bash
npm install
npm run dev
```
Abre http://localhost:5173.

## Pruebas unitarias y cobertura
```bash
npm test
npm run test:coverage
```
Incluye Jest, React Testing Library y MSW para simular REST (`GET /api/workouts`) y GraphQL (`POST /graphql`). Se configura un umbral mínimo del 70% para sentencias, funciones y líneas.

## Pruebas E2E
Con Vite ejecutándose en una terminal, abre otra y ejecuta:
```bash
npm run cypress:run
```
Incluye cuatro flujos: listado, filtro, apertura de detalle y cierre de detalle. Cypress descarga su propio navegador de pruebas; si su descarga falla o tarda, instala el binario con `npx cypress install` cuando la conexión esté estable.

## GitHub
```bash
git init
git add .
git commit -m "Semana 8 - FitTrack"
git branch -M main
git remote add origin https://github.com/Kevinlovera/fitrness-kevin-lovera.git
git push -u origin main
```

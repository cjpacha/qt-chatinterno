# Sitrabot - Asistente Floatante Quito Turismo

Este proyecto consiste en un asistente de escritorio con forma de robot que "vuela" sobre las ventanas de Windows y Mac.

## Estructura
- `electron/`: Código del proceso principal de Electron.
- `src/`: Código del frontend en React.
- `backend/`: Lógica en Python (FastAPI).
- `docs/`: Documentación y planes de tareas.

## Requisitos
- Node.js y npm
- Python 3.9+

## Ejecución en Desarrollo
1.  Asegúrate de tener instaladas las dependencias de Python:
    ```bash
    pip install fastapi uvicorn google-generativeai
    ```
2.  Instala las dependencias de Node:
    ```bash
    npm install
    ```
3.  Inicia la aplicación (Vite + Electron):
    ```bash
    npm run dev
    ```

## Notas
- La ventana es transparente y no tiene bordes.
- Puedes arrastrar al robot haciendo clic sobre él.
- El robot siempre estará por encima de otras ventanas (`alwaysOnTop`).

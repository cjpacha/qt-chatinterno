# Plan de Implementación - Asistente Robot Flotante

## Descripción del Objetivo
Crear un asistente de escritorio para Windows y Mac que aparezca como un "robot mascota" flotante (marca Quito Turismo). La app usa Electron y React para la UI especializada (transparente, forma irregular), Python (FastAPI) para la lógica del backend, y Gemini 1.5 Pro para la inteligencia. El objetivo inmediato es probar el concepto de la figura flotante en el escritorio.

## Revisión del Usuario Requerida
> [!IMPORTANT]
> - **Diseño Visual**: Se necesita una imagen del "robot" para probar. Generaré un placeholder.
> - **Instalación**: Se solicita MSI para Windows.
> - **Documentación**: Se guardarán copias de estos planes en la carpeta `docs/` del proyecto.

## Cambios Propuestos

### Estructura del Proyecto
- root/
    - docs/ (Documentación del proyecto)
    - electron/ (Proceso principal)
    - src/ (React Renderer)
    - backend/ (Python FastAPI)
    - resources/ (Imágenes, assets)

### Frontend (Electron + React)
- **Framework**: Vite + React + Electron
- **Configuración de Ventana**:
    - `transparent: true`
    - `frame: false` (sin marco)
    - `alwaysOnTop: true` (opcional, configurable)
    - `skipTaskbar`: revisar si es necesario ocultarlo de la barra de tareas o usar icono en bandeja.
- **UI**:
    - Contenedor principal que use la forma de la imagen PNG (máscara CSS o transparencia directa).
    - Región arrastrable (`-webkit-app-region: drag`).

### Backend (Python)
- **FastAPI**: Servidor ligero para lógica compleja y llamadas a Gemini.
- **Comunicación**: Electron se comunica con Python vía HTTP (localhost).

### Empaquetado
- **electron-builder**:
    - Configurado para empaquetar el ejecutable de Python (usando PyInstaller posiblemente, o venv empaquetado).

## Plan de Verificación

### Pruebas Automatizadas
- Verificación de compilación: `npm run build`.

### Verificación Manual
- **Visual**: Verificar que la ventana no tenga bordes y parezca un robot flotante.
- **Interacción**: Verificar que se puede arrastrar.
- **Construcción**: Ejecutar el instalador generado en Windows.

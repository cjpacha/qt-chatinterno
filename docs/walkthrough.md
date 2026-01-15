# Walkthrough - Prototipo de Robot Flotante (Sitrabot)

¡El primer paso del plan está completado! Hemos logrado crear la base del asistente "Sitra Bot" que flota en el escritorio.

## Logros
- **Estructura Multi-Tecnología**: Configuración de Electron + React (Frontend) y FastAPI (Backend).
- **Diseño Transparente**: Se configuró la ventana de Electron para ser transparente, sin bordes y que flote sobre otras aplicaciones.
- **Mascota Institucional**: Se generó una imagen 3D premium del robot "Sitrabot" con los colores de Quito Turismo.
- **Interactividad Inicial**: El robot es arrastrable y muestra un globo de texto al pasar el ratón.

## Archivos Clave
- [main.js](file:///c:/desarrollo/qt-chatinterno/electron/main.js): Configuración de la ventana transparente.
- [App.jsx](file:///c:/desarrollo/qt-chatinterno/src/App.jsx): Interfaz del robot.
- [main.py](file:///c:/desarrollo/qt-chatinterno/backend/main.py): Backend para futuras integraciones de IA.
- [robot.png](file:///c:/desarrollo/qt-chatinterno/resources/robot.png): Imagen de la mascota.

## Vista Previa del Robot
![Sitrabot](../resources/robot.png)

## Cómo Probarlo
Para ver al robot en acción, ejecuta los siguientes comandos en tu terminal:

```bash
# 1. Instalar dependencias (si no lo has hecho)
npm install
pip install fastapi uvicorn google-generativeai

# 2. Ejecutar la aplicación
npm run dev
```

> [!TIP]
> Una vez ejecutado, verás al robot en la esquina inferior derecha. ¡Puedes moverlo a donde quieras!

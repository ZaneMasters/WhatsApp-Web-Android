# WA Web Clean (React Native + Expo)

Aplicación móvil minimalista, **100% libre de anuncios y rastreadores**, para usar **WhatsApp Web** en tu celular con diseño adaptativo (Modo Móvil y Modo Escritorio).

## Arquitectura del Proyecto

```text
whatsapp-web-mobile/
├── App.tsx                                 # Punto de entrada y proveedor de SafeArea
├── app.json                                # Configuración de Expo y permisos de Android/iOS
├── eas.json                                # Perfiles para compilar el .apk en la nube
└── src/
    ├── components/
    │   ├── StatusViews.tsx                 # Pantallas de carga y error de red
    │   └── TopToolbar.tsx                  # Barra superior de navegación (Chats / Chat activo / Modo)
    ├── constants/
    │   └── config.ts                       # Constantes de User-Agent, URLs y paleta de colores
    ├── hooks/
    │   └── useWhatsAppWebController.ts     # Lógica de estado, WebView ref y botón físico Atrás
    ├── screens/
    │   └── WhatsAppWebScreen.tsx           # Contenedor principal del WebView persistente
    └── utils/
        └── injectedScripts.ts              # Scripts JS/CSS inyectados para simular PC y vista móvil
```

## Cómo probarla al instante en tu celular (Sin compilar)

1. Instala la app **Expo Go** desde Google Play Store (o App Store).
2. Abre una terminal en la carpeta del proyecto y ejecuta:
   ```bash
   cd E:\Documentos\PROYECTOS\whatsapp-web-mobile
   npm start
   ```
3. Escanea el código QR que aparece en la terminal con **Expo Go** (asegúrate de que tu PC y tu celular estén en la misma red Wi-Fi, o usa `npx expo start --tunnel`).

## Cómo generar tu propio instalador `.apk` (Sin instalar Android Studio)

El proyecto ya incluye [`eas.json`](./eas.json) configurado para generar un archivo `.apk` instalable directamente desde los servidores gratuitos de Expo:

1. Crea una cuenta gratuita en [expo.dev](https://expo.dev) si aún no tienes una.
2. En la terminal, inicia sesión y lanza la compilación:
   ```bash
   npx eas-cli login
   npx eas-cli build -p android --profile preview
   ```
3. Al finalizar, Expo te dará un enlace directo y un código QR para descargar e instalar el `.apk` en tu celular.

# Guía de Instalación — WA Web Clean

Esta guía explica cómo instalar **WA Web Clean** en tu celular Android, cómo generar nuevas versiones cuando hagas cambios en el código y cómo probarla en desarrollo.

---

## 1. Instalar la app en Android (desde GitHub Releases)

> **Enlace permanente:** El instalador `.apk` está publicado en GitHub Releases (no caduca). Una vez instalado, la aplicación queda de forma permanente en tu teléfono.

### Pasos en tu celular Android
1. Desde el navegador de tu celular, descarga el archivo **`.apk`**:
   - **Página del release (última versión):** https://github.com/ZaneMasters/WhatsApp-Web-Android/releases/latest
   - **Descarga directa (`v1.0.0`):** https://github.com/ZaneMasters/WhatsApp-Web-Android/releases/download/v1.0.0/WA-Web-Clean-v1.0.0.apk
2. Toca el archivo `WA-Web-Clean-v1.0.0.apk` descargado (en tus notificaciones o en la carpeta **Descargas**).
3. Si Android muestra una advertencia de seguridad, toca **Configuración** y activa **Permitir desde esta fuente / Instalar apps desconocidas** para tu navegador o gestor de archivos.
4. Vuelve atrás y pulsa **Instalar**.
5. Al abrir **WA Web Clean**, vincula tu cuenta escaneando el código QR desde WhatsApp en tu teléfono principal (**Dispositivos vinculados → Vincular un dispositivo**) o usando **Vincular con número de teléfono**.

### Controles incluidos en la barra superior
- **Chats / Chat:** alterna entre la lista de conversaciones y el chat abierto (el botón físico **Atrás** de Android también regresa a la lista de chats).
- **Ajustado / Scroll ↔** *(visible al abrir un chat en modo móvil)*: alterna entre el chat ajustado al 100% del ancho de la pantalla y un lienzo más amplio con scroll horizontal fluido.
- **Móvil / Modo PC:** cambia entre la vista móvil adaptada y la vista completa de escritorio con zoom libre.
- **↻:** recarga WhatsApp Web sin cerrar tu sesión.

---

## 2. Generar un nuevo `.apk` después de hacer cambios en el código

Cada enlace de EAS Build corresponde a una **foto exacta del código** en el momento en que se compiló:
- Si modificas el código, el enlace anterior **no se actualiza**; debes generar una nueva compilación.
- Cada nueva compilación crea un **enlace nuevo** (con un ID distinto).
- Los enlaces de descarga en Expo **expiran a los 30 días**. Si quieres un enlace permanente para compartir o respaldar el instalador, descarga el `.apk` antes de los 30 días y súbelo a **GitHub Releases** o **Google Drive**.

### Requisitos previos
- Node.js instalado en tu PC.
- Una cuenta gratuita en [expo.dev](https://expo.dev).

### Pasos desde la terminal
1. Abre una terminal en la carpeta del proyecto:
   ```powershell
   cd E:\Documentos\PROYECTOS\whatsapp-web-mobile
   ```
2. Instala dependencias (solo si clonaste el proyecto o agregaste paquetes):
   ```powershell
   npm install
   ```
3. Inicia sesión en Expo (solo la primera vez):
   ```powershell
   npx eas-cli@latest login
   ```
4. Lanza la compilación del nuevo `.apk` en la nube:
   ```powershell
   npx eas-cli@latest build -p android --profile preview
   ```
5. Al finalizar (unos 5–10 minutos), la terminal te entregará un **nuevo enlace y código QR** para descargar e instalar la versión actualizada sobre la anterior sin perder tus datos de sesión.

---

## 3. Probar cambios al instante en desarrollo (sin compilar `.apk`)

Si estás editando el código y quieres ver los cambios en segundos:
1. Instala **Expo Go** en tu celular desde Google Play Store o App Store.
2. Ejecuta en la raíz del proyecto:
   ```powershell
   npm start
   ```
   *(Si tu PC y tu celular no están en la misma red Wi-Fi, ejecuta `npx expo start --tunnel`.)*
3. Escanea el código QR desde **Expo Go**.

---

## 4. Nota sobre iPhone (iOS)

- **Gratis (desarrollo):** puedes abrir y usar el proyecto con **Expo Go** siguiendo la sección 3.
- **App independiente:** Apple requiere una cuenta de **Apple Developer** (\$99/año) para compilar e instalar apps fuera de Expo Go (`npx eas-cli@latest build -p ios --profile preview`).

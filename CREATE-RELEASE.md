# 📦 Crear Release en GitHub

## Instrucciones para Crear v1.0.0 Release

### Opción 1: Interfaz Web de GitHub (Recomendado)

1. **Ve a la página de releases:**
   ```
   https://github.com/luisitoys12/chanting-studios-mobile-app/releases/new
   ```

2. **Configura el release:**
   - **Tag:** `v1.0.0`
   - **Target:** `main`
   - **Release title:** `v1.0.0 - Initial Release`
   - **Description:** Copia el contenido de `RELEASE-NOTES-v1.0.0.md`

3. **Marca como latest release**

4. **Publica el release**

### Opción 2: Con GitHub CLI

```bash
# Instalar GitHub CLI
winget install --id GitHub.cli

# Autenticarse
gh auth login

# Crear release
gh release create v1.0.0 \
  --title "v1.0.0 - Initial Release" \
  --notes-file RELEASE-NOTES-v1.0.0.md \
  --latest
```

---

## 📱 Sobre el APK

Para esta primera versión, la app funciona mejor con **Expo Go** debido a que:

1. Es una app Expo pura
2. No requiere build nativo
3. Más fácil de probar y desarrollar
4. Actualizaciones OTA (Over The Air)

### Para Usuarios Finales:

**Instrucciones para instalar:**

1. Descarga Expo Go:
   - Android: https://play.google.com/store/apps/details?id=host.exp.exponent
   - iOS: https://apps.apple.com/app/expo-go/id982107779

2. Clona el repo y ejecuta:
   ```bash
   cd android-project
   npm install
   npm start
   ```

3. Escanea el QR con Expo Go

---

## 🔨 Crear APK Standalone (Opcional)

Si necesitas un APK standalone, sigue estos pasos:

### Con EAS Build (En la Nube - Recomendado)

```bash
# Instalar EAS CLI
npm install -g eas-cli

# Login
eas login

# Configurar proyecto
eas build:configure

# Build APK
eas build -p android --profile preview
```

El APK se generará en la nube de Expo y recibirás un link de descarga.

### Build Local (Requiere Android Studio)

```bash
# 1. Instalar Android Studio y SDK
# 2. Configurar variables de entorno (ANDROID_HOME)

# 3. Generar APK
cd android-project
npx expo prebuild
cd android
./gradlew assembleRelease

# APK generado en:
# android/app/build/outputs/apk/release/app-release.apk
```

---

## 📋 Checklist para el Release

- [ ] Código subido a GitHub
- [ ] Tag v1.0.0 creado
- [ ] Release notes preparadas
- [ ] Screenshots agregados (opcional)
- [ ] APK generado (opcional)
- [ ] Release publicado

---

## 🎯 Contenido del Release

### Archivos Recomendados para Incluir:

1. **README.md** - Ya está en el repo
2. **RELEASE-NOTES-v1.0.0.md** - Notas de la versión
3. **Screenshots** (opcional)
4. **APK** (opcional - requiere build)

### Assets Adicionales (Opcional):

- Screenshots de la app
- Demo GIF
- Video demo
- APK standalone

---

## 📸 Screenshots Sugeridos

Para el release, considera agregar screenshots de:

1. HomeScreen - Pantalla principal
2. LiveScreen - Radio en vivo
3. MiniPlayer - Reproductor flotante
4. NewsScreen - Noticias
5. PodcastsScreen - Catálogo

Puedes tomarlos con:
- Emulador de Android Studio
- Expo Go en dispositivo real
- iOS Simulator

---

## 🚀 Publicar el Release

### Pasos Finales:

1. **Crear el tag:**
   ```bash
   git tag -a v1.0.0 -m "Release v1.0.0 - Initial release"
   git push origin v1.0.0
   ```

2. **Ir a GitHub releases:**
   https://github.com/luisitoys12/chanting-studios-mobile-app/releases

3. **Click en "Draft a new release"**

4. **Seleccionar tag v1.0.0**

5. **Agregar título y descripción**

6. **Publicar**

---

## ✅ Release Publicado

Una vez publicado, el release estará disponible en:
```
https://github.com/luisitoys12/chanting-studios-mobile-app/releases/tag/v1.0.0
```

Los usuarios podrán:
- Ver el código fuente del release
- Descargar archivos adjuntos
- Ver las notas del release
- Clonar la versión específica

---

## 📝 Comandos Útiles

```bash
# Ver tags locales
git tag

# Ver tags remotos
git ls-remote --tags origin

# Crear tag
git tag -a v1.0.0 -m "Initial release"

# Subir tag
git push origin v1.0.0

# Eliminar tag local
git tag -d v1.0.0

# Eliminar tag remoto
git push origin :refs/tags/v1.0.0
```

---

## 🎊 ¡Listo!

Tu release estará visible para todos los usuarios del repositorio.

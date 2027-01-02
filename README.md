# React Native

Cliente mobile de la plantilla. Consume la API del gateway en local.

## Requisitos

- Node.js 22
- Yarn 4 (`corepack enable`)
- Android Studio / emulador, o Xcode
- Gateway local arriba

## Configuración

No pises `.env`. Ese archivo puede tener valores reales y no se versiona.

1. Copiá el ejemplo:

```bash
cp .env.example .env.local
```

2. Usá la URL que corresponda:

- Emulador Android: `http://10.0.2.2:8080`
- Simulador iOS o proceso en esta máquina: `http://localhost:8080`

La app elige esa URL según la plataforma. En un teléfono físico hay que apuntar a la IP de la máquina en la red local.

No versiones `.env`, `.env.local` ni secretos.

## Arranque

Primero levantá el gateway. Después:

```bash
yarn install
yarn start
```

En otra terminal:

```bash
yarn android
```

o:

```bash
yarn ios
```

Si el emulador Android se queda en negro o `adb` en `offline`, el boot con KVM puede trabarse cuando el TSC del host es inestable. En esta máquina eso pasa por la BIOS. Levantá el AVD así y después `yarn android`:

```bash
emulator -avd Pixel_API_35 -no-snapshot -gpu swiftshader_indirect -qemu -cpu qemu64,-kvmclock
```

`-kvmclock` hace que el guest use otro reloj y el boot llegue al launcher. Arrancalo desde la terminal con ese comando; el Device Manager de Android Studio usa el mismo emulador sin ese flag.

- API: `http://localhost:8080/api/resource`
- Swagger: `http://localhost:8080/api/swagger`

## Chequeo mínimo

Con el gateway arriba, abrí el listado. Tiene que mostrar las entidades de la API, con `id` numérico.

Si el gateway está apagado, la UI muestra el error de carga.

## Tests

```bash
yarn test
yarn test --coverage
```

El coverage tiene que quedar por encima de 85%.

## E2E en el celular

Los flujos de dispositivo usan [Maestro](https://docs.maestro.dev/). En la encuesta State of React Native es la herramienta e2e más usada, por delante de Detox.

Instalá el CLI:

```bash
curl -fsSL "https://get.maestro.mobile.dev" | bash
```

Con el gateway, Metro y el emulador arriba:

```bash
yarn e2e
```

El script siembra `Rebeca` y una entidad con imagen, levanta un helper local para taps y texto rápidos, y corre Maestro sin reinstalar el driver. Los YAML están en `.maestro/`. Cubren listado, búsqueda, alta, edición y patch con campos vacíos o mal formados, CRUD e imagen de detalle. Las acciones de pantalla no agregan pausas; solo se espera hasta 1 segundo cuando hay que ir al servidor. Al terminar, el reporte HTML queda en `.maestro/report.html`.

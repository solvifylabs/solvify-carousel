# Solvify Carousel Generator

Generador de carruseles para Instagram construido con Next.js. Permite crear y exportar slides de formato 1:1 (cuadrado) listos para subir a Instagram, con diseño oscuro, tipografía minimalista y marca de agua de Solvify Labs.

## Stack

- **Next.js 15** + **React 19**
- **html2canvas** para exportar los slides como PNG
- Sin CSS externo ni Tailwind — todos los estilos son inline en el componente

## Estructura de un carrusel

Cada carrusel se compone de estos tipos de slides, en orden:

| Tipo | Descripción |
|------|-------------|
| `hook` | Slide de apertura con número grande y frase gancho |
| `problem` | Slide de problema (se repite N veces, uno por problema) |
| `solution` | Slide con la solución propuesta en puntos |
| `cta` | Slide de cierre con llamada a la acción |

Todo el contenido vive en el array `SLIDES` al inicio de `components/carousel/solvify_carousel.jsx`. **El diseño y los estilos no están en ese array** — están en el JSX más abajo. Cambiar `SLIDES` cambia el contenido sin tocar nada visual.

## Instalación

```bash
npm install
npm run dev
```

Abrir `http://localhost:3000`.

## Exportar slides

Dentro de la app hay un botón **"EXPORTAR SLIDES →"** que genera los PNGs y los guarda en `public/slides/` con nombres `slide-01.png`, `slide-02.png`, etc.

---

## Cómo usar Claude para cambiar el contenido

El proyecto está diseñado para que cada carrusel nuevo se genere simplemente reemplazando el array `SLIDES`. Al darle el prompt a Claude, hay que ser explícito en que **solo cambie el contenido, no el estilo**.

### Estructura del prompt

Usá siempre este formato:

```
Necesito que modifiques el carousel sin tocar estilos, con esta información:

[TÍTULO DEL CARRUSEL]
Hook: "[frase gancho]"
Problemática:
- [problema 1]
- [problema 2]
- [problema 3]
Solución: [descripción de la solución en puntos]
CTA: "[texto del llamado a la acción]"
```

### Ejemplo de prompt completo

```
Necesito que modifiques el carousel sin tocar estilos, con esta información:

"Tu empresa tiene fugas de dinero (y probablemente no las ves)"
Hook: "El 60% de las PyMEs pierde dinero por procesos ineficientes."
Problemática:
- Herramientas que no se hablan entre sí
- Datos duplicados
- Decisiones basadas en intuición y no en datos
Solución: Diagnóstico de procesos + integración de sistemas + dashboards de métricas clave
CTA: "Te hacemos una auditoría express gratis. Link en bio."
```

### Lo que Claude va a modificar

- El array `SLIDES` completo (textos, íconos, labels, puntos de solución)
- Los `visualType` de cada slide de problema (para que el visual se adapte al tema)
- Las etiquetas de navegación al pie de la app

### Lo que Claude NO debe tocar

- Dimensiones del slide (360×360)
- Colores (`#ff4444` rojo, `#00cc66` verde, `#fff`, `#000`, etc.)
- Tipografías (Outfit, Space Mono)
- Padding, márgenes, font sizes
- Los componentes `StarDecor`, `SolvifyLogo`, `SpeedBar`
- El bloque de exportación y navegación

### Tipos de `visualType` disponibles

Cada slide de tipo `problem` necesita un `visualType` para renderizar un visual debajo de la descripción. Los disponibles son:

| visualType | Qué muestra |
|------------|-------------|
| `disconnected` | Tres herramientas con conexiones rotas |
| `duplicated` | Dos registros idénticos marcados como duplicados |
| `no_data` | Dashboard con métricas sin valor (???) |

Si el tema del problema no encaja con ninguno, pedile a Claude que cree un nuevo `visualType` siguiendo el mismo patrón de los existentes (border rojo, fuente Space Mono, fondo transparente).

---

## Archivos clave

```
components/carousel/solvify_carousel.jsx  ← todo el carrusel vive acá
public/solvify-removebg-preview.png       ← logo para la marca de agua
public/slides/                            ← PNGs exportados (se genera al exportar)
app/api/save-slides/route.js              ← API que guarda los PNGs en disco
```

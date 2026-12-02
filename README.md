# Currículum de César Moran

Currículum Angular de una sola página, con estética arcade oscura, componentes independientes y tarjetas desplegables accesibles con teclado y pantallas táctiles.

## Iniciar

```bash
npm install
npm start
```

Abre `http://localhost:4200`.

```bash
npm run build
npm test -- --watch=false
```

## Personalizar

Todos los datos están en `src/app/resume.data.ts`:

- `profile`: correo, teléfono, URL completa de LinkedIn y los dos repositorios. Los campos vacíos muestran un aviso en lugar de un enlace inventado.
- `experiences`: empresas, puestos, fechas, herramientas, descripción, problema/solución y dos imágenes por empresa. Completa los textos de ejemplo con tus logros reales.
- `technologies`: herramientas, iconos SVG tipográficos y descripciones. TypeScript incluye AWS y Serverless Framework.
- `education`: los dos espacios para escuela y formación tecnológica.
- `softSkills`: habilidades en español. Scrum aparece por separado como metodología.

Guarda las imágenes en `public/images/projects/` y cambia cada cadena vacía de `images` por una ruta como `/images/projects/seipcon-01.webp`. Se muestran cuadradas con bordes redondeados. No es necesario modificar los componentes.

## Componentes

- `app.html`: navegación, presentación, experiencia y repositorios.
- `components/experience-card.ts`: tarjeta desplegable y galería de cada empresa.
- `components/technology-section.ts`: inventario de herramientas con detalles.
- `components/education-section.ts`: formación y habilidades.
- `components/contact-section.ts`: medios de contacto.
- `styles.scss`: diseño, colores, animaciones, adaptación móvil y movimiento reducido.

No requiere servicios externos ni tipografías remotas. Compilación estática disponible en `dist/curriculum/browser`.

# Fleca i Pastisseria Alarcón

Página web estática de la panadería: HTML, CSS y JavaScript sin dependencias ni proceso de build. Basta con abrir `index.html` en un navegador o servir la carpeta con cualquier servidor estático.

## Estructura

```
index.html      Página principal (todas las secciones)
css/styles.css  Estilos: paleta crema/cacao, animaciones de la baguette, responsive
js/main.js      Menú móvil, aparición al hacer scroll, rebote de la baguette
menus/          Cartas de la cafetería en PDF (pendientes de añadir)
docs/           Tabla de alérgenos en PDF (pendiente de añadir)
```

## Pendiente de completar

1. **Datos de contacto**: en `index.html`, sección `#contacto`, sustituir los textos entre corchetes (direcciones, teléfonos y horario del obrador).
2. **Cartas multilingües**: añadir los PDF en `menus/` con estos nombres: `carta-es.pdf`, `carta-ca.pdf`, `carta-en.pdf`, `carta-fr.pdf`.
3. **Tabla de alérgenos**: añadir el PDF en `docs/tabla-alergenos.pdf`.
4. **Fotos**: las imágenes actuales son placeholders de Unsplash (marcadas con `<!-- TODO -->` en el HTML). Sustituirlas por fotos reales del obrador, la tienda y los productos.

## La baguette del hero

La animación se controla desde `css/styles.css` (bloque "La Baguette Locochona"):

- Flota y se ladea de forma continua.
- Al pasar el ratón hace un meneo elástico.
- Al hacer clic rebota con squash & stretch y suelta migas.
- En navegadores compatibles gira suavemente con el scroll (`animation-timeline`).
- Con `prefers-reduced-motion` activado, todas las animaciones se desactivan.

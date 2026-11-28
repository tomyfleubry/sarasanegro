# Sarasanegro

Propuesta web de Nexvia para Sarasanegro, restaurante de cocina de mar en Mar del Plata. La acción principal abre un chat de WhatsApp con el negocio. La página está preparada para compartir por enlace directo, con `noindex` mientras sea una propuesta.

## Diseño

- Identidad en negro `#10100F` y marfil `#F6F3ED`, según el perfil del restaurante. Gris cálido `#C9C1B5` para texto sobre oscuro, `#60584F` sobre claro y arena `#D9BD9C` como acento. El flotante usa `#25D366` con el ícono blanco suministrado por Tomás.
- Instrument Serif en títulos y DM Sans en navegación, precios y datos de lectura. El nombre de la apertura se dibuja en SVG a partir de Instrument Serif y conserva un nombre accesible.
- La apertura muestra el nombre grande y anticipa la foto real en el hueco de la O final. Un tramo de entre 295 y 520 px de desplazamiento amplía esa abertura hasta mostrar la foto del salón a sangre. El encuadre del zoom toma como referencia el arco de la foto y `Conocé el salón` avanza hasta la imagen revelada.
- La barra conserva el acceso a **Reservá** durante el zoom. Con JavaScript desactivado o movimiento reducido, la apertura muestra el nombre y la foto completos desde el inicio. El mosaico de salón, cava y platos continúa debajo.
- La carta presenta grupos desplegables con HTML nativo. La degustación tiene sus siete pasos y su precio publicado. La carta oficial da acceso a vinos, bebidas e infusiones.
- El título se revela al entrar. La foto del emplatado conserva un encuadre fijo en el mosaico.
- Después de la carta, «De la cocina a la mesa» mantiene fijo el marco en escritorio mientras el desplazamiento encadena tres fotos reales con fundidos. La secuencia acompaña el desplazamiento en ambos sentidos. En celular, sin JavaScript y con movimiento reducido se muestran las tres fotos sin fijación. La galería conserva su desplazamiento con ajuste nativo y botones.
- El mapa está embebido y tiene enlace directo a la ficha. El sitio es estático y usa rutas relativas para GitHub Pages.

Referencias visuales del estudio [LCS, mosaico gastronómico](https://www.tiktok.com/@lcsdesignstudio/photo/7695211598603963669) y [LCS, portada y profundidad en capas](https://www.tiktok.com/@lcsdesignstudio/photo/7693790922756214068).

Referencias de movimiento [MOTION/LAB, Zoom-through Hero](https://motionlab.one/demos/zoom-through-hero/) y [Capa Zero, desplazamiento con marco fijo](https://www.tiktok.com/@capazeroo/video/7712869300029148434).

## Fuentes verificadas el 27 de noviembre de 2026

| Dato | Fuente |
| --- | --- |
| Identidad, cocina de mar, Instagram, dirección y horario habitual de apertura publicado | [Instagram de Sarasanegro](https://www.instagram.com/sarasanegro/) |
| Dirección, código postal, coordenadas, puntaje de 4,6 y 2.709 reseñas, extractos de Martin Ruani y Sergio Rebora | [Ficha renderizada de Google Maps](https://www.google.com/maps/place/Sarasanegro+Restaurante/@-37.9951147,-57.5557521,17z/data=!3m1!4b1!4m6!3m5!1s0x9584deaaf8897d95:0xc5e9c43b5ba29f73!8m2!3d-37.9951147!4d-57.5557521!16s%2Fg%2F11c3sqd0qv) |
| Carta de cocina y categorías de bebidas. Correo `info@sarasanegro.com.ar` y número de WhatsApp `+54 9 223 598-5248` | [Carta oficial](https://sarasanegro.glide.page/) · [WhatsApp en los enlaces del restaurante](https://linktr.ee/sarasanegro.mdp) |
| Entradas y principales publicados | [Entradas](https://sarasanegro.glide.page/dl/da19fa/s/6a993d/s/633531) · [Principales](https://sarasanegro.glide.page/dl/da19fa/s/6a993d/s/508528) |
| Precios de postres y menú de degustación | [Postres](https://sarasanegro.glide.page/dl/da19fa/s/6a993d/s/eb04c0) · [Menú por pasos](https://sarasanegro.glide.page/dl/da19fa/s/6a993d/s/fd9c92) |
| Cava para grupos de 8 a 14 comensales, producto fresco y de estación, disponibilidad por fecha y fotos del restaurante | [Ficha de Sarasanegro en Woki](https://www.wokiapp.com/restaurante/sarasanegro) |

## Fotografías

La galería de la ficha de Woki separa cinco **Fotos del restaurante** de las fotos de comensales. Todas las imágenes de la página corresponden a esas cinco fotos, optimizadas en WebP. La foto del salón tiene una segunda versión para pantallas angostas.

| Archivo | Foto de la ficha | Uso |
| --- | --- | --- |
| `assets/salon.webp`, `assets/salon-movil.webp` y `assets/compartir.jpg` | 1, salón con lámparas y arco | Portada, vista previa para compartir y galería |
| `assets/cava.webp` | 2, mesa entre estantes de vinos | Portada y galería |
| `assets/plato.webp` | 3, platos emplatados sobre una mesada | Portada, secuencia y galería |
| `assets/mesa.webp` | 4, mesa servida con platos y copas | Secuencia y galería |
| `assets/cocina.webp` | 5, cocinero en la cocina | Secuencia después de la carta |

Fuente de las cinco imágenes [ficha de Sarasanegro, galería «Fotos del restaurante»](https://www.wokiapp.com/restaurante/sarasanegro). Cero fotos de stock.

## Datos pendientes de verificación

- Los importes de entradas y principales no aparecen en la carta oficial consultada. Los precios publicados de postres y degustación se expresan en pesos argentinos.
- Instagram indica martes a domingo desde las 19:30. Google Maps muestra martes a domingo de 19:30 a 00:00 y lunes cerrado. Woki indica horarios distintos para algunas fechas, incluido un domingo cerrado. En la página figura la apertura habitual atribuida a Instagram y el enlace para consultar por fecha. Se omite el cierre general.
- El correo `comercial@sarasanegro.com.ar` no se encontró en las fuentes públicas oficiales consultadas. La página usa el correo general que figura en la carta.
- No se verificó una ficha oficial en Facebook ni en apps de delivery.

## Verificación local

- Chrome en 11 anchos entre 320 y 1920 px, con capturas revisadas en 390 y 1440 px.
- Pruebas de teclado, enlaces de WhatsApp, carga de imágenes, carta desplegable, galería, modo sin JavaScript y preferencia de movimiento reducido.
- Auditoría automatizada con axe en los elementos de la página. Google administra el contenido del mapa embebido.
- Secuencia verificada en Chrome en ambos sentidos, incluida la salida del marco fijo. Las fotos se ven sin fijación en 320 y 390 px, en ventanas bajas, sin JavaScript y con movimiento reducido. Se revisaron los encuadres y el contraste de los pies de foto.
- Apertura del salón verificada en seis anchos de 320 a 1920 px. Se comprobó que el zoom sea reversible, cubra la pantalla, permita llegar a la carta directamente y mantenga la reserva visible. Se revisaron la nitidez del contorno SVG, la separación del flotante y la versión estática.

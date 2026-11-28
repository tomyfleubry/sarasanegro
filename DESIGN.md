# Sarasanegro

Propuesta web de Nexvia para Sarasanegro, restaurante de cocina de mar en Mar del Plata. La acción principal abre un chat de WhatsApp con el negocio. La página está preparada para compartir por enlace directo, con `noindex` mientras sea una propuesta.

## Diseño

- Identidad en negro `#10100F` y marfil `#F6F3ED`, según el perfil del restaurante. Gris cálido `#C9C1B5` para texto sobre oscuro, `#60584F` sobre claro y arena `#D9BD9C` como acento. El flotante usa `#25D366` con el ícono blanco suministrado por Tomás.
- Instrument Serif en títulos y DM Sans en navegación, precios y datos de lectura. El nombre de la apertura se dibuja en SVG a partir de Instrument Serif y conserva un nombre accesible.
- La apertura muestra el nombre grande y recorta la foto real con el contorno SVG interior de la O final. El recorte sigue al nombre durante el zoom y se extiende una fracción de píxel bajo el trazo para evitar bordes negros. Un tramo de entre 295 y 520 px de desplazamiento amplía esa abertura hasta mostrar la foto del salón a sangre. El encuadre toma como referencia el arco y `Conocé el salón` avanza hasta la imagen revelada.
- La barra conserva el acceso a **Reservá** durante el zoom. Con JavaScript desactivado o movimiento reducido, la apertura muestra el nombre y la foto completos desde el inicio. El mosaico de la pesca, la cocina y el plato servido continúa debajo.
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

La página muestra diez tomas distintas de Sarasanegro, optimizadas en WebP. La foto de la apertura tiene un recorte para pantallas angostas y otro para las vistas previas al compartir. Cero fotos de stock.

| Archivo | Uso | Fuente |
| --- | --- | --- |
| `salon.webp`, `salon-movil.webp` y `compartir.jpg` | Apertura con el arco y vista previa al compartir | [Woki, foto 1 del restaurante](https://www.wokiapp.com/restaurante/sarasanegro) |
| `plato-servicio.webp` | Plato servido en el mosaico | [Bacap, crédito a @Sarasanegro](https://bacap.com.ar/2023/12/19/sarasanegro-veinte-anos-de-un-clasico-de-la-gastronomia/) |
| `equipo-cocina.webp` | Tres cocineros en el mosaico | [Canal 26, crédito a Instagram @sarasanegro](https://www.canal26.com/turismo/2026/02/12/mudanza-con-historia-el-mejor-restaurante-de-mar-del-plata-se-traslada-a-un-chalet-emblematico/) |
| `pesca.webp` | Pescado sobre madera en el mosaico | [TN, crédito a Instagram de Sarasanegro](https://tn.com.ar/sociedad/2021/01/06/manjares-de-mar-los-tres-mejores-chefs-de-mar-del-plata-nos-cuentan-las-claves-de-su-exito/) |
| `cocina.webp` | Cocinero en la secuencia | [Woki, foto 5 del restaurante](https://www.wokiapp.com/restaurante/sarasanegro) |
| `plato.webp` | Emplatado en la secuencia | [Woki, foto 3 del restaurante](https://www.wokiapp.com/restaurante/sarasanegro) |
| `mesa.webp` | Mesa servida en la secuencia | [Woki, foto 4 del restaurante](https://www.wokiapp.com/restaurante/sarasanegro) |
| `salon-mesas.webp` | Vista frontal del salón en la galería | [Canal 26, crédito a Instagram @sarasanegro](https://www.canal26.com/turismo/2026/02/12/mudanza-con-historia-el-mejor-restaurante-de-mar-del-plata-se-traslada-a-un-chalet-emblematico/) |
| `cava.webp` | Mesa de la cava en la galería | [Woki, foto 2 del restaurante](https://www.wokiapp.com/restaurante/sarasanegro) |
| `fernanda-cava.webp` | Retrato de Fernanda Sarasa en la galería | [Bacap, crédito a @sarasanegro](https://bacap.com.ar/2023/12/19/sarasanegro-veinte-anos-de-un-clasico-de-la-gastronomia/) |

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
- En la revisión del recorte se comprobó en Chrome, de 320 a 1920 px, que la foto llega al borde interior de la O y llena la pantalla al finalizar el zoom. Las diez imágenes de la página cargan en todos los tamaños revisados.

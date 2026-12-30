# Referencias

Fotogramas (contact sheets) de los 10 videos de referencia, creados por Mindlab IA: `Ejemplo1_sheet1.jpg` … `Ejemplo10_sheet1.jpg` (el 1 tiene dos hojas). Cada hoja es una rejilla de fotogramas tomados cada pocos segundos, de izquierda a derecha y de arriba abajo.

Claude los mira antes de diseñar cada video (lo pide `CLAUDE.md`) para clavar el acabado: tamaño y posición de los subtítulos, qué tan oscuro es el fondo, el brillo de los colores, cómo se ven las etiquetas. En algunos sale un marcador fijo en una esquina: ese no se copia. Lo que se aprendió de ellos está escrito en `guias/00-adn-viral.md` y en las guías de estilo.

## Referencias añadidas después

| Hoja | Formato | En qué fijarse |
|---|---|---|
| `Ejemplo11_sheet1.jpg` y `Ejemplo11_cambios.jpg` (6 cambios de escena, un fotograma cada 0,1 s) | 2D | Personajes muy distintos entre sí, un color por escena, letras gordas y datos dentro del dibujo |
| `Ejemplo12_sheet1.jpg` y `Ejemplo12_movimientos.jpg` (6 movimientos de cámara, un fotograma cada 0,25 s) | 2.5D | Una sola toma: la cámara se acerca y se aleja, cuenta regresiva, ver por dentro y un personaje simple sobre un lugar rico |
| `Ejemplo13_sheet1.jpg` y `Ejemplo13_cambios.jpg` (6 cambios de escena, un fotograma cada 0,12 s) | 2.5D | Lista larga que no cansa: un mundo por punto, el mismo protagonista, latigazos de cámara y repaso final. Se recortó el lado derecho para quitar botones |
| `Ejemplo14_sheet1.jpg` y `Ejemplo14_movimientos.jpg` (6 movimientos de cámara, un fotograma cada 0,37 s) | 3D | 3D luminoso de día, cámara que vuela por una maqueta y datos que se ven como objetos |
| `Ejemplo15_sheet1.jpg` y `Ejemplo15_movimientos.jpg` (6 momentos de cerca) | 2D con volumen | Abrir con un detalle enorme, objetos conocidos que sirven de gráfica y regreso a la primera imagen. Se recortó el lado derecho para quitar botones |
| `Ejemplo16_sheet1.jpg` y `Ejemplo16_movimientos.jpg` (6 momentos de cerca) | 2.5D | Un animal como protagonista, tamaños que dicen cómo se siente algo y la misma escena repetida para comparar |
| `Ejemplo17_sheet1.jpg` y `Ejemplo17_movimientos.jpg` (6 momentos de cerca) | 3D | Fábula con personajes en 3D, ángulos de cámara de cine, multitudes que actúan y final que pega con el inicio |
| `Ejemplo18_sheet1.jpg` y `Ejemplo18_movimientos.jpg` (6 momentos de cerca) | 2D | Lista con humor: un color vivo y un objeto exagerado por punto, dos personajes que reaccionan y letras que se vuelven cosas |
| `Ejemplo19_sheet1.jpg` y `Ejemplo19_movimientos.jpg` (6 momentos de cerca) | 2D | Test para que la gente juegue: opciones con reloj, una emoción hecha criatura que va creciendo y resultados con escena propia |
| `Ejemplo20_sheet1.jpg` y `Ejemplo20_movimientos.jpg` (6 momentos de cerca) | 2.5D | Plano técnico: puras líneas sobre cuadrícula, ver el recorrido por dentro, tachar la creencia, una multitud que se pinta según el dato y una lupa que abre otro mundo. Se borró el nombre de la cuenta |
| `Ejemplo21_sheet1.jpg` y `Ejemplo21_movimientos.jpg` (6 momentos de cerca) | 2D | Fondo claro, una gráfica que se recorre como camino, relojes acelerados y dos personajes que se comparan haciendo lo mismo. Se recortó la franja de arriba: su etiqueta fija no se copia |
| `Ejemplo22_sheet1.jpg` y `Ejemplo22_movimientos.jpg` (6 momentos de cerca) | 3D | Un solo lugar que nunca se detiene, acercamientos por grados, un objeto que actúa por la persona, luz en la zona clave y quitar una pieza para entender para qué sirve |
| `Ejemplo23_sheet1.jpg` y `Ejemplo23_movimientos.jpg` (6 momentos de cerca) | 3D | Volar sobre una multitud de objetos, regresar en el tiempo por el cielo, una reacción en cadena, el experimento en maqueta y un final con ironía. Se quitaron los momentos con logotipos |
| `Ejemplo24_sheet1.jpg` y `Ejemplo24_movimientos.jpg` (6 momentos de cerca) | 2D | Textura de papel, escenas vistas desde el techo, manchas de calor que crecen y se borran, corte por capas y la misma escena con dos personas |
| `Ejemplo25_sheet1.jpg` y `Ejemplo25_movimientos.jpg` (6 momentos de cerca) | 3D | Video corto de humor (23 s) en un solo cuarto: caras de papel doblado, otra paleta para ver como lo ve el otro, amanecer en una toma y gestos chiquitos que dan risa |
| `Ejemplo26_sheet1.jpg` y `Ejemplo26_movimientos.jpg` (6 momentos de cerca) | 2D | Tema delicado contado con humor: órganos y sustancias con cara, barra de carga, una fiesta que se apaga y rondas en las que el personaje se ve cada vez peor. Se borraron el nombre de la cuenta y un contador fijo de la esquina, que no se copia; las manchas borrosas son de ese borrado |
| `Ejemplo27_sheet1.jpg` y `Ejemplo27_movimientos.jpg` (6 momentos de cerca) | 2D | Tutorial sin grabar la pantalla: una silueta que se llena, cartas que se voltean, texto que se escribe en vivo, puntos que se conectan y dos futuros lado a lado. Se borró el nombre de la cuenta |
| `Ejemplo28_sheet1.jpg` y `Ejemplo28_movimientos.jpg` (6 momentos de cerca, uno por renglón) | 2D con volumen, horizontal | Hecho con este mismo kit: un objeto con cara es el protagonista y su cuerpo cambia, problemas con dientes, una comparación que se entiende en un solo cuadro y la solución que ya estaba en la escena |
| `Ejemplo6_movimientos.jpg` (6 momentos de cerca del ejemplo 6) | 3D | Lo invisible se vuelve visible, la cámara persigue al sujeto y se mete en otra escala sin corte |

Son referencias **solo de estilo**: nunca copies su historia, personajes, escenas ni frases. Sirven para aprender a animar **cualquier tema**, no solo el del ejemplo. Lo aprendido está en `guias/00-adn-viral.md`, «Datos de animación de los ejemplos añadidos».

## Añadir más referencias

Pon el video en esta carpeta (los `.mp4` no se suben, solo su hoja) y crea su hoja con ffmpeg: 4×4 fotogramas, uno cada 2 segundos.

```powershell
ffmpeg -i Ejemplo29.mp4 -vf "fps=1/2,scale=270:-1,tile=4x4" -frames:v 1 Ejemplo29_sheet1.jpg
```

O pídeselo a Claude: "añade este video a mis referencias".

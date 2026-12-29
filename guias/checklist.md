# Checklist antes de entregar

Repásalo con el `storyboard.png` delante (y la vista previa) antes de dar un video por terminado.

## Validaciones (deben salir limpias)

- [ ] `node core/scenes.ts videos/<tema>` sin ERROR.
- [ ] `node kit-pro/kit/check.ts videos/<tema>` sin ERROR (y los avisos atendidos o explicados).
- [ ] `npm run typecheck` sin errores.
- [ ] `report.md` del render sin FAIL (volumen -14 LUFS, duración, resolución).

## Las 3 reglas fijas de Mindlab IA (siempre)

- [ ] **Subtítulos revisados:** `words.json` dice exactamente lo que dice la voz (ortografía, acentos, signos y números bien escritos) y cada palabra se ilumina cuando se oye. Las comas o puntos suspensivos que se pusieron solo para el ritmo de la voz (ElevenLabs) NO van en el subtítulo: `guion.txt` lleva la puntuación normal. Los subtítulos llevan **fondo** (caja oscura, `look.capBg`, encendido por defecto).
- [ ] **Cada frase tiene su imagen:** nada "por hacer". Si la voz nombra algo (un amigo, una batería, un reloj, un método), sale en pantalla en ese momento. Ningún tramo de pared vacía, toma de relleno o cámara viajando sin nada que contar mientras se habla.
- [ ] **Personajes y cámara en movimiento:** los personajes respiran, gesticulan y reaccionan (saltitos, cambios de cara y brazos en las palabras clave) mientras la cámara se mueve suave y con intención; la cámara nunca corta a un personaje ni lo deja en el borde al llegar a su toma.

- [ ] **Palabras grandes en lo que más pega:** listas ("el trabajo, los estudios…"), la revelación, el dato y la orden final van con `big` (letras GRANDES de color, rectas, con golpe) en lugar del subtítulo.
- [ ] **Gancho en movimiento:** el primer fotograma ya se mueve (cámara entrando, personaje en acción). Mira el panel 1 del storyboard y una captura en t = 0: si está quieto, rehazlo.
- [ ] **Varios escenarios en acción:** no todo en un solo cuarto; si la frase lo pide, una escena nueva (p. ej. dormido que despierta, el mundo del día).

## Las 9 reglas del ADN

- [ ] **Subtítulos karaoke** arriba, legibles en todos los paneles; la palabra clave de cada escena con su caja.
- [ ] **Nada fijo encima del video:** ningún cuadrito con una frase, contador o cronómetro se queda en una esquina. Las palabras grandes salen con su frase y se van.
- [ ] **Un dato por idea:** cada escena tiene etiqueta, cifra o píldora (o una buena razón para no tenerla).
- [ ] **La cámara es la transición:** entre ideas la cámara viaja; no hay cortes secos sin motivo.
- [ ] **Nada quieto:** en todos los paneles algo se mueve (cámara lenta, ambiente, partículas).
- [ ] **Ancla:** el mismo personaje, objeto o lugar aparece casi todo el video.
- [ ] **Color y luz:** salen de la historia y cambian al cambiar de lugar; el sujeto está bien separado del fondo.
- [ ] **Personajes nuevos:** ninguno es el de otro video con otro pelo o ropa. Dentro del mismo video pueden parecerse, si se entiende quién es quién.
- [ ] **Gancho en el primer segundo:** el panel 1 ya muestra algo que intriga.
- [ ] **Cierre:** el `cta` aparece en la última línea y no tapa nada.

## Encuadre

- [ ] Todo (personajes, objetos, texto) dentro de x 80–1000, y 160–1600.
- [ ] Los globos de diálogo apuntan con su colita a quien habla (nunca a una puerta, un objeto o el aire). Si el texto ya sale en el subtítulo, el globo puede ir con un icono en vez de texto.
- [ ] Los subtítulos y las palabras grandes no tapan caras, personajes, cifras, etiquetas ni el objeto que se está mostrando; las etiquetas no se tapan entre sí.
- [ ] Aire arriba: en cada plano la franja y ≈ 250-560 queda libre para el texto (en primeros planos, aleja la cámara antes que subir el texto).
- [ ] Revisa capturas cada 2-3 s de la vista previa (no solo el storyboard): ahí se ven los choques de texto con personajes y los textos que se cortan por los lados.
- [ ] **Cuadro lleno:** el fondo del lugar llega a las cuatro orillas en todas las tomas, sin partes negras o vacías. Mira el cierre completo (cuando la cámara se aleja para la tarjeta del perfil), detrás del subtítulo, y el cuadro antes, a la mitad y después de cada latigazo o cambio de toma.
- [ ] Ningún personaje, logotipo o marca real (ni "parecido").

## Sonido

- [ ] La partitura que imprime el render sigue la curva de `plan.md` (no todo en el mismo mood).
- [ ] Como mucho uno o dos `sfx` por escena; nada tapa la voz.

## Entrega

- [ ] Ruta a `final.mp4`, enlace de la vista previa, `storyboard.png`, la idea en una línea, la curva de la música, los números del reporte, lo corregido y lo que no se pudo verificar.

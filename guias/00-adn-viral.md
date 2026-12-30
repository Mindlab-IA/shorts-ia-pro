# El ADN de los videos de referencia

Claude lee esto ANTES de diseñar cualquier video, sea 2D, 2.5D o 3D. Sale de analizar fotograma a fotograma los videos de referencia (un fotograma cada 2 s, más detección de cortes). Lo que aquí se pide es lo que separa esos videos de los ejemplos del motor original: el motor pone **un título estático por escena**; los de referencia **escriben lo que se dice, palabra por palabra, y siempre hay algo moviéndose, contándose o marcándose**.

## Las medidas

| video | estilo | duración | cortes duros | lo que lo sostiene |
|---|---|---|---|---|
| 1 GTA | 2.5D | 180 s | 21 (≈ 1 cada 8,5 s) | etiquetas año/lugar sobre los personajes, calendarios, mapas desde arriba |
| 2 mamá favorita | 2.5D | 88 s | 10 | familia fija en un sofá (ancla), porcentajes en anillo, carta que se firma |
| 3 con novia | 2.5D | 43 s | **0** | contador "MIRADAS" fijo arriba a la izquierda, sellos amarillos abajo |
| 4 fiebre | 2.5D | 49 s | 4 | termómetro con cifra siempre visible, cuerpo transparente que brilla |
| 5 aviones | 3D | 63 s | 2 | globo terráqueo y mapas; la ruta se dibuja; "1.434 km" |
| 6 mosquitos | 3D | 61 s | 2 | holograma azul oscuro, cama de líneas, "×100", ADN |
| 7 tiempo | 3D | 100 s | 2 | blanco y negro minimalista, relojes, barras "IDA / VUELTA −22 %" |
| 8 GPS | 3D | 95 s | 14 | coche low-poly en carretera nocturna, pantalla del GPS, letras de neón rojas |
| 9 dividendos | 2D | 68 s | **0** | una sola calle que avanza, tarjeta "MI CUENTA $300" fija, fila de meses |
| 10 coche al agua | 2D | 76 s | **0** | cronómetro "0:58" fijo, checklist 1-2-3-4 que se va marcando |
| 11 pierna de Santa Anna | 2D | 57 s | escena nueva cada 3-4 s | muchos personajes distintos, un color por escena, un objeto que se repite |
| 12 brazo que sube solo | 2.5D | 61 s | **0** | reto para quien mira, cuenta regresiva de 30 s, un solo lugar y la cámara que se acerca y se aleja |
| 13 siete técnicas | 2.5D | 123 s | escena nueva cada 3-4 s | siete objetos numerados en un camino, un mundo de color por punto y repaso final |
| 14 casa y banco | 3D | 89 s | 5 | una maqueta de día, pilas que crecen y bajan, cifras con etiqueta, sin personajes |
| 15 ojo y reloj | 2D con volumen | 49 s | 6 | un detalle enorme, pocos objetos que regresan cambiados y final que cierra el círculo |
| 16 la paloma | 2.5D | 85 s | 10 | un animal actúa lo humano, tamaños exagerados y comparación con la misma escena |
| 17 fábula del pozo | 3D | 105 s | toma nueva cada 2-4 s | una fábula y luego su versión real, multitudes, luz de noche y sombra que se transforma |
| 18 diez errores | 2D | 97 s | escena nueva cada 4-5 s | gancho que adelanta el punto 6, número fijo en la esquina, un chiste visual y un color por punto |
| 19 test de celos | 2D | 141 s | escena nueva cada 6-8 s | test para jugar, criatura que crece, reloj de 3 s y resultados que se actúan |

Conclusión de los primeros 10: **cortan poco** (la cámara viaja de una idea a la siguiente). Varios llevan un marcador fijo en una esquina: **eso no se copia** (regla 2).

## Las 9 reglas

1. **Subtítulo karaoke arriba, palabra por palabra.** Bloques de 2-5 palabras (máx. 2 líneas) centrados arriba (y ≈ 300-460 de 1920). Lo que ya se dijo en blanco; lo que falta, en gris transparente. Una o dos palabras clave por escena se "seleccionan" justo cuando se dicen (caja azul marino con borde azul y dos puntitos, como texto seleccionado en un editor; o caja amarilla en estilos claros). Lo hace la capa `kit/overlay` sola: solo eliges las palabras (`highlight` y `emph`).
2. **Nada fijo encima del video.** Ningún cuadrito con una frase, contador, cronómetro o lista que se quede en una esquina durante la pieza: estorba a la animación. Lo que haya que contar se ve dentro del dibujo o con una cifra que sale en su momento y se va. Las palabras grandes (`big`) que salen con su frase y se van sí se usan.
3. **Un dato en pantalla en casi cada idea.** Etiqueta con barra roja que señala algo ("Dundee, Escocia · 1995"), sello inferior ("YA LO HA ELEGIDO OTRA"), número grande que cuenta ("1.000 copias", "×100", "$1.000.000.000"), calendario, reloj, termómetro, anillo de porcentaje. Las cifras **cuentan** hasta su valor; no aparecen de golpe.
4. **La cámara es la transición.** Una escena nueva es una idea nueva, no un plano nuevo. Viajes de 0,6-1,3 s con easing (acercar, alejar para revelar, seguir al objeto, pasar a través de algo). Corte duro solo en saltos grandes (otro lugar/época) o en un golpe. Meta: ≤ 1 corte cada 6 s; los mejores tienen 0. El fondo del lugar llena todo el cuadro en cualquier toma, también al alejarse en el cierre y en los latigazos: nunca se ve negro ni vacío.
5. **Nada quieto.** Todo plano "respira": empuje lento de cámara, partículas, brillos que laten, luces de ambiente. Más de 1 s quieto se lee como congelado.
6. **Un ancla.** El mismo personaje, objeto o lugar está presente casi todo el video (la familia en el sofá, el coche, la calle, el globo). Cambian los datos a su alrededor.
7. **Color libre y luz con intención.** No hay colores fijos y ninguno está prohibido: la paleta y la luz salen de la historia (lugar, hora, clima, época, emoción) y cambian con cada lugar. La noche, el fondo oscuro y el foco de teatro, solo si la historia los pide. El sujeto siempre se separa del fondo y el texto se lee.
8. **Gancho en el primer segundo.** La primera frase es una pregunta o una afirmación chocante, y la imagen ya la está mostrando (nada de títulos de introducción).
9. **Cierre con acción.** Los últimos 2-3 s: "Envíaselo a quien…", "Comenta IA y…", "Vota: ¿recalculas o te rindes?". Va en el campo `cta` y en la voz.

## Datos de animación de los ejemplos añadidos

Los ejemplos son **datos de animación**: enseñan recursos que sirven para **cualquier tema** en 2D, 2.5D y 3D. Ningún ejemplo queda ligado a un tema, y su personaje no se usa. Toma los recursos que le sirvan a la historia, mézclalos entre ejemplos e inventa lo demás.

**Cómo se usan:** escoge de 3 a 5, de grupos distintos, que le queden a la historia. Mira `equipo/recursos-usados.md` (si existe) para no escoger siempre los mismos: **ninguno está prohibido** y se pueden repetir; solo se evita la costumbre.

### Ganchos: el primer segundo
- **Abrir con un detalle enorme:** una sola parte del cuerpo o de un objeto llena la pantalla y actúa la primera frase; no hace falta enseñar al personaje completo (15).
- **Primer segundo con multitud:** muchos llenan la pantalla, se abren y dejan ver lo importante (16).
- **Empezar por un punto de en medio:** el gancho adelanta un número de la lista sin decir cuál es, y la gente se queda a esperarlo; al llegar, ese punto entra con fiesta (18).
- **Un objeto con cara abre el video:** en dos segundos pasa de feliz a asustado y se rompe; se entiende hasta sin sonido (18).
- **Algo de diario, visto de muy cerca:** abre pegado a una cosa que todos han usado y nadie ha mirado bien, ya en movimiento, mientras la voz pregunta por ella (22).
- **Una molestia que todos conocen:** abre con algo que ya hizo enojar a quien mira, enorme y en movimiento, y la pregunta pone en palabras lo que siempre se preguntó (23).
- **Una señal que todavía no se entiende:** abre pegado a una marca de color que crece; la cámara se aleja y entonces se ve dónde está y a quién le pasa (24).
- **Una afirmación absurda sobre algo tuyo:** la primera frase dice algo exagerado de lo que quien mira tiene en casa, y la escena lo actúa en serio; el resto del video explica por qué tiene sentido (25).
- **Una silueta vacía que se llena:** el contorno punteado de una persona se va llenando de piezas de colores detrás de ella; se entiende que algo la conoce antes de terminar la frase (27).

### Cámara
- **Una sola toma con mucha vida:** la cámara se acerca para enseñar un detalle, se aleja para revelar que hay más, y sube o baja para mostrar algo que entra (12).
- **Alejarse para multiplicar:** el mismo lugar se repite a los lados y de uno pasan a ser muchos («a mil personas») (12).
- **La cámara dice quién manda:** desde abajo se ve poderoso, desde muy arriba se ve pequeño o rodeado (17).
- **Muchos ángulos del mismo lugar:** un solo escenario se ve distinto en cada toma: al ras del piso, por detrás de alguien, desde arriba y de cerca (17).
- **Perseguir al que avanza:** la cámara va detrás del sujeto y un número de distancia baja hasta que llega (6).
- **Primer plano con fondo desenfocado:** el objeto importante queda nítido adelante y el lugar se reconoce atrás (14).
- **Del grupo a uno solo:** después de muchos, la cámara se queda con uno, de cerca y en silencio, para que se sienta (17).
- **Alejarse para dar el nombre:** cuando la voz explica el concepto, la cámara sale del lugar y lo enseña entero (17).
- **Una maqueta completa:** un solo lugar en 3D donde vive toda la historia; la cámara vuela por él, de arriba a la calle y de la calle a un objeto (14).
- **El lugar nunca se detiene:** el escenario se mueve solo todo el video (sube, gira, avanza) y da vida aunque nadie actúe ni haya cortes (22).
- **Acercarse por grados:** primero el lugar, luego el objeto, luego el detalle de milímetros, y de regreso; cada acercamiento contesta una pregunta. De cerca, las superficies llevan textura para que no se vean como una mancha (22).
- **Volar sobre la fila hasta que se acaba:** la cámara avanza rápido sobre algo que parece no tener fin y de golpe se vacía; esa sorpresa es la pregunta del video (23).
- **Subir para ver el patrón:** de cerca se ve a uno solo; la cámara sube y, desde arriba, se entiende el dibujo que hacen todos juntos (23).
- **Todo visto desde el techo:** la escena completa se ve desde arriba, como un plano; cualquier cambio de postura o de lugar se entiende de un vistazo (24).
- **Cambiar de ángulo para contestar:** desde arriba se ve qué pasa y de lado se ve por qué; el ángulo cambia justo cuando la voz empieza a explicar (24).
- **Rodear hasta encontrarse con la mirada:** la cámara gira alrededor de la escena y termina frente a unos ojos grandes que miran directo; ahí se queda un momento (25).
- **Objetos que pasan por delante:** algunas monedas, gotas u hojas cruzan enormes cerca de la cámara, por las orillas; dan profundidad en 2D y no tapan la cara (28).

### Cambios de escena
- **Cambios de escena mezclados:** barrido lateral rápido, corte directo, acercamiento dentro de la escena y destello blanco para saltar en el tiempo; escena nueva cada 3 o 4 segundos (11).
- **Latigazo con líneas de velocidad:** la cámara gira de golpe hacia lo siguiente y frena justo en la palabra (13).
- **Entrar inclinado y enderezarse:** la escena nueva llega torcida y se acomoda, y eso da energía (13).
- **Entrar por la puerta:** la cámara avanza hacia un edificio y al cruzar ya está adentro, con otra luz y otros colores (14).
- **Meterse sin corte:** la cámara se acerca tanto a una superficie que entra en ella y aparece otro mundo a otra escala (6).
- **Meterse en alguien:** se abre una puertita en el pecho, la cámara entra y ahí está lo que siente (19).
- **Transición con la forma del personaje:** los dientes, la mano o la silueta del protagonista cierran una escena y abren la siguiente (19).
- **Cambio de ropa con un giro:** el personaje gira de lado como una carta y vuelve con otra ropa, sin cortar (18).
- **Lupa que abre otro mundo:** una lupa se detiene en un detalle, de ella sale un círculo con lo mismo ampliado y ese círculo crece hasta llenar la pantalla (20).
- **El lugar se redibuja:** el personaje se queda en su sitio y a su alrededor se borra un lugar y aparece otro, sin cortar (20).
- **Mirar al cielo para cambiar de hora:** la cámara sube al cielo, los minutos corren hacia atrás, cambia la luz y al bajar ya es otro momento en el mismo lugar (23).
- **El objeto pasa a la escena siguiente:** lo que acaba de salir en grande aparece después en chiquito dentro de una pantalla o un papel; así se siente la misma historia (27).

### Personajes y actuación
- **Reparto variado (opcional):** si la historia tiene muchos personajes con nombre u oficio, cada uno se reconoce por silueta, ropa, edad, tamaño y actitud, con la misma mano de dibujo (11).
- **Caras que actúan:** la expresión cambia con cada frase: presumido, furioso, dormido, asustado (11).
- **Personaje simple, lugar rico:** un cuerpo sencillo resalta sobre un fondo pintado con profundidad y dos colores que contrastan (12).
- **Un mundo por idea con el mismo protagonista:** cambian el lugar, el color, la luz y lo que trae puesto o carga; él se reconoce siempre (13).
- **El protagonista puede no ser una persona:** un animal o una cosa actúa lo que nos pasa a nosotros; se escoge por una palabra o una idea del guion (16).
- **Actuar sin cara humana:** mirada, párpado, inclinar la cabeza, agacharse o dar la espalda bastan para que se entienda la emoción (16).
- **Un sentimiento es un personaje:** la emoción del tema se vuelve una criatura con hambre, humor y carácter propio (19).
- **La criatura crece con el video:** en cada ronda está más grande, cambia de color y de cara; sin leer nada se nota que la cosa va subiendo (19).
- **Acompañante en la esquina:** el personaje se asoma abajo, mira la escena y reacciona mientras otros actúan (19).
- **Actuar entre dos:** mientras uno habla, el otro reacciona con cara, brazos y postura; la reacción cuenta la mitad de la historia (18).
- **Multitud que actúa:** decenas o cientos se mueven juntos, rodean, se apartan o se dividen; el grupo también es un personaje (17).
- **Personas simples en una historia de animales:** solo si los principales son animales y el tema trata sobre todo de ellos, las personas salen sin cara, y así la mirada se queda en los animales (17).
- **Sin personajes también funciona:** los objetos actúan la historia (14).
- **Etiqueta de quién es quién:** «TÚ» y otra palabra corta sobre cada personaje; así pueden cambiar las personas de una escena a otra y se sigue entendiendo (19).
- **Una seña que lo distingue:** el protagonista lleva algo pequeño de un color que nadie más tiene; así se le encuentra hasta entre cientos iguales (20).
- **La acción sigue mientras habla la voz:** el personaje repite el movimiento real, con esfuerzo en la cara, al mismo ritmo en que se cuenta; nunca se queda parado esperando (21).
- **Una parte actúa por toda la persona:** solo se ve un zapato, una mano o un sombrero, y con su movimiento se entiende que duda, se asusta o se aparta (22).
- **El culpable y tú:** quien causó el problema y quien lo sufre tienen cada uno un color fijo; así se les sigue entre muchos parecidos (23).
- **Manos que entran a ayudar:** solo entran los brazos por una orilla; la manga y el guante dicen quién es, sin presentar a otro personaje (24).
- **Quieto por fuera, movido por dentro:** si el personaje duerme o espera, se mueven la cámara, las marcas, la luz y el reloj, para que la escena no se sienta parada (24).
- **Un gesto chiquito es el momento fuerte:** todo se queda quieto y solo se abre un ojo o se mueve una pata; por eso ese gesto se nota y da risa (25).
- **Caras de papel doblado:** cuerpos en 3D de caras planas, con ojos, pestañas y boca dibujados encima; se ven sencillos y aun así tienen expresión (25).
- **Lo de adentro del cuerpo tiene cara:** un órgano o una sustancia es un personaje sencillo con su color, su nombre abajo y su propio humor; así se entienden palabras difíciles (26).
- **El aguafiestas:** cuando algo se acaba, entra un personaje serio con un letrero, se apagan las luces y los demás cambian de cara (26).
- **La misma persona, cada vez peor:** se repite la pose en el mismo cuarto y en cada ronda cambian la cara, los hombros y el cansancio; el desgaste se ve sin explicarlo (26).
- **Verse en el espejo:** el personaje sale de espaldas y su reflejo trae algo que él no lleva; sirve para hablar de engaños, dudas o de lo que uno no quiere ver (27).
- **El cuerpo del objeto dice cómo va:** la cosa de la que habla el video es el protagonista, y engorda, adelgaza, se arruga o trae un parche según lo que cuenta la voz (28).
- **Los problemas tienen dientes:** cada gasto, pendiente o molestia es un objeto conocido con cara y boca, y muerde justo en su palabra (28).

### Color, luz y acabado
- **Color por escena:** cada lugar tiene su paleta y su hora del día (11).
- **Fondos completos:** lugares con detalles y algo pasando atrás; rayos de luz en los momentos fuertes (11).
- **Luz en lo que importa:** solo brilla la parte de la que se habla; flechas y gotas de sudor refuerzan el esfuerzo (12).
- **Quitar el color para negar:** cuando la voz desmiente algo, la imagen se vuelve gris y se rompe (13).
- **Lo que podría pasar, sin color:** lo imaginado se ve en gris y al volver a la realidad regresa el color (17).
- **3D de día:** cielo azul, colores vivos y sombras suaves; el 3D no tiene que ser oscuro (14).
- **3D de cine:** una sola luz de noche, sombras largas y un color que solo lleva el personaje importante (17).
- **2D con volumen:** dibujo plano con textura, brillo y sombra en metal, vidrio y piel; se ve rico sin ser 3D (15).
- **Volumen con puras líneas:** las cosas se forman con líneas de luz sobre fondo oscuro; es una opción entre muchas, no el 3D de siempre (6).
- **El fondo cambia con la hora:** azul de noche, claro al amanecer, rojo cuando algo está por acabarse (15).
- **Mismo cuarto, otra luz:** para comparar dos casos se repite la escena y solo cambian el color y el resultado (16).
- **La pantalla cambia de ánimo:** la misma ventana pasa de cálida y llena a oscura y vacía (16).
- **Un color por lado:** en una comparación cada parte tiene su color desde el principio y lo conserva en todas las escenas (6).
- **La luz se queda con uno:** dos focos iluminan a los dos y se apaga el de quien se equivocó (18).
- **Un fondo de color vivo por punto:** morado, turquesa, verde, vino, azul, naranja; el cambio de color avisa que empezó otro (18).
- **Plano técnico:** cuadrícula de fondo, contornos limpios, relleno rayado y piso en perspectiva, como el dibujo de un ingeniero; es una opción más, para cuando se explica cómo funciona algo (20).
- **Pocos acentos con significado:** sobre una base tranquila, cada color quiere decir una cosa (lo que entra, el problema, la solución) y lo conserva todo el video (20).
- **Fondo claro y limpio:** casi blanco, contorno grueso y pocos objetos de color; toda la mirada se va a la explicación. Los objetos se reparten para que no quede media pantalla vacía (21).
- **Línea de luz en la zona clave:** un borde rojo se enciende justo donde está el riesgo y solo cuando la voz lo nombra; si al final eso resulta ser una protección, la luz es verde (22).
- **El contacto se ilumina:** donde dos cosas se tocan aparece un brillo corto, y así se ve algo que en la vida real apenas se siente (22).
- **Textura de papel:** grano suave sobre todo el dibujo, línea oscura gruesa y sombras planas; se siente ilustración de libro (24).
- **Mancha de calor:** anillos de amarillo a rojo que crecen con el tiempo donde hay presión, dolor o problema, y se borran cuando llega el alivio (24).
- **Ver como lo ve el otro:** cuando la voz explica lo que piensa o percibe alguien, todo el lugar cambia a otra paleta; al volver a la realidad regresan los colores (25).
- **Amanecer en una toma:** la cámara se queda en la ventana, la luz pasa de azul a dorado en dos segundos y pinta todo el cuarto; sirve de pausa y de cambio de parte (25).
- **De la fiesta al silencio:** luces de colores, confeti y movimiento, y de golpe un fondo liso con todo quieto; el contraste marca el cambio de la historia (26).
- **Partículas y halo:** puntitos que flotan despacio y un círculo de luz suave detrás de lo importante dan vida a un fondo liso (27).

### Metáforas y cosas que actúan
- **Primero la fábula, luego la vida real:** la primera mitad cuenta un cuento y la segunda repite lo mismo con personas; el color y una forma del cuento pasan al mundo real para que se entienda la relación (17).
- **Un objeto que se repite** y une toda la historia (11).
- **Metáforas que se actúan:** escalones para avanzar poco a poco, un muro para lo que asusta, un ring para no rendirse (13).
- **Símbolos físicos:** una cúpula que protege, un sello que cae, un bloque pesado que desaparece (14).
- **La historia dentro de un reflejo:** algo pequeño se mueve en un ojo, un vidrio o una pantalla y cuenta la causa sin decirla (15).
- **Dibujar cómo se siente, no cómo es:** algo diminuto crece hasta llenar la escena con rayos y brillo, y luego vuelve a su tamaño real (16).
- **Tamaños que no son reales:** un objeto de todos los días se vuelve tan grande como el escenario y el personaje vive junto a él (16).
- **Lo que se pone encima se puede caer:** cada cosa que nombra la voz se apila; cuando habla de perder, la torre se tambalea (16).
- **Hacer visible lo invisible:** un olor, el aire, el calor o un sonido se dibujan como humo, partículas o luz que sale de su origen (6).
- **Ver por dentro:** la cabeza u objeto se vuelve transparente, enseña lo que pasa adentro y regresa a la normalidad (12).
- **Una línea divide:** una grieta o una reja aparece y separa a los que estaban juntos (17).
- **La sombra dice la verdad:** la sombra de alguien se transforma en lo que de verdad es (17).
- **La palabra clave es el escenario:** lo que sostiene a los personajes lleva la palabra escrita, y cuando la voz dice que se pierde, se rompe (18).
- **Pocos objetos que regresan:** tres o cuatro bien hechos bastan para un minuto si cada vez que vuelven ha cambiado algo (15).
- **Humor en el fondo:** detalles chistosos que se descubren al volver a verlo (11).
- **Cada punto tiene su chiste visual:** un objeto exagerado actúa la frase, con humor, y le pasa algo antes de irse (18).
- **Dibujar la creencia y tacharla:** primero se ve lo que todos creen, con una flecha que marca el camino; cae una cruz enorme encima y luego se dibuja lo que pasa de verdad (20).
- **Seguir el recorrido por dentro:** el cuerpo o la máquina se queda transparente y una pieza de color avanza por dentro; quien mira la sigue hasta que sale (20).
- **Contorno de lo que se parece:** cuando la voz compara algo con otra cosa, una línea punteada dibuja esa otra cosa encima y luego se va (20).
- **El origen como fantasma:** la silueta de un antepasado, o de la versión anterior, se encima un momento sobre el personaje y hace el mismo gesto (20).
- **Quitar la pieza para ver para qué sirve:** la pieza desaparece, se ve lo que pasaría sin ella, y al regresar se entiende su trabajo sin explicarlo (22).
- **El mismo caso con otras cosas:** en el mismo lugar y con la misma toma se cambia solo el objeto, para mostrar que la regla vale para varios (22).
- **Reacción en cadena:** una acción chiquita pasa al siguiente y crece en cada uno; una luz que se enciende en cada turno enseña cómo viaja (23).
- **Otro mundo que se mueve igual:** para explicar algo raro se salta a una escena conocida que hace el mismo movimiento, y luego se regresa (23).
- **Un chiste para decir «nada»:** cuando la voz dice que no hay nada, pasa rodando algo absurdo y la escena se queda en silencio (23).
- **Corte por capas:** una ventana redonda enseña el interior en capas de colores; se queda abierta y ahí mismo se ve cómo se aplastan, cambian de color o se rompen (24).
- **La consecuencia en algo vivo:** junto al mecanismo hay algo que lo necesita, como una planta, y se va apagando; nadie tiene que decir que está mal (24).
- **La señal que no llega:** la misma escena se repite con dos personas: en una la alarma brilla y reacciona, en la otra sale gris y no pasa nada (24).
- **Tomar la exageración en serio:** los objetos de la escena siguen la idea absurda hasta el final, aparecen uno por uno y nadie los explica (25).
- **La señal sale de quien la hace:** aros de luz nacen del cuerpo que ronronea, late o vibra, o llegan de fuera hasta la oreja que los oye; se ve de dónde viene el sonido (25).
- **Tema delicado, contado con cosas:** lo íntimo o incómodo se explica con baterías, tanques, gomas de borrar o fiestas; nunca se enseña, y así da risa y se puede compartir (26).
- **La queja va subiendo:** el globo de voz crece con cada repetición, de «¡ay!» a «¡AAAY!», junto con el color y el tamaño de quien se queja (26).
- **La consecuencia exagerada:** el cansancio termina en yeso, receta y reposo; un trámite serio para algo chistoso (26).
- **Compuerta que se abre:** todo lo guardado se junta sobre una tapa y cae de golpe; para hablar de soltar, confesar o perder (27).
- **Puntos que se conectan:** luces sueltas se unen con líneas hasta formar un dibujo; para hablar de patrones, ideas o de entender algo (27).
- **Nudo que se endereza:** una maraña sobre la cabeza se vuelve una línea tranquila mientras la cara pasa de preocupada a contenta (27).
- **Dos futuros:** primero se pintan dos cuadros en blanco y luego la pantalla se parte: lluvia y gris de un lado, sol y color del otro, con la misma persona (27).
- **Entra un hilito y sale un chorro:** un recipiente con llave arriba y desagüe abajo; el grueso de cada chorro explica el problema en un solo cuadro y sin cifras (28).
- **La solución olvidada:** lo que arregla todo ya estaba en la escena, con telaraña; se ilumina cuando la voz habla de ello (28).

### Datos, números y tiempo
- **Datos dentro del dibujo:** una cuenta que crece, un calendario, un letrero, en vez de un marcador encima (11).
- **Medidor que se llena** con la acción hasta el punto exacto que dice la voz (13).
- **El objeto cuenta el dato:** la cantidad se ve en el tamaño de una pila, en el letrero o en la parte del objeto que se pinta, no solo en un número (14).
- **Quitar y poner a la vista:** cuando la voz resta, las piezas salen volando una por una y cada una deja su renglón en la lista (14).
- **Cifra con su etiqueta:** número grande que cuenta hasta su valor y abajo 2 a 4 palabras que dicen qué es; un color fijo para cada parte (lo tuyo, lo de otro, lo que se debe) (14).
- **Un objeto conocido es la gráfica:** algo de todos los días se parte en rebanadas de color y cada una aparece con su palabra (15).
- **La parte importante crece y sale:** la cámara se acerca a ella, empuja a las demás y al final se despega y brilla mientras el resto se apaga (15).
- **Regresar en el tiempo para explicar:** el nivel y la hora vuelven atrás, se ve cómo se gastó y se regresa al presente (15).
- **Dos datos que se mueven juntos:** un nivel y una hora cambian al mismo tiempo, y así se entiende la causa (15).
- **El tiempo se ve:** la luz baja, sale el año y al volver el lugar ya cambió (14).
- **Las estaciones pasan detrás:** los personajes se quedan quietos y cambian árbol, cielo y calendario (18).
- **Fila de aciertos y fallos:** circulitos que se llenan o quedan vacíos en cada intento enseñan un patrón sin explicarlo (16).
- **Escáner que revela:** un aro de luz recorre el objeto y al pasar enseña qué es (6).
- **Detalle por foto:** una lista rápida sale en fotos clavadas una por una; luego la cámara se aleja, se ven todas juntas y algo les pasa (13).
- **El porcentaje se pinta en la multitud:** cientos de figuras iguales y cambian de color solo las que dice el dato; al subir la cifra, se pintan más (20).
- **La gráfica es el camino:** las barras son escalones, una señal que dice «TÚ» salta de una a otra y cada escalón se pinta al lograrlo (21).
- **Contar con puntitos:** cada acción suma uno al número y llena un punto, así se ve cuántas van y cuántas faltan (21).
- **Tiempo comprimido:** un reloj de varios minutos baja en un segundo, o doce casillas de semanas se llenan seguidas; se siente la espera sin aburrir (21).
- **Dos relojes a la vez:** cada lado hace lo suyo al mismo tiempo; el que acaba primero festeja mientras el otro sigue esperando y su reloj no para (21).
- **Medir a la vista:** una cinta métrica rodea lo que creció y el número sube mientras aprieta (21).
- **Pila conectada al personaje:** una línea punteada une el cuerpo con una pila que baja con cada esfuerzo y no alcanza a llenarse en el descanso (21).
- **Dos tubos que se llenan juntos:** arrancan iguales, uno se detiene antes, y un sello dice la diferencia en una palabra (21).
- **Medida junto a algo de la mano:** una medida muy chica sale con su número y al lado se acuesta un objeto que todos conocen, a su tamaño real (22).
- **El experimento en maqueta:** todo el experimento cabe en la pantalla, visto desde arriba, y corre solo hasta que aparece el resultado (23).
- **Descartar una por una:** cada causa posible aparece cuando se nombra y se borra; al final no queda ninguna y el problema sale de todos modos (23).
- **Dibujar el espacio:** una zona de color con borde punteado enseña una distancia o un hueco que en la vida real no se ve (23).
- **El reloj es parte del cuarto:** las horas pasan en un reloj que ya estaba en la escena, no en un cartel encima (24).
- **Barra de carga sobre la cabeza:** la energía de alguien se llena como un archivo; en la siguiente ronda arranca casi vacía, y así se ve que cada vez cuesta más (26).
- **El estudio dice de dónde viene:** bajo la cifra va en chico cuánto duró, quién lo hizo y el año, solo con datos ya comprobados (26).
- **Cartas que se voltean:** cada punto de la lista empieza boca abajo con su número y al girar enseña un icono; dan ganas de ver la que falta (27).

### Letras y guías en pantalla
- **Subtítulo distinto:** letra gruesa con contorno y sin caja, a tres cuartos de la altura; la palabra que se dice cambia de color (11). Es otra opción además del subtítulo de arriba.
- **Las palabras son cosas:** letras gordas que salen de la boca, tapan, se amontonan y se caen al piso (18).
- **La misma señal en cada punto:** un objeto con el número entra colgando y anuncia el siguiente, así siempre se sabe en cuál va (13).
- **Número de cada punto:** en una lista, el número entra grande con su punto y se va; no se queda fijo en una esquina (18).
- **Barra de avance:** puntitos que se llenan de verde a rojo y una línea fina arriba dicen cuánto falta (19).
- **Un lugar que guía la lista:** los puntos viven como objetos numerados en un mismo camino; el video empieza ahí, sale a un mundo distinto por punto y regresa al final (13).
- **Una palabra clave por frase:** subtítulo blanco y grueso de una a tres palabras; solo la más importante sale de otro color y un poco inclinada (20).
- **Una palabra a la vez:** solo la palabra que se está diciendo, blanca con contorno y en el mismo lugar; no debe tapar lo que la escena enseña (24).
- **Escribirlo en vivo:** si hay que copiar una frase, se escribe letra por letra en una ventana grande y sin marcas, al ritmo de la voz (27).

### Que la gente participe
- **Que participe quien mira:** el video le pide hacer algo real mientras lo ve, y le dice cuándo empezar, seguir y parar (12).
- **Cuenta regresiva real:** un círculo que se vacía segundo a segundo mientras la voz sigue contando; cambia de verde a amarillo cerca del final y termina en «¡YA!» (12).
- **Fantasma de la acción:** una silueta de luz hace antes el movimiento que sigue, para que se entienda qué hacer (12).
- **Video que se juega:** un test donde quien mira se da puntos; primero la regla en una frase, luego situaciones cortas y al final qué significa su total (19).
- **Pausa para contestar:** tras cada situación el fondo se desenfoca y se oscurece, salen las opciones y un reloj de 3 segundos; el sonido o un gesto cierra la pausa (19).
- **Resultados que se actúan:** cada rango de puntos tiene su color, un nombre corto y una escena chistosa, de lo tranquilo a lo grave; el último se guarda la sorpresa (19).
- **Lista para copiar:** el paso a paso sale con cantidades y descansos, y antes de cerrar se repite cómo empezar, para que alguien lo haga hoy mismo (21).
- **Escoger a la vista:** un marco recorre varias opciones, duda y se detiene en la correcta (21).
- **El paso que casi todos olvidan:** antes de cerrar, un dedo enseña en una pantalla sencilla qué hay que activar o revisar para que funcione (27).

### Finales
- **Repaso con premio:** al final cada punto regresa con un icono y 1 a 3 palabras que dicen para qué sirve; la última toma enseña todo el camino desde arriba (13).
- **Terminar como empezó, pero más grande:** la toma del inicio regresa y ahora uno son muchos (14).
- **Cerrar el círculo:** la primera imagen regresa al final y termina la acción que empezó (15).
- **Terminar con una decisión abierta:** la pregunta final se queda con el personaje dando la espalda a lo que quería, sin decir qué hará (16).
- **Final que pega con el inicio:** la última toma es casi la primera, así el video puede volver a empezar sin que se note (17).
- **Después de los errores, lo que sí funciona:** la última escena es la más cálida y da la respuesta en una frase (18).
- **Cerrar con cuidado y con tarea:** una frase seria aclara lo que sí está bien y lo que no, y luego se pide comentar el número y mandarlo a alguien (19).
- **La primera duda, ya resuelta:** al final regresa la escena del inicio, la idea equivocada se tacha en un segundo y se ve completa la respuesta correcta (20).
- **La palabra para comentar:** sale en pantalla el comentario ya escrito, recibe su palomita y enseguida se ve lo que gana quien lo escribe (21).
- **Dejar algo para la próxima vez:** la última frase habla del momento en que a quien mira le va a pasar eso, y se repite el gesto del inicio, ahora con otro significado (22).
- **El responsable ni se entera:** un corte corto enseña al culpable muy tranquilo en otro lugar y regresa a quien carga con las consecuencias; hace gracia y dan ganas de mandarlo (23).
- **Corto y con remate:** una sola idea en unos 20 segundos: afirmación, porqué y remate; la última palabra cae junto con el efecto más grande y ahí termina (25).
- **Lo bueno, después de lo malo:** a la mitad la escena sale a la luz del día y la voz da el lado bueno con un dato; así no queda como regaño (26).
- **Para quién es este video:** el final enseña una ventana de enviar con varios nombres inventados y se ilumina uno, mientras la voz describe a ese amigo que todos tienen (26).
- **El inicio, ya transformado:** regresa la primera escena con lo mismo en otro color y el personaje contento; el cambio se ve sin decirlo (27).
- **Resolver con un solo gesto:** el personaje usa la solución, todo lo que se perdía se detiene y su cuerpo vuelve a estar como al inicio (28).

### Formas de contar
Lo que más cambia un video es cómo se cuenta, no solo cómo se ve. Escoge la forma que mejor le quede al tema y varía de un video a otro. Si el usuario pide una, gana esa.

| Forma | Cómo va | Le queda a |
|---|---|---|
| **Explicación** | pregunta, causa, ejemplo y remate | por qué pasa algo |
| **Fábula** | un cuento con animales o cosas y luego la vida real | conducta, poder, dinero |
| **Test** | situaciones, puntos y resultados | cómo eres tú |
| **Reto** | quien mira hace algo mientras lo ve | cuerpo, memoria, ilusiones |
| **Lista con humor** | un chiste visual por punto y al final lo que sí funciona | errores, consejos, técnicas |
| **Historia real** | un personaje, una época y qué pasó | historia, inventos, casos raros |
| **Un objeto que actúa** | una cosa o un animal vive lo que nos pasa | emociones, hábitos |
| **Experimento** | qué probaron, qué pasó y qué significa | ciencia, psicología |
| **Comparación** | dos lados, un color para cada uno, y quién gana | mitos, decisiones, antes y después |
| **Paso a paso con datos** | un caso con cifras que crecen o bajan | dinero, tiempo, tamaños |

## Lo que NO se copia

- Personajes, logotipos, juegos, marcas o series reales: se diseñan **originales del mismo género** (el video 1 habla de un juego: el narrador puede nombrarlo, pero lo que se dibuja es propio). Ver paso 3 de `prompts/produccion.md`.
- Las marcas de agua o nombres de cuentas que aparecen en los videos de referencia.
- Los fotogramas de los videos de referencia están en `referencias/`: míralos antes de diseñar, pero no copies sus escenas tal cual; cada video nuevo tiene su propio mundo.

## Cómo se ve cada estilo

- 2D → `guias/estilo-2d.md`
- 2.5D → `guias/estilo-2.5d.md`
- 3D → `guias/estilo-3d.md`
- Videos que explican o enseñan (pasos, tutoriales, cómo funciona), en cualquier formato → `guias/estilo-explicativo.md`: fondo claro neutro, interfaces dibujadas, títulos de paso numerados
- La capa de subtítulos, etiquetas y cierre (común a los tres) → `guias/kit-visual.md`

## Reglas fijas de Mindlab IA (para 2D, 2.5D y 3D)
Salen de revisar videos hechos con este kit. Se suman a las 9 reglas y valen para los tres formatos.

1. **Gancho en movimiento.** El primer fotograma ya se mueve: la cámara entra rápido (bajando, girando, atravesando algo) y el personaje está haciendo algo (dormido que despierta, corriendo, cayendo). Nada de abrir en un plano quieto ni en un objeto suelto. Los primeros 1-3 s deciden si la gente se queda.
2. **Cada frase tiene su imagen.** Haz la tabla frase → imagen en `plan.md`: lo que dice la voz se ve en ese momento (si dice "envíaselo a ese amigo", sale el amigo). Nada de pared vacía, toma de relleno ni cámara viajando sin nada que contar.
3. **Varios escenarios en acción.** No todo en un solo set. Cuando la frase cambia de mundo (el día vs. la noche, el trabajo, la escuela, la calle, la casa de otro), crea un set nuevo o escenitas (dioramas) y viaja entre ellos. Los escenarios "pasan cosas": papeles que se apilan, coches que frenan, humo, una ventana que amanece, un reloj que vuela.
4. **Palabras grandes en lo que más pega.** Identifica los 6-12 momentos más fuertes (la revelación, las listas, el dato, la consecuencia, la orden final). Ahí NO va el subtítulo normal: van las palabras GRANDES, de color, **rectas** (sin inclinar), con un golpe de entrada (campo `big`, ver `kit-visual.md`). Una lista se dice palabra por palabra en grande ("EL TRABAJO" → "LOS ESTUDIOS" → …), cada una con su color y su imagen.
5. **Nada tapa a los personajes ni a lo que se muestra.** Subtítulos y palabras grandes viven en la franja de arriba (y ≈ 250-560); el encuadre deja ese aire libre. Cabezas, caras y objetos clave van por debajo. Si un primer plano sube la cabeza hasta el texto, aleja la cámara.
6. **Subtítulos revisados y legibles.** El texto de `words.json` = lo que dice la voz, bien escrito, con la puntuación normal (sin las comas de ritmo de la voz). El fondo va solo detrás de la palabra que se está diciendo y el resto lleva contorno oscuro, para leerse también sobre fondos claros (cielo, nieve, pared blanca).
7. **Personajes y cámara en movimiento.** Los personajes respiran, parpadean, cambian de cara y de brazos y dan saltitos en las palabras clave; la cámara viaja con intención (empuje lento, latigazo de 0,3-0,6 s entre escenas, órbita) y nunca deja un plano quieto.
8. **Explicar ≠ contar.** Si el video enseña algo (pasos, tutorial, cómo funciona), usa el modo explicativo (`guias/estilo-explicativo.md`): fondo claro neutro, presentador que señala, interfaces que se usan y títulos de paso numerados. Si cuenta una historia, usa el estilo normal con color libre (regla 7).
9. **Vista previa antes del render.** Se revisa en la vista previa (instantánea) y se renderiza solo cuando la persona lo pide: renderizar tarda varios minutos.
10. **Personajes nuevos en cada video.** Se diseñan desde cero a partir del guion, sin abrir ni copiar los videos anteriores (los ejemplos sirven solo para la técnica). En `plan.md`: quién es, edad, cuerpo, silueta, ropa de su oficio, época o lugar, tono de piel, cara y actitud. Cambiar solo el pelo o la playera de uno anterior no cuenta. **La variedad es de un video a otro.** Dentro del mismo video los personajes pueden parecerse; solo cuida que se entienda quién es quién. **Todos llevan cara y expresión, también los secundarios.** Única excepción: si los principales son animales y el tema trata sobre todo de ellos, las personas que salgan pueden ir simples o sin cara. Se repite un personaje solo si la persona lo pide.
11. **Que no parezca el mismo video.** Puedes repetir colores, pero no la misma combinación, luz y lugar por costumbre.

Detalle y casillas en `checklist.md`.

# Plan: ¿Por qué siempre dejas todo para mañana? (2.5D, 2.5d_cartoon + capa pro)

**Idea:** procrastinar no es flojera: es el cerebro huyendo de una emoción incómoda (alarma → alivio rápido con el celular) y tratando a tu "yo del futuro" como a un extraño. El truco: empezar solo 2 minutos, porque una tarea empezada se queda en la cabeza (efecto Zeigarnik).
**Datos verificables:** la procrastinación como problema de regulación emocional (Pychyl, Sirois); el "yo futuro" se procesa en el cerebro de forma parecida a un desconocido (Hershfield, fMRI 2009); ~20 % de los adultos son procrastinadores crónicos (Ferrari); efecto Zeigarnik (tareas interrumpidas se recuerdan más).
**Piel:** interior nocturno dramático (guias/estilo-2.5d.md): cuarto oscuro azul-violeta, una lámpara cálida que crea el único charco de luz, ventana con luna y ciudad. Personajes ilustrados con brillo (cabeza grande, ojos con dos brillos, mejillas, ropa con degradado), sin contorno grueso.

## Ancla
**Leo** en su escritorio: está en 8 de las 10 escenas. La cámara se va al "yo del futuro" y a la fila de 5 adultos, y siempre vuelve a él.

## Reparto
- **Leo** (original): chico joven sentado al escritorio, de la cintura para arriba (el escritorio tapa el resto). Cabeza ≈ 0,46 m (grande, estilo ilustrado), pelo castaño oscuro con tupé y dos mechones, sudadera mostaza con capucha y degradado, mejillas rosadas. Articulaciones visibles: hombros, codos y muñecas; los codos doblan hacia fuera y abajo.
  - Expresiones: `neutral`, `smile`, `nervous` (cejas arriba, boca ondulada, gota de sudor), `shock` (ojos grandes, boca "O"), `relief` (ojos cerrados en arco, sonrisa), `grin` (sonrisa abierta).
  - Brazos: `desk` (manos sobre la mesa), `push` (empuja algo a su derecha), `phone` (sostiene el celular frente al pecho; la pantalla le ilumina la cara de azul), `write` (lápiz en la mano derecha sobre la mesa), `up` (los dos brazos arriba, celebra).
  - Mirada: `look` −1…1 (las pupilas se mueven).
- **Leo del futuro**: el mismo dibujo, de pie y de cuerpo entero, en tonos azul-gris translúcidos con un borde de luz cian (se ve "distinto, ajeno"). Estados: `aparece` (pop 0,3 s + polvo), `confundido` (signo "?" encima), `carga` (la hoja le cae en las manos, expresión `shock`).
- **La tarea**: hoja flotante (papel crema con 3 renglones y 3 casillas). Estados: `quieta` (flota con vaivén), `amenaza` (crece ×1,6, se pone roja en el borde, tiembla), `empujada` (se va a la derecha y baja), `vuela` (arco de Leo al Leo del futuro), `orbita` (gira alrededor de la cabeza de Leo), `palomitas` (se marcan las casillas una a una, 0,15 s cada una), `hecha` (sello verde).
- **Alarma interna**: sirena roja sobre la cabeza de Leo con rayos que laten 4 veces por segundo y una luz roja real que tiñe el cuarto. Se apaga (encoge y desaparece en 0,3 s) cuando agarra el celular.
- **Escudo-cerebro**: cerebro rosa con un escudo azul delante ("te protege"); pop sobre la cabeza.
- **Cronómetro**: anillo grande que se llena (2 minutos) junto a la hoja.
- **Fila de 5 adultos** (originales): 5 personas de pie con el mismo acabado ilustrado, ropa y pelo distintos; una de ellas recibe el foco.

## Sets
1. **Cuarto de Leo, de noche:** suelo de madera, pared del fondo violeta oscura con un cuadro (montaña dibujada), pared izquierda con ventana (luna y luces de ciudad), estantería con libros, escritorio con laptop (pantalla azul que brilla), lámpara de escritorio cálida (cono de luz aditivo y luz puntual naranja). Ambiente: polvo que flota en el cono de luz, la luz de la laptop respira. Sonido: `room`.
2. **Escenario oscuro** (a 30 m del cuarto, en la oscuridad): suelo circular, 5 personas en arco, foco cenital que baja sobre una. Sonido: sin ambiente.

Cielo del motor apagado: fondo casi negro azulado, sin nubes ni niebla. Luz `golden` (cálida y baja) para todo; el cierre sube la luz cálida.

## Cámara (un solo riel `mnCam(t)` para todo el video)
- **Gancho:** empieza cerca de la hoja flotante y se abre (pull back) hasta Leo en plano medio.
- **flojera:** empuje lento a la cara; dof en los ojos.
- **alarma:** sube un poco y se sacude 7 fotogramas en "enciende".
- **celular:** se acerca al celular y la cara.
- **futuro:** travelling a la derecha hasta encuadrar a Leo y su yo del futuro.
- **deja:** sigue la hoja en su vuelo.
- **cinco:** barrido rápido (0,5 s) a la oscuridad del escenario; vista de los 5 y empuje al elegido cuando cae el foco.
- **truco:** barrido de vuelta al escritorio; plano medio con el cronómetro.
- **zeig:** rodea despacio a Leo mientras la hoja orbita.
- **cta:** se abre y sube un poco; luz cálida.

## Lenguaje visual
- Pop con rebote = algo aparece. Polvo (`puff`) = alguien aparece. Estallido (`burst`) = logro. Sacudida = alarma.
- Rojo = alarma/miedo; azul-cian = el futuro / la pantalla; dorado = la lámpara y el logro.

## Sonido
Tempo 92, tonalidad A. Curva: intriga (gancho) → asombro (no es flojera) → tensión (alarma) → juguetón (celular) → intriga (futuro) → juguetón (le deja el problema) → épico (1 de cada 5) → calma decidida (el truco) → asombro (Zeigarnik) → triunfal (cierre).

## Capa pro
- `hud` counter **"PARA MAÑANA"** 📄: 0 → 1 (mañana) → 2 (celular) → 3 (deja) → 0 (terminarla).
- `hud` timer **"SOLO 2 MIN"** desde "empieza": cuenta atrás desde 2:00 hasta el cierre.
- Etiquetas: "ALARMA INTERNA · miedo o aburrimiento" (roja), "TU YO DEL FUTURO · para tu cerebro, un extraño" (azul).
- Sellos: "No es flojera", "Alivio inmediato", "Sin culpa", "Efecto Zeigarnik".
- Número: 0 → 20 % "de los adultos, todo el tiempo".
- Cierre: "Envíaselo a quien siempre dice «mañana lo hago»".

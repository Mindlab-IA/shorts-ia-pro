# Plan: ¿Por qué el café te quita el sueño? (2D, flat2d + capa pro)

**Idea:** la cafeína no quita el cansancio: ocupa el lugar de la adenosina (la molécula del sueño) y el cerebro deja de notarlo; y dura horas.
**Piel:** noche cálida (guias/estilo-2d.md): pared morada con lámpara cálida, ventana con luna, reloj de pared; dentro del cerebro, fondo magenta-violeta con red neuronal que brilla.

## Reparto
- **Sofi** (original): mujer joven sentada a la mesa de la cocina, de la cintura para arriba. Cabeza redonda grande (r 100), media melena castaño oscuro, suéter turquesa con degradado, mejillas rosadas. Estados de ojos: `normal` (sonrisa leve) y `despierta` (ojos muy abiertos, pupilas pequeñas, ojeras, boca recta). Cambio instantáneo (lo tapa el parpadeo del corte o la palabra).
- **Taza** (original): taza roja con cara (ojos punto, sonrisa) y vapor que sube en bucle. Estados: `quieta`, `rebote` (resorte al decir "café"), `guiño` (en el cierre).
- **Adenosina**: bolas violeta `#9b6cff` con una "z" blanca, brillo suave. Estados: aparece (pop) → flota → entra en su receptor → sale expulsada → flota con brillo que late.
- **Cafeína**: bolas naranja `#ff9a3c` con un rayo. Estados: entra desde la derecha → flota → se sienta en el receptor.
- **Receptores**: 5 copas en U de neón cian sobre la membrana; al bloquearse cambian a naranja con un anillo que se expande.

## Sets
1. **Cocina de noche** (escenas hook, mitad, noche, cta): ventana izq. (cielo atardecer ↔ noche según la hora del reloj; la luna sube), reloj der., lámpara colgante con halo, mesa de madera abajo. Ambiente: vapor de la taza, estrellas que titilan. Sonido: `room`.
2. **Dentro del cerebro** (adeno, mas, bloquea, nota): fondo radial magenta → violeta oscuro, red neuronal con pulsos que viajan, membrana con 5 receptores abajo. Se oscurece cuando hay mucho sueño (con "Zzz") y se ilumina al bloquearse.

## Cámara (una función por set, continua entre escenas del mismo set)
- Hook: empuje lento hacia la cara; en los últimos 0,5 s **inmersión** en la cabeza (zoom ×3 con aceleración) → corte en el máximo zoom.
- Cerebro: arranca acercado (×1,8) y se abre en 0,75 s (sale "dentro" de la cabeza); luego deriva lenta ×1 → ×1,06.
- Vuelta a la cocina (corte duro: cambio de lugar). Empuje hacia el reloj en "cinco horas", vuelve al centro en "mitad", va a la ventana y el reloj en "tarde", y termina empujando hacia la taza.

## Lenguaje visual
- Pop con rebote = algo aparece. Anillo que se expande = algo encaja/bloquea. Brillo que late = "sigue ahí".
- Reloj: las agujas giran en 1,5 s para pasar horas; al "rebobinar" giran hacia atrás en 0,6 s.

## Capa pro
- `hud` counter **"SUEÑO QUE NOTAS"** (solo en el cerebro): 0 % → 30 % (adenosina) → 60 % (más) → 100 % (más sueño) → 0 % (bloquea).
- Etiquetas: "ADENOSINA · se acumula mientras estás despierto" (rojo), "CAFEÍNA · casi la misma forma" (dorado), "+5 horas" en el reloj.
- Sellos: "MÁS ADENOSINA = MÁS SUEÑO", "CASI LA MISMA FORMA", "NO LO NOTA", "SIGUES DESPIERTO".
- Número: 100 % → 50 % "de la cafeína sigue en tu cuerpo".
- Cierre: "Envíaselo a quien toma café de noche".

## Sonido
96 BPM en D. Curva: curious (gancho) → wonder (descubrir la adenosina) → calm (sueño) → playful (la cafeína engaña) → curious (no lo nota) → epic (la mitad sigue) → tense (despierto a las 10) → triumphant (cierre).

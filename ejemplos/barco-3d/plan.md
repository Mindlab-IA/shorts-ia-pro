# Plan: ¿Cómo flota un barco de acero? (3D, motor 3d + capa pro)

**Idea:** el acero pesa casi 8 veces más que el agua y una bola se hunde; pero el mismo acero en forma de caja hueca flota, porque lo que importa es cuánta agua aparta (principio de Arquímedes, hace más de 2.000 años): el agua empuja hacia arriba con el peso del agua apartada. Un barco es casi todo aire por dentro; si le entra agua, pierde ese aire y se hunde.
**Datos verificables:** densidad del acero ≈ 7,85 g/cm³ frente a 1 del agua ("casi ocho veces"); Arquímedes, siglo III a. C. ("más de dos mil años"); los portacontenedores más grandes superan las 200.000 toneladas de peso muerto (clase Ever Ace ≈ 235.000 t).
**Piel:** holograma científico (guias/estilo-3d.md, piel 1): fondo azul noche `#060b18`, niebla azul, el agua como una superficie de líneas cian que ondulan y un velo translúcido, el fondo del tanque como rejilla cian que se pierde en la niebla. Acero = naranja metálico `#ff9a3c` con borde que brilla; agua = cian `#4fd8ff`; aire = blanco-azulado que brilla.

## Ancla
El **tanque de agua**: una sola superficie infinita que está en todo el video. La cámara viaja por ella de izquierda a derecha y baja bajo el agua al final.

## Reparto (todo hecho con código)
- **Portacontenedores** (héroe): casco de 6,4 m visto en tres cuartos (proa curva, popa recta), mitad baja roja y alta azul oscuro, con aristas naranjas brillantes; puente blanco en la popa; 42 contenedores de colores. Estados: `flota` (cabecea con las olas), `rayos X` (el casco se vuelve translúcido y se ve el aire brillando dentro), `carga` (los contenedores aparecen en filas), `se llena` (agua cian sube por dentro), `se hunde` (baja hasta el fondo en 1,4 s con inclinación y burbujas).
- **Bola de acero**: esfera de 0,9 m de diámetro, metálica naranja. Estados: `cae` (desde 3 m), `choca` (anillo de salpicadura y gotas), `se hunde` (hasta el fondo en ~1,3 s).
- **Caja hueca**: la misma cantidad de acero como chapa plana que se pliega en una caja (4 paredes giran sobre sus bisagras en 0,6 s). Estados: `plana`, `plegada`, `baja al agua`, `flota` (cabecea).
- **Balanza**: plataforma flotante holográfica, poste y brazo. Izquierda: un cubo de acero; derecha: 8 cubos de agua (2×2×2) que aparecen uno a uno. Estados: `inclinada` (gana el acero) → `nivelada` (con 8 cubos de agua).
- **Columna de Arquímedes**: columna griega de líneas cian sobre una plataforma flotante (no es un retrato: es un símbolo).
- **Bloque de agua apartada**: cubo cian translúcido con aristas, del tamaño de la parte hundida de la caja; sale del agua y flota al lado.
- **Flechas**: empuje (cian, hacia arriba, debajo de la caja) y peso (naranja, hacia abajo, encima), crecen en 0,4 s y son iguales.
- **Burbujas y salpicaduras**: esferitas blancas que suben; anillo que se expande sobre el agua.

## Set
Una sola superficie de agua (60 × 40 m) con olas suaves en bucle; el fondo del tanque a 6 m (rejilla cian); niebla azul. De izquierda a derecha: balanza (x −8), bola y caja (x 0), columna (x 6), barco (x 16).

## Cámara (un solo riel)
- Gancho: casi a ras del agua junto a la proa del barco y sube a tres cuartos.
- Bola: barrido lateral a x 0; sigue la bola hacia abajo al hundirse.
- Ocho: travelling a la balanza; empuje lento.
- Caja: vuelve a x 0, sobre la chapa que se pliega; baja con ella hasta el agua.
- Arquímedes: travelling a la columna, mirando un poco hacia arriba.
- Aparta: plano a ras del agua (mitad arriba, mitad abajo) para ver la caja, el bloque apartado y las flechas.
- Hueco: travelling al barco con rayos X.
- Porta: se aleja y sube para ver el barco entero cargado.
- Hunde: sigue al barco hacia el fondo.
- Cierre: sube despacio y se abre: la caja flota arriba, el barco quedó en el fondo.

## Lenguaje visual
Naranja = acero / peso. Cian = agua / empuje. Blanco que brilla = aire. Anillo en el agua = algo entra. Burbujas = algo se hunde.

## Sonido
Tempo 88, tonalidad E. Curva: intriga (gancho) → tensión (la bola se hunde) → épico (×8) → asombro (la caja flota) → intriga (Arquímedes) → calma (la explicación) → asombro (aire) → épico (200.000 t) → oscuro (se hunde) → triunfal (cierre).

## Capa pro
- `hud` counter **"¿FLOTA?"**: — → NO (bola) → SÍ (caja) → SÍ (barco) → NO (se llena).
- Números: ×8 (balanza), 2.000 años (Arquímedes), 200.000 t (portacontenedores).
- Etiquetas: "ACERO", "AGUA APARTADA", "EMPUJE", "AIRE".
- Sellos: "Mismo acero, otra forma", "Empuje = agua apartada", "Casi todo es aire".
- Cierre: "Envíaselo a quien cree que flotan por magia".

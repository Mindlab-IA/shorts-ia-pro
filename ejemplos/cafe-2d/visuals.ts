// Escenas de "¿Por qué el café te quita el sueño?": cada una solo arma el mundo (world.ts) y lo conecta al tiempo.
// Las 4 escenas del cerebro y las 4 de la cocina usan la MISMA función de pose: entre ellas no hay salto.
const cfKitchenScene: Visual = { bg: '#160c2b', html: () => cfKitchenSvg(), anim: (tl, s) => cfRig(tl, s, cfKitchen(document.getElementById('sc-' + s.id)!)) };
const cfBrainScene: Visual = { bg: '#10041c', html: () => cfBrainSvg(), anim: (tl, s) => cfRig(tl, s, cfBrain(document.getElementById('sc-' + s.id)!)) };
defineVisuals({
  hook: cfKitchenScene, adeno: cfBrainScene, mas: cfBrainScene, bloquea: cfBrainScene, nota: cfBrainScene,
  mitad: cfKitchenScene, noche: cfKitchenScene, cta: cfKitchenScene,
});

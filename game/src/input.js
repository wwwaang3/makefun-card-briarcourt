// Unified mouse + keyboard input mapped onto 1280x720 logical canvas coordinates.

export function createInputController(canvas, handlers) {
  let pointerX = 640;
  let pointerY = 360;

  function toLogical(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const scale = Math.min(rect.width / 1280, rect.height / 720) || 1;
    const drawW = 1280 * scale;
    const drawH = 720 * scale;
    const offX = rect.left + (rect.width - drawW) * 0.5;
    const offY = rect.top + (rect.height - drawH) * 0.5;
    return {
      x: Math.max(0, Math.min(1280, (clientX - offX) / scale)),
      y: Math.max(0, Math.min(720, (clientY - offY) / scale)),
    };
  }

  function findHit(list, x, y) {
    for (let i = list.length - 1; i >= 0; i -= 1) {
      const box = list[i];
      if (x >= box.x && x <= box.x + box.w && y >= box.y && y <= box.y + box.h) {
        return box;
      }
    }
    return null;
  }

  function onPointerMove(ev) {
    const pt = toLogical(ev.clientX, ev.clientY);
    pointerX = pt.x;
    pointerY = pt.y;
    const hitboxes = handlers.getHitboxes();
    const btn = findHit(hitboxes.buttons, pt.x, pt.y);
    const card = btn ? null : findHit(hitboxes.handCards, pt.x, pt.y);
    const rival = btn || card ? null : findHit(hitboxes.rivals, pt.x, pt.y);
    handlers.onHover({
      x: pt.x,
      y: pt.y,
      buttonId: btn ? btn.id : null,
      cardIndex: card ? card.index : -1,
      rivalIndex: rival ? rival.index : -1,
    });
  }

  function onPointerDown(ev) {
    handlers.unlockAudio();
    const pt = toLogical(ev.clientX, ev.clientY);
    const hitboxes = handlers.getHitboxes();
    const btn = findHit(hitboxes.buttons, pt.x, pt.y);
    if (btn) {
      handlers.onButton(btn.id);
      return;
    }
    const card = findHit(hitboxes.handCards, pt.x, pt.y);
    if (card) {
      handlers.onCardClick(card.index);
      return;
    }
    const rival = findHit(hitboxes.rivals, pt.x, pt.y);
    if (rival) {
      handlers.onRivalSelect(rival.index);
    }
  }

  function onKeyDown(ev) {
    handlers.unlockAudio();
    const key = ev.key;
    if (['ArrowLeft', 'ArrowRight', ' ', 'Enter'].includes(key)) {
      ev.preventDefault();
    }
    handlers.onKey(key.toLowerCase(), ev);
  }

  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('keydown', onKeyDown);

  return {
    getPointer() { return { x: pointerX, y: pointerY }; },
    destroy() {
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    },
  };
}

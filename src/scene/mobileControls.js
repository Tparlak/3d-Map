// Multi-touch mobile driving controls & quick action bindings.
// Uses Pointer Events with pointer capture so users can hold gas + steer simultaneously
// and slide smoothly between left/right steering without lifting their thumb.

import {
  createEmptyInput,
  computeSteerFromPadOffset,
  isMobileViewport,
} from './inputState.js';

export function detectMobileClient() {
  const coarsePointer = Boolean(window.matchMedia?.('(pointer: coarse)')?.matches);
  const noHover = Boolean(window.matchMedia?.('(hover: none)')?.matches);
  const maxTouchPoints = Number(navigator?.maxTouchPoints || 0);
  return isMobileViewport({
    width: window.innerWidth,
    height: window.innerHeight,
    coarsePointer,
    noHover,
    maxTouchPoints,
  });
}

export function createMobileControls({
  onCycleCamera,
  onResetCar,
  onToggleMap,
  onCycleQuality,
  onTogglePrototype,
} = {}) {
  const input = createEmptyInput();
  const cleanups = [];

  const els = {
    root: document.getElementById('mobile-controls'),
    quickBar: document.getElementById('mobile-quick-bar'),
    steerPad: document.getElementById('mobile-steer-pad'),
    steerLeft: document.getElementById('btn-steer-left'),
    steerRight: document.getElementById('btn-steer-right'),
    gas: document.getElementById('btn-gas'),
    brake: document.getElementById('btn-brake'),
    handbrake: document.getElementById('btn-handbrake'),
    cam: document.getElementById('btn-cam'),
    reset: document.getElementById('btn-reset'),
    map: document.getElementById('btn-map'),
    quality: document.getElementById('btn-quality'),
    proto: document.getElementById('btn-proto'),
    cameraChip: document.getElementById('hud-camera-mode'),
  };

  const setActive = (el, active) => {
    if (!el) return;
    el.classList.toggle('is-active', active);
    el.setAttribute('aria-pressed', active ? 'true' : 'false');
  };

  const updateBodyFlag = () => {
    const mobile = detectMobileClient();
    document.body.dataset.mobileControls = mobile ? 'visible' : 'hidden';
    document.body.classList.toggle('is-mobile-ui', mobile);
  };
  updateBodyFlag();

  const onViewportChange = () => updateBodyFlag();
  window.addEventListener('resize', onViewportChange);
  window.addEventListener('orientationchange', onViewportChange);
  cleanups.push(() => window.removeEventListener('resize', onViewportChange));
  cleanups.push(() => window.removeEventListener('orientationchange', onViewportChange));

  // Steering pad with smooth thumb-slide between left and right
  let steerPointerId = null;

  const applySteer = (left, right) => {
    input.left = left;
    input.right = right;
    setActive(els.steerLeft, left);
    setActive(els.steerRight, right);
  };

  const updateSteerFromEvent = (e) => {
    if (!els.steerPad) return;
    const rect = els.steerPad.getBoundingClientRect();
    const { left, right } = computeSteerFromPadOffset(e.clientX - rect.left, rect.width, 0.08);
    applySteer(left, right);
  };

  const releaseSteer = () => {
    steerPointerId = null;
    applySteer(false, false);
  };

  if (els.steerPad) {
    const onSteerDown = (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      e.preventDefault();
      steerPointerId = e.pointerId;
      try {
        els.steerPad.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if capture is unsupported in synthetic events
      }
      updateSteerFromEvent(e);
    };
    const onSteerMove = (e) => {
      if (e.pointerId !== steerPointerId) return;
      e.preventDefault();
      updateSteerFromEvent(e);
    };
    const onSteerUp = (e) => {
      if (e.pointerId !== steerPointerId) return;
      releaseSteer();
    };
    const onContextMenu = (e) => e.preventDefault();

    els.steerPad.addEventListener('pointerdown', onSteerDown);
    els.steerPad.addEventListener('pointermove', onSteerMove);
    els.steerPad.addEventListener('pointerup', onSteerUp);
    els.steerPad.addEventListener('pointercancel', onSteerUp);
    els.steerPad.addEventListener('lostpointercapture', onSteerUp);
    els.steerPad.addEventListener('contextmenu', onContextMenu);
    cleanups.push(() => {
      els.steerPad.removeEventListener('pointerdown', onSteerDown);
      els.steerPad.removeEventListener('pointermove', onSteerMove);
      els.steerPad.removeEventListener('pointerup', onSteerUp);
      els.steerPad.removeEventListener('pointercancel', onSteerUp);
      els.steerPad.removeEventListener('lostpointercapture', onSteerUp);
      els.steerPad.removeEventListener('contextmenu', onContextMenu);
    });
  }

  // Pedal buttons tracking multiple pointer IDs safely
  const pedalReleases = [];
  const bindHoldButton = (el, keyName) => {
    if (!el) return;
    const activePointers = new Set();

    const sync = () => {
      const pressed = activePointers.size > 0;
      input[keyName] = pressed;
      setActive(el, pressed);
    };

    const releaseAllPointers = () => {
      if (activePointers.size === 0 && !input[keyName]) return;
      activePointers.clear();
      sync();
    };
    pedalReleases.push(releaseAllPointers);

    const onDown = (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      e.preventDefault();
      activePointers.add(e.pointerId);
      try {
        el.setPointerCapture(e.pointerId);
      } catch {
        // Ignore capture failure on synthetic events
      }
      sync();
    };
    const onUp = (e) => {
      if (!activePointers.has(e.pointerId)) return;
      activePointers.delete(e.pointerId);
      sync();
    };
    const onContextMenu = (e) => e.preventDefault();

    el.addEventListener('pointerdown', onDown);
    el.addEventListener('pointerup', onUp);
    el.addEventListener('pointercancel', onUp);
    el.addEventListener('lostpointercapture', onUp);
    el.addEventListener('contextmenu', onContextMenu);

    cleanups.push(() => {
      el.removeEventListener('pointerdown', onDown);
      el.removeEventListener('pointerup', onUp);
      el.removeEventListener('pointercancel', onUp);
      el.removeEventListener('lostpointercapture', onUp);
      el.removeEventListener('contextmenu', onContextMenu);
    });
  };

  bindHoldButton(els.gas, 'forward');
  bindHoldButton(els.brake, 'backward');
  bindHoldButton(els.handbrake, 'handbrake');

  // Safety release if app loses focus, switches tab, or exits screen
  const releaseAll = () => {
    releaseSteer();
    for (const fn of pedalReleases) fn();
  };
  const onVisChange = () => {
    if (document.hidden) releaseAll();
  };
  window.addEventListener('blur', releaseAll);
  document.addEventListener('visibilitychange', onVisChange);
  cleanups.push(() => window.removeEventListener('blur', releaseAll));
  cleanups.push(() => document.removeEventListener('visibilitychange', onVisChange));

  // Quick action buttons (native <button> clicks work for touch, mouse & keyboard)
  const bindTap = (el, handler) => {
    if (!el || !handler) return;
    const onClick = (e) => {
      e.preventDefault();
      handler();
    };
    el.addEventListener('click', onClick);
    cleanups.push(() => el.removeEventListener('click', onClick));
  };

  bindTap(els.cam, onCycleCamera);
  bindTap(els.cameraChip, onCycleCamera);
  bindTap(els.reset, onResetCar);
  bindTap(els.map, onToggleMap);
  bindTap(els.quality, onCycleQuality);
  bindTap(els.proto, onTogglePrototype);

  function syncState({ minimapVisible, prototypeVisible, qualityLabel } = {}) {
    if (typeof minimapVisible === 'boolean' && els.map) {
      els.map.setAttribute('aria-pressed', minimapVisible ? 'true' : 'false');
      els.map.classList.toggle('is-toggled-on', minimapVisible);
    }
    if (typeof prototypeVisible === 'boolean' && els.proto) {
      els.proto.setAttribute('aria-pressed', prototypeVisible ? 'true' : 'false');
      els.proto.classList.toggle('is-toggled-on', prototypeVisible);
    }
    if (qualityLabel && els.quality) {
      const labelEl = els.quality.querySelector('.quick-btn-label');
      if (labelEl) labelEl.textContent = qualityLabel;
      els.quality.setAttribute('aria-label', `Kalite profilini değiştir: ${qualityLabel}`);
    }
  }

  function dispose() {
    releaseAll();
    for (const fn of cleanups) fn();
    cleanups.length = 0;
  }

  return {
    input,
    releaseAll,
    syncState,
    dispose,
  };
}

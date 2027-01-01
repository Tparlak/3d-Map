// Pure, DOM-free input & mobile detection helpers for driving controls and quality defaults.

export function createEmptyInput() {
  return {
    forward: false,
    backward: false,
    left: false,
    right: false,
    handbrake: false,
  };
}

export function mergeInputs(keyboard = {}, touch = {}) {
  return {
    forward: Boolean(keyboard.forward || touch.forward),
    backward: Boolean(keyboard.backward || touch.backward),
    left: Boolean(keyboard.left || touch.left),
    right: Boolean(keyboard.right || touch.right),
    handbrake: Boolean(keyboard.handbrake || touch.handbrake),
  };
}

/**
 * Maps a horizontal pointer offset inside the steering pad [0, width]
 * into discrete left/right steering flags with a small neutral center gap.
 */
export function computeSteerFromPadOffset(localX, width, deadzoneRatio = 0.08) {
  if (!Number.isFinite(localX) || !Number.isFinite(width) || width <= 0) {
    return { left: false, right: false };
  }
  const normalized = localX / width; // 0 = far left, 0.5 = center, 1 = far right
  const halfDead = Math.max(0, Math.min(0.25, deadzoneRatio * 0.5));
  if (normalized < 0.5 - halfDead) {
    return { left: true, right: false };
  }
  if (normalized > 0.5 + halfDead) {
    return { left: false, right: true };
  }
  return { left: false, right: false };
}

export function isMobileViewport({
  width = 1280,
  height = 720,
  coarsePointer = false,
  noHover = false,
  maxTouchPoints = 0,
} = {}) {
  if (coarsePointer && (noHover || maxTouchPoints > 0)) return true;
  if (width <= 900 || height <= 520) return true;
  return false;
}

export function resolveDefaultQuality({
  isSoftwareGl = false,
  isMobile = false,
  requestedQuality = null,
  availableProfiles = ['low', 'medium', 'high', 'ultra'],
} = {}) {
  if (requestedQuality && availableProfiles.includes(requestedQuality)) {
    return requestedQuality;
  }
  if (isSoftwareGl) return 'low';
  if (isMobile) return 'medium';
  return 'high';
}

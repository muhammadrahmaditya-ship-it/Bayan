export const NB_EASE = [0.22, 1, 0.36, 1] as const;

export const NB_SPRING = {
  type: 'spring' as const,
  stiffness: 480,
  damping: 34,
  mass: 0.78,
};

export const NB_QUICK_TRANSITION = {
  duration: 0.16,
  ease: NB_EASE,
};

export const NB_PANEL_TRANSITION = {
  duration: 0.2,
  ease: NB_EASE,
};

export const NB_DIAGRAM_TRANSITION = {
  duration: 0.28,
  ease: NB_EASE,
};

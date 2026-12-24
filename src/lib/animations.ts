export const easeExpoOut = [0.16, 1, 0.3, 1] as const;
export const easeQuartInOut = [0.76, 0, 0.24, 1] as const;

export const TRANSITION_CURTAIN_DELAY = 1;
export const TRANSITION_CURTAIN_LIFT = 0.9;
export const TRANSITION_CONTENT_FADE_DURATION = 0.6;
export const TRANSITION_CONTENT_FADE_DELAY = TRANSITION_CURTAIN_DELAY;
export const TRANSITION_CONTENT_DELAY = TRANSITION_CURTAIN_DELAY + TRANSITION_CURTAIN_LIFT;

export const FIRST_LOAD_FADE_DELAY = 0.15;

export const fadeUpVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      delay,
      ease: easeExpoOut,
    },
  }),
};

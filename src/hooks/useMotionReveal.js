const useMotionReveal = (animation = 'fade-in', delay = 0, duration = 0.8) => {
  const premiumEasing = [0.25, 0.1, 0.25, 1];

  const variants = {
    'fade-in': {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: { duration, delay, ease: premiumEasing }
      }
    },
    'slide-up': {
      hidden: { opacity: 0, y: 50 },
      visible: {
        opacity: 1,
        y: 0,
        transition: { duration, delay, ease: premiumEasing }
      }
    },
    'slide-down': {
      hidden: { opacity: 0, y: -50 },
      visible: {
        opacity: 1,
        y: 0,
        transition: { duration, delay, ease: premiumEasing }
      }
    },
    'slide-left': {
      hidden: { opacity: 0, x: 50 },
      visible: {
        opacity: 1,
        x: 0,
        transition: { duration, delay, ease: premiumEasing }
      }
    },
    'slide-right': {
      hidden: { opacity: 0, x: -50 },
      visible: {
        opacity: 1,
        x: 0,
        transition: { duration, delay, ease: premiumEasing }
      }
    },
    'scale': {
      hidden: { opacity: 0, scale: 0.92 },
      visible: {
        opacity: 1,
        scale: 1,
        transition: { duration, delay, ease: premiumEasing }
      }
    },
    'scale-up': {
      hidden: { opacity: 0, scale: 0.85 },
      visible: {
        opacity: 1,
        scale: 1,
        transition: { duration, delay, ease: premiumEasing }
      }
    },
    'slide-scale': {
      hidden: { opacity: 0, y: 40, scale: 0.95 },
      visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration, delay, ease: premiumEasing }
      }
    }
  };

  return {
    variants: variants[animation] || variants['fade-in'],
    initial: "hidden",
    whileInView: "visible",
    viewport: {
      once: true,
      amount: 0.1,
      margin: "0px 0px -100px 0px"
    }
  };
};

export default useMotionReveal;

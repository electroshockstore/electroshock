import { useRevealOnScroll } from './useRevealOnScroll';

const useScrollReveal = ({ delay = 0 } = {}) => {
  return useRevealOnScroll(delay);
};

export default useScrollReveal;

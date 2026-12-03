import { motion } from 'framer-motion';
import useMotionReveal from '../../hooks/useMotionReveal';

const MotionReveal = ({
  animation = 'fade-in',
  delay = 0,
  duration = 0.6,
  as = 'div',
  children,
  className = '',
  ...props
}) => {
  const motionProps = useMotionReveal(animation, delay, duration);
  const MotionComponent = motion[as];

  return (
    <MotionComponent
      {...motionProps}
      className={className}
      {...props}
    >
      {children}
    </MotionComponent>
  );
};

export default MotionReveal;

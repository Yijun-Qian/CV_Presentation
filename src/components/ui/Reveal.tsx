import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * 进入视口时上浮淡入。
 * 配合 App 中的 <MotionConfig reducedMotion="user">，
 * 系统开启「减少动态效果」时会自动降级。
 */
export function Reveal({ children, className, delay = 0 }: RevealProps): ReactNode {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

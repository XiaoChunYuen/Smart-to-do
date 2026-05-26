import { motion, AnimatePresence, Variants } from 'framer-motion';
import { ReactNode } from 'react';

interface CollapseTransitionProps {
  isOpen: boolean;
  children: ReactNode;
  className?: string;
  duration?: number;
  /** 是否启用阴影增强效果 */
  shadow?: boolean;
  /** 简化模式：仅高度+透明度，无内容位移动画 */
  simple?: boolean;
}

const easeOutQuad: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94];
const DEFAULT_DURATION = 600;

export function CollapseTransition({
  isOpen,
  children,
  className = '',
  duration = DEFAULT_DURATION,
  shadow = false,
  simple = false,
}: CollapseTransitionProps) {
  const durationSec = duration / 1000;

  const containerVariants: Variants = {
    collapsed: {
      height: 0,
      opacity: 0,
      boxShadow: shadow ? '0 0 0 rgba(0, 0, 0, 0)' : undefined,
      transition: {
        height: { duration: durationSec, ease: easeOutQuad },
        opacity: { duration: durationSec * 0.6, ease: easeOutQuad },
        boxShadow: shadow ? { duration: durationSec * 0.5, ease: easeOutQuad } : undefined,
      },
    },
    expanded: {
      height: 'auto',
      opacity: 1,
      boxShadow: shadow ? '0 10px 40px -10px rgba(0, 0, 0, 0.12)' : undefined,
      transition: {
        height: { duration: durationSec, ease: easeOutQuad },
        opacity: { duration: durationSec * 0.75, ease: easeOutQuad, delay: 0.05 },
        boxShadow: shadow ? { duration: durationSec, ease: easeOutQuad, delay: 0.1 } : undefined,
      },
    },
  };

  const contentVariants: Variants = {
    collapsed: {
      opacity: 0,
      y: simple ? 0 : -8,
      transition: {
        opacity: { duration: durationSec * 0.5, ease: easeOutQuad },
        y: { duration: durationSec * 0.6, ease: easeOutQuad },
      },
    },
    expanded: {
      opacity: 1,
      y: 0,
      transition: {
        opacity: { duration: durationSec * 0.875, ease: easeOutQuad, delay: 0.05 },
        y: { duration: durationSec, ease: easeOutQuad, delay: 0.05 },
      },
    },
  };

  return (
    <AnimatePresence initial={false} mode="wait">
      {isOpen && (
        <motion.div
          key="collapse-container"
          initial="collapsed"
          animate="expanded"
          exit="collapsed"
          variants={containerVariants}
          style={{ overflow: 'hidden', borderRadius: shadow ? 'inherit' : undefined }}
          className={className}
        >
          <motion.div
            key="collapse-content"
            variants={contentVariants}
            initial="collapsed"
            animate="expanded"
            exit="collapsed"
            style={{ willChange: 'transform, opacity' }}
          >
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

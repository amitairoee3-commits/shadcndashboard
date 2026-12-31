

import { motion, useReducedMotion, Variants } from 'framer-motion';
import type { ReactNode } from 'react';

// ====== Motion Variants ======

const wrapperVariants: Variants = {
  hidden: { opacity: 1, y: 4 },
  show: { opacity: 1, y: 0 },
};

const tableBodyVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.03,
    },
  },
};

const tableRowVariants: Variants = {
  hidden: { opacity: 1, y: 6 },
  visible: { opacity: 1, y: 0 },
};

// ====== Animated Table Wrapper ======

interface AnimatedTableWrapperProps {
  children: ReactNode;
  className?: string;
}

const AnimatedTableWrapper = ({ children, className }: AnimatedTableWrapperProps) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      variants={wrapperVariants}
      initial={prefersReducedMotion ? false : 'hidden'}
      animate="show"
      transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// ====== Animated Table Body ======

interface AnimatedTableBodyProps {
  children: ReactNode;
  className?: string;
}

const AnimatedTableBody = ({ children, className }: AnimatedTableBodyProps) => {
  return (
    <motion.tbody
      variants={tableBodyVariants}
      initial="hidden"
      animate="show"
      className={className}
    >
      {children}
    </motion.tbody>
  );
};

// ====== Animated Table Row ======

interface AnimatedTableRowProps {
  children: ReactNode;
  className?: string;
  index: number;
}

const AnimatedTableRow = ({ children, className, index }: AnimatedTableRowProps) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.tr
      variants={tableRowVariants}
      initial={prefersReducedMotion ? false : 'hidden'}
      animate="visible"
      transition={{
        duration: prefersReducedMotion ? 0 : 0.2,
        ease: 'easeOut',
        delay: prefersReducedMotion ? 0 : Math.min(index * 0.03, 0.18),
      }}
      className={className}
    >
      {children}
    </motion.tr>
  );
};

// ====== Exports ======

export { AnimatedTableWrapper, AnimatedTableBody, AnimatedTableRow };

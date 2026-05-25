import { Children, isValidElement, type ReactNode } from 'react';
import styles from './SplitText.module.css';

interface SplitTextProps {
  children:  ReactNode;
  className?: string;
  delay?:     number;    // delay base en segundos
  stagger?:   number;    // tiempo entre letras
}

/**
 * Envuelve cada letra del children en <span> animable.
 * Usa CSS animation con transition-delay calculada por índice.
 * Soporta strings, fragments y mezcla con elementos JSX (em, br, etc).
 */
export const SplitText = ({ children, className = '', delay = 0, stagger = 0.025 }: SplitTextProps) => {
  let idx = 0;

  const split = (node: ReactNode): ReactNode => {
    if (typeof node === 'string') {
      return Array.from(node).map((char, i) => {
        const localIdx = idx++;
        return (
          <span
            key={`${char}-${localIdx}-${i}`}
            className={styles.letter}
            style={{ animationDelay: `${delay + localIdx * stagger}s` }}
          >
            {char === ' ' ? ' ' : char}
          </span>
        );
      });
    }
    if (Array.isArray(node))      return node.map(split);
    if (isValidElement(node)) {
      const el = node as React.ReactElement<{ children?: ReactNode }>;
      const innerChildren = Children.map(el.props.children, split);
      const Tag = el.type as React.ElementType;
      return <Tag key={`el-${idx++}`} {...(el.props as object)}>{innerChildren}</Tag>;
    }
    return node;
  };

  return <span className={className}>{split(children)}</span>;
};

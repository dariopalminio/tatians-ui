// DividerProps.ts

export interface DividerProps {
  /** Dirección del divisor: horizontal (por defecto) o vertical */
  orientation?: 'horizontal' | 'vertical';
  /** Elemento base: 'hr' (por defecto), 'div', 'span', etc. */
  as?: keyof JSX.IntrinsicElements;
  /** Clase CSS personalizada */
  className?: string;
  /** Estilos en línea opcionales */
  style?: React.CSSProperties;
  /** Test ID para pruebas automatizadas */
  testId?: string;
}

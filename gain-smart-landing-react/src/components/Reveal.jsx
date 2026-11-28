import { useReveal } from '../hooks/useReveal.js';

// Wrapper that renders any element with the scroll-reveal behaviour.
export default function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const ref = useReveal();
  return (
    <Tag ref={ref} className={`${className} reveal`.trim()} {...rest}>
      {children}
    </Tag>
  );
}

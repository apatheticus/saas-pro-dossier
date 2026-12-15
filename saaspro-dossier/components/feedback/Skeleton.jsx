export function Skeleton({ width = '100%', height = 14, radius = 8, circle, style }) {
  return (
    <span style={{ display: 'block', width: circle ? height : width, height,
      borderRadius: circle ? '50%' : radius,
      background: 'var(--skeleton-fill)',
      backgroundSize: '200% 100%', animation: 'var(--skeleton-motion)', ...style }} />
  );
}

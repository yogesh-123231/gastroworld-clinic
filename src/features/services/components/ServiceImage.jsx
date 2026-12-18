import Image from 'next/image';

// Last content row (including a small safety margin) in the 800 x 1100 canvases.
// Keep the original width and top edge, excluding only blank rows on mobile.
const contentHeights = {
  65: 704, 66: 1044, 67: 974, 69: 643, 70: 866, 72: 797, 73: 753, 74: 689,
  77: 625, 80: 552, 81: 627, 82: 558, 83: 737, 84: 515, 85: 625, 86: 673,
};

export default function ServiceImage({ src, alt, className, priority }) {
  const id = src.match(/\/Untitled-design-(\d+)\.jpg$/)?.[1];
  const height = contentHeights[id];
  const crop = height ? 'max-md:aspect-[var(--service-ratio)] max-md:object-cover max-md:object-top' : '';
  return (
    <Image src={src} alt={alt} width={800} height={800} priority={priority}
      style={height ? { '--service-ratio': `800 / ${height}` } : undefined}
      className={`${className} ${crop}`} />
  );
}

import { useState } from 'react';
import { ImageOffIcon } from 'lucide-react';
import { cn } from '@linearbits/sdk/ui';
import { paintingUrl } from '../paths';

type RoomPaintingProps = {
  readonly keys: readonly string[];
  readonly alt: string;
  readonly className?: string;
};

export function RoomPainting(props: RoomPaintingProps) {
  return <PaintingSequence key={JSON.stringify(props.keys)} {...props} />;
}

function PaintingSequence({ keys, alt, className }: RoomPaintingProps) {
  const [index, setIndex] = useState(0);
  const key = keys[index];
  if (!key) {
    return (
      <span
        role={alt ? 'img' : undefined}
        aria-label={alt || undefined}
        data-painting="missing"
        className={cn('grid place-items-center bg-panel2 text-ink3', className)}
      >
        <ImageOffIcon aria-hidden="true" className="size-6" />
      </span>
    );
  }
  return (
    <img
      key={key}
      src={paintingUrl(key)}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={className}
      onError={() => setIndex((at) => at + 1)}
    />
  );
}

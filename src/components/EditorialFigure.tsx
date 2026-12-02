interface EditorialFigureProps {
  src: string;
  alt: string;
  caption?: string;
  priority?: boolean;
}

export function EditorialFigure({ src, alt, caption, priority = false }: EditorialFigureProps) {
  return (
    <figure className="editorial-figure">
      <div className="editorial-figure-img-wrap">
        <img
          src={src}
          alt={alt}
          width={1280}
          height={859}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : 'auto'}
          className="editorial-figure-img"
        />
      </div>
      {caption && <figcaption className="editorial-figure-caption">{caption}</figcaption>}
    </figure>
  );
}

import { useCallback, useEffect, useMemo, useState } from 'react';
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { gallery, type GalleryCategory } from '@/data/gallery';
import { useReveal } from '@/hooks/useReveal';
import './Gallery.css';

type Filter = 'all' | GalleryCategory;

const filters: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'electrical', label: 'Electrical' },
  { id: 'hvac', label: 'HVAC' },
  { id: 'fire', label: 'Fire Protection' },
];

export default function Gallery() {
  const ref = useReveal<HTMLElement>();
  const [filter, setFilter] = useState<Filter>('all');
  const [open, setOpen] = useState<number | null>(null);

  const items = useMemo(() => (filter === 'all' ? gallery : gallery.filter((g) => g.category === filter)), [filter]);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (dir: 1 | -1) => setOpen((i) => (i === null ? i : (i + dir + items.length) % items.length)),
    [items.length],
  );

  useEffect(() => {
    if (open === null) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, close, step]);

  const current = open !== null ? items[open] : null;

  return (
    <section id="gallery" ref={ref} className="section section--dark gallery" aria-labelledby="gallery-title">
      <div className="container">
        <div className="section-head section-head--split">
          <div>
            <p className="eyebrow reveal">Site Gallery</p>
            <h2 id="gallery-title" className="reveal" style={{ marginTop: 16 }}>
              Work on the ground.
            </h2>
          </div>
          <div className="gallery__filters reveal" role="group" aria-label="Filter gallery">
            {filters.map((f) => (
              <button
                key={f.id}
                className={filter === f.id ? 'is-active' : ''}
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
                <span>{f.id === 'all' ? gallery.length : gallery.filter((g) => g.category === f.id).length}</span>
              </button>
            ))}
          </div>
        </div>

        <ul className="gallery__grid">
          {items.map((g, i) => (
            <li key={g.src} className={`gallery__item gallery__item--${g.category}`}>
              <button onClick={() => setOpen(i)} aria-label={`Open image: ${g.caption}`}>
                <img src={g.src} alt={g.caption} loading="lazy" decoding="async" />
                <span className="gallery__cap">
                  {g.caption}
                  <Expand size={16} aria-hidden="true" />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {current && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={current.caption} onClick={close}>
          <button className="lightbox__close" onClick={close} aria-label="Close" autoFocus>
            <X />
          </button>
          <button
            className="lightbox__nav lightbox__nav--prev"
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            aria-label="Previous image"
          >
            <ChevronLeft size={30} />
          </button>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={current.src} alt={current.caption} />
            <figcaption>
              <span>
                {String((open ?? 0) + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
              </span>
              {current.caption}
            </figcaption>
          </figure>
          <button
            className="lightbox__nav lightbox__nav--next"
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            aria-label="Next image"
          >
            <ChevronRight size={30} />
          </button>
        </div>
      )}
    </section>
  );
}

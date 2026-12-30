import React, { useCallback, useEffect, useRef, useState } from 'react';
import { BookPage } from './pages';

const INDEX_PAGE = 2;
const OPENING_DELAY_MS = 3600;
const STAGGER_MS = 70;
const SWIPE_PX = 50;
const SINGLE_PAGE_QUERY = '(max-width: 820px), (orientation: portrait)';

const useMediaQuery = (query: string): boolean => {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setMatches(media.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, [query]);
  return matches;
};

const Sheet: React.FC<{ page: BookPage; number: number; visible: boolean; openPage: (page: number) => void }> = ({
  page, number, visible, openPage,
}) => {
  if (page.isCover) return <div className="sheet" inert={!visible}>{page.render(openPage)}</div>;
  return (
    <section className="sheet paper" inert={!visible}>
      <div className="content">
        {page.chapter && <h2>{page.chapter}</h2>}
        {page.render(openPage)}
      </div>
      <footer>{number}</footer>
    </section>
  );
};

const Book: React.FC<{ pages: BookPage[] }> = ({ pages }) => {
  const singlePage = useMediaQuery(SINGLE_PAGE_QUERY);
  // `from` is the page we turned away from; it sets the order leaves move in.
  const [{ page, from }, setPosition] = useState({ page: 0, from: 0 });
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  // A leaf is one physical sheet. On small screens only its front is printed.
  const leafCount = singlePage ? pages.length : pages.length / 2;
  const turnedAt = (p: number) => (singlePage ? p : Math.ceil(p / 2));
  const turned = turnedAt(page);
  const turnedBefore = turnedAt(from);
  const lastTurn = singlePage ? leafCount - 1 : leafCount;

  const openPage = useCallback((next: number) => {
    setPosition((current) => ({ page: next, from: current.page }));
  }, []);

  const turnTo = useCallback((leaf: number) => {
    if (leaf < 0 || leaf > lastTurn) return;
    openPage(singlePage ? leaf : Math.max(0, leaf * 2 - 1));
  }, [lastTurn, openPage, singlePage]);

  // Landing: once the cover has been drawn, the book opens itself to the index.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setPosition((current) => (current.page === 0 ? { page: INDEX_PAGE, from: 0 } : current));
    }, OPENING_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest('input, textarea')) return;
      if (e.key === 'ArrowRight') turnTo(turned + 1);
      if (e.key === 'ArrowLeft') turnTo(turned - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [turnTo, turned]);

  const onTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart.current) return;
    const dx = e.changedTouches[0].clientX - touchStart.current.x;
    const dy = e.changedTouches[0].clientY - touchStart.current.y;
    touchStart.current = null;
    if (Math.abs(dx) > SWIPE_PX && Math.abs(dx) > Math.abs(dy) * 1.5) turnTo(turned + (dx < 0 ? 1 : -1));
  };

  const delayFor = (leaf: number) => {
    const order = turned >= turnedBefore ? leaf - turnedBefore : turnedBefore - 1 - leaf;
    const moving = order >= 0 && order < Math.abs(turned - turnedBefore);
    return moving ? order * STAGGER_MS : 0;
  };

  const closed = turned === 0 ? 'front' : !singlePage && turned === leafCount ? 'back' : 'open';

  return (
    <main className={`desk ${singlePage ? 'single' : 'spread'}`}>
      <div
        className={`book ${closed}`}
        onClick={turned === 0 ? () => openPage(INDEX_PAGE) : undefined}
        onTouchStart={(e) => { touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }}
        onTouchEnd={onTouchEnd}
      >
        {Array.from({ length: leafCount }, (_, leaf) => {
          const isTurned = leaf < turned;
          const front = singlePage ? leaf : leaf * 2;
          const back = front + 1;
          return (
            <div
              key={leaf}
              className={`leaf ${isTurned ? 'turned' : ''}`}
              style={{ zIndex: isTurned ? leaf : leafCount - leaf, '--delay': `${delayFor(leaf)}ms` } as React.CSSProperties}
            >
              <div className="face">
                <Sheet page={pages[front]} number={front} visible={leaf === turned} openPage={openPage} />
              </div>
              <div className="face reverse">
                {singlePage
                  ? <div className="sheet paper" inert />
                  : <Sheet page={pages[back]} number={back} visible={leaf === turned - 1} openPage={openPage} />}
              </div>
            </div>
          );
        })}
      </div>

      <nav aria-label="Book">
        <button type="button" onClick={() => turnTo(turned - 1)} disabled={turned === 0}>Previous page</button>
        <button type="button" className="to-index" onClick={() => openPage(INDEX_PAGE)}>
          {turned === 0 ? 'Open the book' : 'Index'}
        </button>
        <button type="button" onClick={() => turnTo(turned + 1)} disabled={turned === lastTurn}>Next page</button>
      </nav>
    </main>
  );
};

export default Book;

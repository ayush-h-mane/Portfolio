import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { ScrollTrigger, scrollToSection } from '../utils/smoothScroll';
import { Magnet } from './reactbits';

export const BackToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const st = ScrollTrigger.create({
      start: 420,
      end: 'max',
      onEnter: () => setVisible(true),
      onLeaveBack: () => setVisible(false),
    });
    setVisible(window.scrollY > 420);
    return () => st.kill();
  }, []);

  return (
    <div
      className={`back-to-top-wrap ${visible ? 'back-to-top-wrap--visible' : ''}`}
      aria-hidden={!visible}
    >
      <Magnet strength={4}>
        <button
          type="button"
          onClick={() => scrollToSection(0)}
          tabIndex={visible ? 0 : -1}
          aria-label="Back to top"
          title="Back to top"
          className="back-to-top-btn"
        >
          <ArrowUp size={17} />
        </button>
      </Magnet>
    </div>
  );
};

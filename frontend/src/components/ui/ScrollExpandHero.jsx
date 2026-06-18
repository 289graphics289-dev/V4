import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const LERP_FACTOR = 0.08; // controls smoothness — lower = more smooth/slow

const lerp = (a, b, t) => a + (b - a) * t;

const ScrollExpandHero = ({
  mediaType = 'image',
  mediaSrc,
  bgImageSrc,
  title,
  date,
  textBlend,
  accentSecondWord,
  children,
}) => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showContent, setShowContent] = useState(false);
  const [isMobileState, setIsMobileState] = useState(false);

  // Refs hold mutable values that don't need to trigger re-renders
  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const mediaFullyExpandedRef = useRef(false);
  const rafRef = useRef(null);
  const touchStartYRef = useRef(0);

  // RAF loop: smoothly lerp currentProgress toward targetProgress each frame
  useEffect(() => {
    const animate = () => {
      const current = currentProgressRef.current;
      const target = targetProgressRef.current;
      const diff = Math.abs(target - current);

      if (diff > 0.0005) {
        const next = lerp(current, target, LERP_FACTOR);
        currentProgressRef.current = next;
        setScrollProgress(next);

        // Trigger state changes at thresholds
        if (next >= 0.999 && !mediaFullyExpandedRef.current) {
          mediaFullyExpandedRef.current = true;
          setShowContent(true);
        } else if (next < 0.75 && mediaFullyExpandedRef.current) {
          // allow collapsing when scrolling back
        }
        if (next < 0.75) {
          setShowContent(false);
        }
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  useEffect(() => {
    const handleWheel = (e) => {
      if (mediaFullyExpandedRef.current && e.deltaY < 0 && window.scrollY <= 5) {
        mediaFullyExpandedRef.current = false;
      } else if (!mediaFullyExpandedRef.current) {
        e.preventDefault();

        // deltaMode 1 = line scroll (mouse wheel), 0 = pixel (trackpad)
        // Normalize so both feel similar
        const rawDelta = e.deltaMode === 1 ? e.deltaY * 20 : e.deltaY;
        const scrollDelta = rawDelta * 0.00045;
        const newTarget = Math.min(Math.max(targetProgressRef.current + scrollDelta, 0), 1);
        targetProgressRef.current = newTarget;
      }
    };

    const handleTouchStart = (e) => {
      touchStartYRef.current = e.touches[0].clientY;
    };

    const handleTouchMove = (e) => {
      if (!touchStartYRef.current) return;

      const touchY = e.touches[0].clientY;
      const deltaY = touchStartYRef.current - touchY;

      if (mediaFullyExpandedRef.current && deltaY < -20 && window.scrollY <= 5) {
        mediaFullyExpandedRef.current = false;
        e.preventDefault();
      } else if (!mediaFullyExpandedRef.current) {
        e.preventDefault();
        const scrollFactor = deltaY < 0 ? 0.008 : 0.005;
        const newTarget = Math.min(Math.max(targetProgressRef.current + deltaY * scrollFactor, 0), 1);
        targetProgressRef.current = newTarget;
        touchStartYRef.current = touchY;
      }
    };

    const handleTouchEnd = () => {
      touchStartYRef.current = 0;
    };

    const handleScroll = () => {
      if (!mediaFullyExpandedRef.current) {
        window.scrollTo(0, 0);
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('touchstart', handleTouchStart, { passive: false });
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('touchend', handleTouchEnd);

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, []);

  useEffect(() => {
    const checkIfMobile = () => setIsMobileState(window.innerWidth < 768);
    checkIfMobile();
    window.addEventListener('resize', checkIfMobile);
    return () => window.removeEventListener('resize', checkIfMobile);
  }, []);

  const mediaWidth = 300 + scrollProgress * (isMobileState ? 650 : 1250);
  const mediaHeight = 400 + scrollProgress * (isMobileState ? 200 : 400);
  const textTranslateX = scrollProgress * (isMobileState ? 180 : 150);

  const firstWord = title ? title.split(' ')[0] : '';
  const restOfTitle = title ? title.split(' ').slice(1).join(' ') : '';

  return (
    <div className='transition-colors duration-700 ease-in-out overflow-x-hidden'>
      <section className='relative flex flex-col items-center justify-start min-h-[100dvh]'>
        <div className='relative w-full flex flex-col items-center min-h-[100dvh]'>
          {/* Background fades out as scroll progresses */}
          <div
            className='absolute inset-0 z-0 h-full'
            style={{ opacity: 1 - scrollProgress }}
          >
            <img
              src={bgImageSrc}
              alt='Background'
              className='w-screen h-screen object-cover object-center'
            />
            <div className='absolute inset-0 bg-black/30' />
          </div>

          <div className='container mx-auto flex flex-col items-center justify-start relative z-10'>
            <div className='flex flex-col items-center justify-center w-full h-[100dvh] relative'>
              {/* Expanding image */}
              <div
                className='absolute z-0 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-2xl'
                style={{
                  width: `${mediaWidth}px`,
                  height: `${mediaHeight}px`,
                  maxWidth: '95vw',
                  maxHeight: '85vh',
                  boxShadow: '0px 0px 50px rgba(0, 0, 0, 0.3)',
                }}
              >
                <div className='relative w-full h-full'>
                  <img
                    src={mediaSrc}
                    alt={title || 'Media content'}
                    className='w-full h-full object-cover rounded-xl'
                  />
                  <div
                    className='absolute inset-0 rounded-xl bg-black'
                    style={{ opacity: 0.7 - scrollProgress * 0.3 }}
                  />
                </div>

                <div className='flex flex-col items-center text-center relative z-10 mt-4'>
                  {date && (
                    <p
                      className='text-2xl text-[#F2F2F2]/80'
                      style={{ transform: `translateX(-${textTranslateX}vw)` }}
                    >
                      {date}
                    </p>
                  )}
                </div>
              </div>

              {/* Title splits apart */}
              <div
                className={`flex items-center justify-center text-center gap-4 w-full relative z-10 flex-col ${
                  textBlend ? 'mix-blend-difference' : 'mix-blend-normal'
                }`}
              >
                <h2
                  className='text-5xl md:text-7xl lg:text-9xl font-black text-[#F2F2F2] tracking-tight'
                  style={{ transform: `translateX(-${textTranslateX}vw)` }}
                >
                  {firstWord}
                </h2>
                <h2
                  className={`text-5xl md:text-7xl lg:text-9xl font-black text-center tracking-tight ${
                    accentSecondWord
                      ? 'bg-gradient-to-r from-[#F2F2F2] via-[#FF2F92] to-[#F2F2F2] bg-clip-text text-transparent'
                      : 'text-[#F2F2F2]'
                  }`}
                  style={{ transform: `translateX(${textTranslateX}vw)` }}
                >
                  {restOfTitle}
                </h2>
              </div>
            </div>

            <motion.section
              className='flex flex-col w-full px-8 py-10 md:px-16 lg:py-20'
              initial={{ opacity: 0 }}
              animate={{ opacity: showContent ? 1 : 0 }}
              transition={{ duration: 0.7 }}
            >
              {children}
            </motion.section>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ScrollExpandHero;

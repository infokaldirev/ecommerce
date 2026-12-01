import React, { useState, useEffect, useRef } from 'react';

export const PromoBannerSlider = ({
  banners = [],
  onBannerAction,
  resolveAssetUrl
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const autoPlayRef = useRef(null);

  // Normalize & filter active banners, sorted by order
  const activeBanners = (Array.isArray(banners) ? banners : [])
    .filter((b) => b && b.active !== false && (b.desktopImg || b.mobileImg || b.imgSrc))
    .map((b, idx) => ({
      id: b.id || idx + 1,
      name: b.name || b.title || `Promoción ${idx + 1}`,
      desktopImg: b.desktopImg || b.imgSrc || b.mobileImg,
      mobileImg: b.mobileImg || b.imgSrc || b.desktopImg,
      actionType: b.actionType || (b.ctaType === 'cordycafe' ? 'search' : b.ctaType === 'scroll_kits' ? 'scroll_kits' : b.ctaType === 'scroll_all' ? 'scroll_all' : 'none'),
      actionTarget: b.actionTarget || (b.ctaType === 'cordycafe' ? 'cordycafe' : ''),
      order: typeof b.order === 'number' ? b.order : idx
    }))
    .sort((a, b) => a.order - b.order);

  const totalSlides = activeBanners.length;

  // Keep currentSlide in bounds if banners list changes
  useEffect(() => {
    if (currentSlide >= totalSlides && totalSlides > 0) {
      setCurrentSlide(0);
    }
  }, [totalSlides, currentSlide]);

  // Auto-rotation
  useEffect(() => {
    if (isPlaying && totalSlides > 1) {
      autoPlayRef.current = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % totalSlides);
      }, 5500);
    }
    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    };
  }, [isPlaying, totalSlides]);

  const handlePrevSlide = (e) => {
    if (e) e.stopPropagation();
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const handleNextSlide = (e) => {
    if (e) e.stopPropagation();
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const togglePlayPause = (e) => {
    if (e) e.stopPropagation();
    setIsPlaying((prev) => !prev);
  };

  // Touch swipe gestures for mobile
  const handleTouchStart = (e) => {
    setTouchStart(e.targetTouches[0].clientX);
    setTouchEnd(0);
  };

  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    if (distance > 45 && totalSlides > 1) {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    } else if (distance < -45 && totalSlides > 1) {
      setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
    }
    setTouchStart(0);
    setTouchEnd(0);
  };

  const handleSlideClick = (banner) => {
    if (!banner || !banner.actionType || banner.actionType === 'none') return;
    if (onBannerAction) {
      onBannerAction(banner);
    }
  };

  if (totalSlides === 0) return null;

  const activeBanner = activeBanners[currentSlide] || activeBanners[0];
  const isClickable = activeBanner.actionType && activeBanner.actionType !== 'none';

  return (
    <section
      className="hero-media-carousel-section animate-fade-in"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      aria-label="Promociones Destacadas"
    >
      <div className="hero-media-carousel-frame">
        {/* Track with smooth fade slides */}
        <div
          className={`hero-media-slide-clickable ${isClickable ? 'is-clickable' : ''}`}
          onClick={() => handleSlideClick(activeBanner)}
          role={isClickable ? 'button' : undefined}
          tabIndex={isClickable ? 0 : undefined}
          onKeyDown={(e) => {
            if (isClickable && (e.key === 'Enter' || e.key === ' ')) {
              e.preventDefault();
              handleSlideClick(activeBanner);
            }
          }}
        >
          {activeBanners.map((banner, idx) => {
            const desktopSrc = resolveAssetUrl
              ? resolveAssetUrl(banner.desktopImg, { width: 1920, quality: 'auto:best' })
              : banner.desktopImg;
            const mobileSrc = resolveAssetUrl
              ? resolveAssetUrl(banner.mobileImg, { width: 1080, quality: 'auto:best' })
              : banner.mobileImg;
            const isActive = idx === currentSlide;

            return (
              <div
                key={banner.id}
                className={`hero-media-slide ${isActive ? 'active' : ''}`}
                aria-hidden={!isActive}
              >
                <picture className="hero-media-picture">
                  <source media="(max-width: 768px)" srcSet={mobileSrc} />
                  <img
                    src={desktopSrc}
                    alt={banner.name}
                    className="hero-media-img"
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                    draggable={false}
                  />
                </picture>
              </div>
            );
          })}
        </div>

        {/* Minimal Desktop Navigation Arrows (Only when 2+ banners) */}
        {totalSlides > 1 && (
          <>
            <button
              type="button"
              className="hero-media-arrow arrow-left"
              onClick={handlePrevSlide}
              aria-label="Promoción anterior"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </button>

            <button
              type="button"
              className="hero-media-arrow arrow-right"
              onClick={handleNextSlide}
              aria-label="Siguiente promoción"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>

            {/* Minimal Samsung-style bottom pill [ • • • ⏸ ] */}
            <div className="hero-media-controls-pill" onClick={(e) => e.stopPropagation()}>
              {activeBanners.map((b, idx) => (
                <button
                  key={b.id}
                  type="button"
                  className={`hero-media-dot ${idx === currentSlide ? 'active' : ''}`}
                  onClick={() => setCurrentSlide(idx)}
                  aria-label={`Ver banner ${idx + 1}: ${b.name}`}
                />
              ))}

              <button
                type="button"
                className="hero-media-play-btn"
                onClick={togglePlayPause}
                aria-label={isPlaying ? 'Pausar carrusel' : 'Reproducir carrusel'}
                title={isPlaying ? 'Pausar' : 'Reproducir'}
              >
                {isPlaying ? (
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
                    <rect x="6" y="4" width="4" height="16" rx="1"></rect>
                    <rect x="14" y="4" width="4" height="16" rx="1"></rect>
                  </svg>
                ) : (
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
                    <polygon points="5 3 19 12 5 21 5 3"></polygon>
                  </svg>
                )}
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default PromoBannerSlider;

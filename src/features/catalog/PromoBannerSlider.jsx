import React, { useState, useEffect, useRef } from 'react';
import { Icon } from '../../components/ui/icons';

export const PromoBannerSlider = ({
  whatsappNumber = '59163488086',
  onExploreCatalog,
  onSelectProduct,
  resolveAssetUrl
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const autoPlayRef = useRef(null);

  const banners = [
    {
      id: 1,
      badge: '⚡ RENDIMIENTO & ENERGÍA PURA',
      badgeColor: '#b91c1c',
      title: 'Tu día tiene más de un reto. Activa tu energía.',
      subtitle: 'CordyCafé Tiens con extracto de Cordyceps sinensis. Vitalidad sostenida y enfoque mental sin fatiga.',
      ctaText: 'Comprar CordyCafé (Bs. 130) ☕',
      ctaType: 'cordycafe',
      perk: '💵 Pagas al recibir en tu puerta (Efectivo o QR)',
      bgGradient: 'linear-gradient(135deg, #7f1d1d 0%, #1e1b4b 55%, #064e3b 100%)',
      imgSrc: resolveAssetUrl ? resolveAssetUrl('products/cordycafe-banner-energia.jpg') : 'products/cordycafe-banner-energia.jpg',
      imgAlt: 'Tu día tiene más de un reto. Activa tu energía - CordyCafé Tiens',
      highlightTag: 'Top Ventas ⭐'
    },
    {
      id: 2,
      badge: '🔥 OFERTA RELÁMPAGO TIENS',
      badgeColor: '#ea580c',
      title: '¡Packs de Salud & Reto Detox con hasta 27% OFF!',
      subtitle: 'Reto Detox 7 Días, Kit Energía Diaria y Packs de Arranque con empaque térmico termosellado.',
      ctaText: 'Ver Kits en Oferta 🔥',
      ctaType: 'scroll_kits',
      perk: '🚚 Envío GRATIS en compras desde Bs. 300',
      bgGradient: 'linear-gradient(135deg, #06392c 0%, #0d4b3a 50%, #155d4a 100%)',
      imgSrc: resolveAssetUrl ? resolveAssetUrl('products/kit_energia_diaria.jpg') : 'products/kit_energia_diaria.jpg',
      imgAlt: 'Kits Tiens Bolivia en Oferta',
      highlightTag: 'Hasta -27% OFF'
    },
    {
      id: 3,
      badge: '⚡ DESPACHO EXPRESS EN 2 HORAS',
      badgeColor: '#059669',
      title: '¿Vives en Santa Cruz? Tu pedido llega hoy mismo',
      subtitle: 'Despacho prioritario en moto directo a tu domicilio o trabajo. Envíos express a toda Bolivia con pago en mano.',
      ctaText: 'Explorar Todo el Catálogo 🛍️',
      ctaType: 'scroll_all',
      perk: '🛡️ Garantía de Fábrica: Bolsas 100% termoselladas',
      bgGradient: 'linear-gradient(135deg, #093427 0%, #0e4435 55%, #195846 100%)',
      imgSrc: resolveAssetUrl ? resolveAssetUrl('products/kit_bienestar_huesos.jpg') : 'products/kit_bienestar_huesos.jpg',
      imgAlt: 'Envíos rápidos Tiens Bolivia',
      highlightTag: 'Entrega Hoy'
    }
  ];

  // Auto rotation every 6 seconds
  useEffect(() => {
    autoPlayRef.current = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % banners.length);
    }, 6000);

    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    };
  }, [banners.length]);

  const handlePause = () => {
    if (autoPlayRef.current) clearInterval(autoPlayRef.current);
  };

  const handleResume = () => {
    autoPlayRef.current = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % banners.length);
    }, 6000);
  };

  // Touch swipe gestures
  const handleTouchStart = (e) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      setCurrentSlide(prev => (prev + 1) % banners.length);
    } else if (isRightSwipe) {
      setCurrentSlide(prev => (prev - 1 + banners.length) % banners.length);
    }
    setTouchStart(0);
    setTouchEnd(0);
  };

  const handleCtaClick = (banner) => {
    if (banner.ctaType === 'cordycafe') {
      if (onSelectProduct) {
        onSelectProduct('cordycafe');
      } else {
        const el = document.getElementById('catalog-title') || document.getElementById('pinned-combos-section');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    } else if (banner.ctaType === 'scroll_kits') {
      const el = document.getElementById('pinned-combos-section') || document.getElementById('catalog-title');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      if (onExploreCatalog) {
        onExploreCatalog();
      } else {
        const el = document.getElementById('catalog-title') || document.getElementById('pinned-combos-section');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const activeBanner = banners[currentSlide];

  return (
    <section 
      className="promo-banner-slider-section animate-fade-in"
      onMouseEnter={handlePause}
      onMouseLeave={handleResume}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      aria-label="Promociones y Ofertas de la Tienda"
    >
      <div 
        className="promo-banner-card"
        style={{ background: activeBanner.bgGradient }}
      >
        {/* Banner Left Content */}
        <div className="promo-banner-content">
          <div className="promo-banner-badge-row">
            <span 
              className="promo-banner-badge"
              style={{ background: activeBanner.badgeColor }}
            >
              {activeBanner.badge}
            </span>
            <span className="promo-banner-auth">
              ✓ Tiens Oficial Bolivia
            </span>
          </div>

          <h2 className="promo-banner-title">
            {activeBanner.title}
          </h2>

          <p className="promo-banner-subtitle">
            {activeBanner.subtitle}
          </p>

          <div className="promo-banner-actions">
            <button
              type="button"
              className="btn-promo-cta-primary"
              onClick={() => handleCtaClick(activeBanner)}
            >
              <span>{activeBanner.ctaText}</span>
              <Icon.ChevronRight size={16} />
            </button>

            <span className="promo-banner-perk">
              {activeBanner.perk}
            </span>
          </div>
        </div>

        {/* Banner Right Image / Visual (Interactive on Click) */}
        <div 
          className="promo-banner-visual"
          onClick={() => handleCtaClick(activeBanner)}
          title="Toca para ver este producto"
          style={{ cursor: 'pointer' }}
        >
          <div className="promo-visual-wrap">
            <span className="promo-tag-floating">
              {activeBanner.highlightTag}
            </span>
            <img 
              src={activeBanner.imgSrc} 
              alt={activeBanner.imgAlt} 
              className="promo-visual-img"
              loading="eager"
            />
          </div>
        </div>

        {/* Carousel Slide Indicators / Dots */}
        <div className="promo-slider-dots">
          {banners.map((b, idx) => (
            <button
              key={b.id}
              type="button"
              className={`promo-dot ${idx === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(idx)}
              aria-label={`Ir a promoción ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

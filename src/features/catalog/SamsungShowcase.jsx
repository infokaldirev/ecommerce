import React, { useState } from 'react';
import { Icon } from '../../components/ui/icons';

export const SamsungShowcase = ({
  products = [],
  combos = [],
  categories = [],
  onOpenDetails,
  onAddToCart,
  onBuyNow,
  resolveAssetUrl,
  getProductImage,
  getComboImage
}) => {
  const [activeCategory, setActiveCategory] = useState('all');

  // Categories list matching Samsung-style tabs
  const tabs = [
    { id: 'all', label: 'Todos' },
    { id: 'cafe', label: 'Café & Energía', categoryId: 4 },
    { id: 'bienestar', label: 'Bienestar & Huesos', categoryId: 2 },
    { id: 'saludable', label: 'Desintoxicación', categoryId: 1 },
    { id: 'belleza', label: 'Belleza & Piel', categoryId: 5 }
  ];

  // Helper to ensure an image URL is never an empty string
  const getImageSource = (item, defaultFallback = 'products/cordycafe.webp') => {
    let raw = getProductImage && item?.id ? getProductImage(item.id) : null;
    if (!raw && item?.imageUrl) raw = item.imageUrl;
    if (!raw && item?.images && item.images.length > 0) raw = item.images[0]?.url;
    if (!raw) raw = defaultFallback;
    const resolved = resolveAssetUrl ? resolveAssetUrl(raw) : raw;
    return resolved && resolved.trim() !== '' ? resolved : defaultFallback;
  };

  // Filter items based on active tab
  const getDisplayItems = () => {
    if (!products || products.length === 0) return [];
    let list = [...products];
    if (activeCategory === 'cafe') {
      list = list.filter(p => p.category_id === 4 || (p.name && p.name.toLowerCase().includes('cafe')));
    } else if (activeCategory === 'bienestar') {
      list = list.filter(p => p.category_id === 2 || (p.name && p.name.toLowerCase().includes('calcio')));
    } else if (activeCategory === 'saludable') {
      list = list.filter(p => p.category_id === 1 || (p.name && p.name.toLowerCase().includes('té') || p.name.toLowerCase().includes('te')));
    } else if (activeCategory === 'belleza') {
      list = list.filter(p => p.category_id === 5 || (p.name && p.name.toLowerCase().includes('spakare') || p.name.toLowerCase().includes('gel') || p.name.toLowerCase().includes('airiz')));
    }
    return list;
  };

  const filtered = getDisplayItems();
  
  // Big Card (Featured Flagship)
  const mainProduct = (filtered && filtered.length > 0) ? filtered[0] : (products && products[0]) ? products[0] : {
    id: 1,
    name: "CordyCafé Tiens",
    tagline: "Energía natural y vitalidad celular",
    price_bs: 188.5,
    original_price_bs: 220,
    badge: "Nuevo"
  };

  // 4 Grid Cards on the Right
  const rightGridItems = (filtered && filtered.length > 1) 
    ? filtered.slice(1, 5) 
    : (products && products.length > 1) 
      ? products.slice(1, 5) 
      : [];

  const formatPrice = (val) => {
    const num = parseFloat(val) || 0;
    return `Bs. ${num.toFixed(1).replace('.0', '')}`;
  };

  return (
    <section className="samsung-showcase-section animate-fade-in">
      <div className="samsung-showcase-container">
        
        {/* SECTION HEADER: Centered Title (Samsung Style) */}
        <div className="samsung-header">
          <h2 className="samsung-title">Productos destacados</h2>
          <div className="samsung-tabs-nav">
            {tabs.map(tab => (
              <button
                key={tab.id}
                type="button"
                className={`samsung-tab-btn ${activeCategory === tab.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* ASYMMETRIC SHOWCASE GRID (1 Large Left + 4 Grid Right) */}
        <div className="samsung-grid">
          
          {/* LEFT COLUMN: LARGE FEATURED HERO CARD */}
          <div className="samsung-main-card">
            <div className="samsung-badge-row">
              <span className="samsung-pill-badge samsung-pill-blue">
                {mainProduct.badge || "Nuevo"}
              </span>
              <span className="samsung-stock-tag">
                <span className="stock-dot"></span> Entrega Inmediata
              </span>
            </div>

            {/* Product Image Area */}
            <div 
              className="samsung-main-img-wrap"
              onClick={() => onOpenDetails && onOpenDetails(mainProduct, 'product')}
              style={{ cursor: 'pointer' }}
            >
              <img
                src={getImageSource(mainProduct, 'products/cordycafe.webp')}
                alt={mainProduct.name || "Producto destacado"}
                className="samsung-main-img"
                loading="eager"
              />
            </div>

            {/* Product Meta & Actions */}
            <div className="samsung-main-info">
              <div className="samsung-main-divider"></div>
              
              <h3 
                className="samsung-main-product-title"
                onClick={() => onOpenDetails && onOpenDetails(mainProduct, 'product')}
              >
                {mainProduct.name}
              </h3>
              
              <p className="samsung-main-tagline">
                {mainProduct.tagline || mainProduct.description || "Fórmula patentada con ingredientes 100% bio-disponibles"}
              </p>

              <div className="samsung-price-row">
                <span className="samsung-main-price">{formatPrice(mainProduct.price_bs || mainProduct.price)}</span>
                {mainProduct.original_price_bs && parseFloat(mainProduct.original_price_bs) > (mainProduct.price_bs || mainProduct.price) && (
                  <span className="samsung-cutted-price">{formatPrice(mainProduct.original_price_bs)}</span>
                )}
              </div>

              <div className="samsung-main-actions">
                <button
                  type="button"
                  className="samsung-btn-info"
                  onClick={() => onOpenDetails && onOpenDetails(mainProduct, 'product')}
                >
                  Más información
                </button>
                <button
                  type="button"
                  className="samsung-btn-buy"
                  onClick={() => onBuyNow && onBuyNow(mainProduct, 'product')}
                >
                  <Icon.Zap size={15} />
                  Comprar Ya
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: 2x2 GRID (4 SYMMETRICAL CARDS) */}
          <div className="samsung-subgrid">
            {rightGridItems.map((item, idx) => {
              const price = parseFloat(item.price_bs) || parseFloat(item.price) || 0;
              const orig = parseFloat(item.original_price_bs) || 0;
              const hasDisc = orig > price;

              return (
                <div key={item.id || idx} className="samsung-sub-card">
                  <div className="samsung-badge-row">
                    <span className="samsung-pill-badge samsung-pill-blue">
                      {item.badge || "Nuevo"}
                    </span>
                  </div>

                  <div 
                    className="samsung-sub-img-wrap"
                    onClick={() => onOpenDetails && onOpenDetails(item, 'product')}
                    style={{ cursor: 'pointer' }}
                  >
                    <img
                      src={getImageSource(item, 'products/cordycafe.webp')}
                      alt={item.name || "Suplemento Tiens"}
                      className="samsung-sub-img"
                      loading="lazy"
                    />
                  </div>

                  <div className="samsung-sub-info">
                    <h4 
                      className="samsung-sub-title"
                      onClick={() => onOpenDetails && onOpenDetails(item, 'product')}
                    >
                      {item.name}
                    </h4>
                    
                    <div className="samsung-sub-price-row">
                      <span className="samsung-sub-price">{formatPrice(price)}</span>
                      {hasDisc && (
                        <span className="samsung-sub-cutted">{formatPrice(orig)}</span>
                      )}
                    </div>

                    <div className="samsung-sub-actions">
                      <button
                        type="button"
                        className="samsung-sub-btn-info"
                        onClick={() => onOpenDetails && onOpenDetails(item, 'product')}
                      >
                        Ver detalles
                      </button>
                      <button
                        type="button"
                        className="samsung-sub-btn-add"
                        onClick={() => onAddToCart && onAddToCart(item, 'product')}
                        title="Añadir al Carrito"
                      >
                        <Icon.ShoppingCart size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};

export default SamsungShowcase;

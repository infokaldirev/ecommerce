import React, { useState } from 'react';
import { Icon } from '../../components/ui/icons';

export const ProductCard = ({
  item,
  type = 'product', // 'product' | 'combo'
  categoryName = 'Suplemento',
  stock = 10,
  effectivePrice,
  originalPrice,
  discountPercent = 0,
  onOpenDetails,
  onAddToCart,
  resolveAssetUrl
}) => {
  const [justAdded, setJustAdded] = useState(false);

  const isOutOfStock = stock <= 0;
  const rawPrice = effectivePrice || parseFloat(item.price_bs) || parseFloat(item.price) || 0;
  const origPrice = originalPrice || parseFloat(item.original_price_bs) || 0;
  const hasDiscount = origPrice > rawPrice;
  const savingsAmount = hasDiscount ? Math.round(origPrice - rawPrice) : 0;

  // Clean category label
  const cleanCategory = (categoryName || '').replace('Tiens • ', '').replace('Tiens', '').trim() || 'Nutrición';

  const imgSrc = (item.imageUrl && typeof item.imageUrl === 'string' && item.imageUrl.trim() !== '')
    ? (resolveAssetUrl ? resolveAssetUrl(item.imageUrl) : item.imageUrl)
    : 'products/cordycafe.webp';

  const handleQuickAdd = (e) => {
    e.stopPropagation();
    if (isOutOfStock) return;
    if (onAddToCart) onAddToCart(item, type);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article
      className="enterprise-product-card animate-fade-in"
      onClick={() => onOpenDetails && onOpenDetails(item, type)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter') onOpenDetails && onOpenDetails(item, type);
      }}
    >
      {/* Clean Studio Product Image (No "Top Ventas" clutter) */}
      <div className="card-media-wrapper">
        {hasDiscount && discountPercent > 0 && (
          <div className="card-badges-container">
            <span className="card-discount-tag">
              -{discountPercent}%
            </span>
          </div>
        )}

        <div className="card-image-box">
          <img
            src={imgSrc}
            alt={item.name}
            className="card-product-img"
            loading="lazy"
          />
        </div>
      </div>

      {/* High-Conversion Product Details */}
      <div className="card-body-content">
        <span className="card-category-label">
          {cleanCategory}
        </span>

        <h3 className="card-product-title" title={item.name}>
          {item.name}
        </h3>

        {/* Clear Price + Savings Block */}
        <div className="card-price-block">
          <div className="card-price-row">
            <div className="card-price-main-wrap">
              <span className="card-currency">Bs.</span>
              <span className="card-amount">{rawPrice.toFixed(1).replace('.0', '')}</span>
            </div>
            {hasDiscount && (
              <span className="card-price-struck">Bs. {origPrice.toFixed(1).replace('.0', '')}</span>
            )}
          </div>
          {hasDiscount && savingsAmount > 0 && (
            <span className="card-savings-pill">Ahorras Bs. {savingsAmount}</span>
          )}
        </div>

        {/* Crisp Tactile Add-to-Cart Button */}
        <div className="card-action-bar" onClick={(e) => e.stopPropagation()}>
          {!isOutOfStock ? (
            <button
              type="button"
              className={`btn-card-add-primary ${justAdded ? 'is-added' : ''}`}
              onClick={handleQuickAdd}
              aria-label={`Agregar ${item.name} al carrito`}
            >
              {justAdded ? (
                <>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  <span>¡Agregado!</span>
                </>
              ) : (
                <>
                  <Icon.ShoppingCart size={16} />
                  <span className="btn-text-desktop">Agregar al carrito</span>
                  <span className="btn-text-mobile">Agregar</span>
                </>
              )}
            </button>
          ) : (
            <button type="button" className="btn-card-soldout" disabled>
              Agotado
            </button>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProductCard;

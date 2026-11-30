import React from 'react';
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
  onBuyNow,
  resolveAssetUrl
}) => {
  const isOutOfStock = stock <= 0;
  const rawPrice = effectivePrice || parseFloat(item.price_bs) || parseFloat(item.price) || 0;
  const origPrice = originalPrice || parseFloat(item.original_price_bs) || 0;
  const hasDiscount = origPrice > rawPrice;
  const savingsAmount = hasDiscount ? (origPrice - rawPrice) : 0;

  // Clean category label (strip "Tiens • " if repeated)
  const cleanCategory = (categoryName || '').replace('Tiens • ', '').replace('Tiens', '').trim() || 'Nutrición';

  const imgSrc = (item.imageUrl && typeof item.imageUrl === 'string' && item.imageUrl.trim() !== '')
    ? (resolveAssetUrl ? resolveAssetUrl(item.imageUrl) : item.imageUrl)
    : 'products/cordycafe.webp';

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
      {/* Media Container with Smart Badges */}
      <div className="card-media-wrapper">
        <div className="card-badges-container">
          {hasDiscount && discountPercent > 0 && (
            <span className="card-discount-tag">
              -{discountPercent}% OFF
            </span>
          )}
          
          {item.is_pinned && (
            <span className="card-featured-tag">
              ⭐ Top Ventas
            </span>
          )}
        </div>

        <div className="card-image-box">
          <img
            src={imgSrc}
            alt={item.name}
            className="card-product-img"
            loading="lazy"
          />
        </div>
      </div>

      {/* Clean & High-Conversion Product Body */}
      <div className="card-body-content">
        <div className="card-meta-row">
          <span className="card-category-label">
            {cleanCategory}
          </span>
          <div className="card-rating-badge">
            <span className="star-icon">★</span>
            <span className="rating-score">4.9</span>
          </div>
        </div>

        <h3 className="card-product-title" title={item.name}>
          {item.name}
        </h3>

        {/* Dynamic & Non-breaking Price Row */}
        <div className="card-price-row">
          <div className="card-price-main-wrap">
            <span className="card-currency">Bs.</span>
            <span className="card-amount">{rawPrice.toFixed(1).replace('.0', '')}</span>
          </div>
          {hasDiscount && (
            <span className="card-price-struck">Bs. {origPrice.toFixed(1).replace('.0', '')}</span>
          )}
        </div>

        {/* Micro Trust / Speed Badge */}
        <div className="card-micro-benefit">
          <Icon.Truck size={12} color="#059669" />
          <span>Entrega hoy en Santa Cruz</span>
        </div>

        {/* Clean Responsive Action CTA */}
        <div className="card-action-bar" onClick={(e) => e.stopPropagation()}>
          {!isOutOfStock ? (
            <button
              type="button"
              className="btn-card-add-primary"
              onClick={() => onAddToCart && onAddToCart(item, type)}
              title="Añadir al Carrito"
            >
              <Icon.ShoppingCart size={15} />
              <span className="btn-text-desktop">Añadir al Carrito</span>
              <span className="btn-text-mobile">+ Agregar</span>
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

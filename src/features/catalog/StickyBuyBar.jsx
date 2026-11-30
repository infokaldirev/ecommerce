import React from 'react';
import { Icon } from '../../components/ui/icons';

export const StickyBuyBar = ({
  item,
  price,
  onAddToCart,
  onBuyNow,
  resolveAssetUrl
}) => {
  if (!item) return null;

  return (
    <aside className="sticky-buy-bar-enterprise animate-slide-up" aria-label="Barra de compra rápida">
      <div className="sticky-bar-container">
        {/* Thumbnail & Title */}
        <div className="sticky-product-details">
          <div className="sticky-media-wrap">
            {item.imageUrl ? (
              <img
                src={resolveAssetUrl ? resolveAssetUrl(item.imageUrl) : item.imageUrl}
                alt={item.name}
                className="sticky-img"
              />
            ) : (
              <span className="sticky-placeholder">TIENS</span>
            )}
          </div>
          <div className="sticky-text-meta">
            <h4 className="sticky-title">{item.name}</h4>
            <div className="sticky-price-row">
              <span className="sticky-price-bold">Bs. {price.toFixed(1)}</span>
              <span className="sticky-badge-delivery">Envío Express Bolivia</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="sticky-action-buttons">
          <button
            type="button"
            className="btn-sticky-cart-secondary"
            onClick={() => onAddToCart && onAddToCart(item)}
            title="Añadir al Carrito"
          >
            <Icon name="cart" size={16} color="var(--primary-green)" />
            <span className="btn-label-desktop">+ Carrito</span>
          </button>

          <button
            type="button"
            className="btn-sticky-buy-primary"
            onClick={() => onBuyNow && onBuyNow(item)}
            title="Comprar inmediatamente con pago contraentrega o QR"
          >
            <Icon name="zap" size={16} color="#ffffff" />
            <span>Comprar Ya</span>
          </button>
        </div>
      </div>
    </aside>
  );
};

export default StickyBuyBar;

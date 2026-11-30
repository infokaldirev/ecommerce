import React from 'react';
import { Icon } from '../../components/ui/icons';

export const BundleSave = ({
  currentItem,
  complementaryItem,
  currentPrice,
  complementaryPrice,
  freeShippingThreshold = 300,
  onAddBundle,
  resolveAssetUrl
}) => {
  if (!currentItem || !complementaryItem) return null;

  const totalBundlePrice = currentPrice + complementaryPrice;
  const qualifiesFreeShipping = totalBundlePrice >= freeShippingThreshold;
  const savings = Math.max(0, (currentItem.original_price_bs || currentPrice) + (complementaryItem.original_price_bs || complementaryPrice) - totalBundlePrice);

  return (
    <div className="bundle-save-enterprise animate-fade-in">
      <div className="bundle-header">
        <div className="bundle-badge">
          <Icon name="star" size={14} color="#c59b27" />
          <span>Frecuentemente Comprados Juntos</span>
        </div>
        <h4 className="bundle-title">Combo Sinergia para Resultados Óptimos</h4>
      </div>

      <div className="bundle-products-grid">
        {/* Item 1 */}
        <div className="bundle-card-mini">
          <div className="bundle-thumb-wrap">
            <img
              src={resolveAssetUrl ? resolveAssetUrl(currentItem.imageUrl || currentItem.image_url) : currentItem.imageUrl}
              alt={currentItem.name}
              className="bundle-img"
            />
          </div>
          <div className="bundle-mini-info">
            <span className="bundle-item-name">{currentItem.name}</span>
            <span className="bundle-item-price">Bs. {currentPrice.toFixed(1)}</span>
          </div>
        </div>

        {/* Plus Connector */}
        <div className="bundle-plus-connector">
          <Icon name="plus" size={18} color="var(--accent-gold)" />
        </div>

        {/* Item 2 */}
        <div className="bundle-card-mini">
          <div className="bundle-thumb-wrap">
            <img
              src={resolveAssetUrl ? resolveAssetUrl(complementaryItem.imageUrl || complementaryItem.image_url) : complementaryItem.imageUrl}
              alt={complementaryItem.name}
              className="bundle-img"
            />
          </div>
          <div className="bundle-mini-info">
            <span className="bundle-item-name">{complementaryItem.name}</span>
            <span className="bundle-item-price">Bs. {complementaryPrice.toFixed(1)}</span>
          </div>
        </div>
      </div>

      {/* Bottom Conversion & Free Shipping Status */}
      <div className="bundle-footer">
        <div className="bundle-pricing-summary">
          <span className="bundle-label">Precio por Ambos:</span>
          <div className="bundle-final-price-row">
            <span className="bundle-total-price">Bs. {totalBundlePrice.toFixed(1)}</span>
            {savings > 0 && (
              <span className="bundle-savings-tag">
                Ahorras Bs. {savings.toFixed(1)}
              </span>
            )}
          </div>
          {qualifiesFreeShipping && (
            <div className="bundle-free-shipping-tag">
              <Icon name="truck" size={14} color="#166534" />
              <span>¡Califica para ENVÍO GRATIS a toda Bolivia!</span>
            </div>
          )}
        </div>

        <button
          type="button"
          className="btn-add-bundle-action"
          onClick={() => onAddBundle && onAddBundle(currentItem, complementaryItem)}
        >
          <Icon name="zap" size={16} color="#ffffff" />
          <span>Añadir Ambos al Pedido</span>
        </button>
      </div>
    </div>
  );
};

export default BundleSave;

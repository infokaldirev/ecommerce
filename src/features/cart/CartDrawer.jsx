import React from 'react';
import { Icon } from '../../components/ui/icons';

export const CartDrawer = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
  freeShippingThreshold = 300,
  resolveAssetUrl
}) => {
  if (!isOpen) return null;

  const subtotal = cart.reduce((acc, item) => acc + (parseFloat(item.price) * (item.quantity || 1)), 0);
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const progressPercent = Math.min(100, (subtotal / freeShippingThreshold) * 100);
  const qualifiesFreeShipping = subtotal >= freeShippingThreshold;

  return (
    <div className="cart-drawer-overlay animate-fade-in" onClick={onClose}>
      <aside
        className="cart-drawer-panel animate-slide-left"
        onClick={(e) => e.stopPropagation()}
        aria-label="Carrito de compras"
      >
        {/* Drawer Header */}
        <div className="cart-drawer-header">
          <div className="cart-header-title-box">
            <Icon name="cart" size={22} color="var(--primary-green)" />
            <h3>Tu Carrito ({cart.length})</h3>
          </div>
          <button type="button" className="btn-close-drawer" onClick={onClose} aria-label="Cerrar">
            <Icon name="close" size={20} color="#64748b" />
          </button>
        </div>

        {/* Free Shipping Dynamic Progress Widget */}
        <div className="cart-free-shipping-box">
          <div className="shipping-progress-labels">
            <div className="shipping-icon-text">
              <Icon name="truck" size={16} color={qualifiesFreeShipping ? '#166534' : 'var(--primary-green)'} />
              {qualifiesFreeShipping ? (
                <strong className="shipping-free-success">¡ENVÍO GRATIS DESBLOQUEADO! 🎉</strong>
              ) : (
                <span>
                  Te faltan <strong>Bs. {remainingForFreeShipping.toFixed(1)}</strong> para <strong>ENVÍO GRATIS</strong>
                </span>
              )}
            </div>
            <span className="shipping-goal-text">Meta: Bs. {freeShippingThreshold}</span>
          </div>

          <div className="shipping-progress-track">
            <div
              className={`shipping-progress-bar ${qualifiesFreeShipping ? 'progress-complete' : ''}`}
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
        </div>

        {/* Cart Item List */}
        <div className="cart-items-scroll-area">
          {cart.length === 0 ? (
            <div className="cart-empty-state">
              <Icon name="package" size={48} color="#94a3b8" />
              <p className="cart-empty-title">Tu carrito está vacío</p>
              <p className="cart-empty-desc">Explora nuestros suplementos y kits originales para potenciar tu salud.</p>
              <button type="button" className="btn-empty-catalog-cta" onClick={onClose}>
                Ver Catálogo
              </button>
            </div>
          ) : (
            <div className="cart-items-list">
              {cart.map((item) => (
                <div key={`${item.type}-${item.id}`} className="cart-item-card">
                  <div className="cart-item-thumb">
                    <img
                      src={resolveAssetUrl ? resolveAssetUrl(item.imageUrl || item.image_url) : (item.imageUrl || item.image_url)}
                      alt={item.name}
                    />
                  </div>
                  
                  <div className="cart-item-info">
                    <h4 className="cart-item-title">{item.name}</h4>
                    <span className="cart-item-unit-price">Bs. {parseFloat(item.price).toFixed(1)} c/u</span>

                    <div className="cart-item-modifiers-row">
                      <div className="cart-qty-control">
                        <button
                          type="button"
                          className="btn-qty"
                          onClick={() => onUpdateQuantity && onUpdateQuantity(item.id, item.type, (item.quantity || 1) - 1)}
                        >
                          <Icon name="minus" size={13} />
                        </button>
                        <span className="qty-number">{item.quantity || 1}</span>
                        <button
                          type="button"
                          className="btn-qty"
                          onClick={() => onUpdateQuantity && onUpdateQuantity(item.id, item.type, (item.quantity || 1) + 1)}
                        >
                          <Icon name="plus" size={13} />
                        </button>
                      </div>

                      <button
                        type="button"
                        className="btn-remove-item"
                        onClick={() => onRemoveItem && onRemoveItem(item.id, item.type)}
                        title="Eliminar producto"
                      >
                        <Icon name="trash" size={15} color="#ef4444" />
                      </button>
                    </div>
                  </div>

                  <div className="cart-item-line-total">
                    Bs. {(parseFloat(item.price) * (item.quantity || 1)).toFixed(1)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Drawer Footer Summary & Checkout Trigger */}
        {cart.length > 0 && (
          <div className="cart-drawer-footer">
            <div className="cart-footer-subtotal-row">
              <span>Subtotal:</span>
              <span className="cart-subtotal-value">Bs. {subtotal.toFixed(1)}</span>
            </div>

            <div className="cart-footer-delivery-note">
              {qualifiesFreeShipping ? (
                <span className="tag-free">✓ Envío Express Gratis a toda Bolivia</span>
              ) : (
                <span>Envío calculado en el siguiente paso (Desde Bs. 12)</span>
              )}
            </div>

            <button
              type="button"
              className="btn-proceed-checkout"
              style={{ background: '#25D366', color: '#ffffff', border: 'none', borderRadius: '12px', padding: '0.9rem', fontSize: '0.95rem', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', cursor: 'pointer', boxShadow: '0 4px 14px rgba(37, 211, 102, 0.35)' }}
              onClick={onProceedToCheckout}
            >
              <Icon name="whatsapp" size={20} color="#ffffff" />
              <span>Pedir por WhatsApp (Pagar al Recibir) • Bs. {subtotal.toFixed(1)}</span>
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};

export default CartDrawer;

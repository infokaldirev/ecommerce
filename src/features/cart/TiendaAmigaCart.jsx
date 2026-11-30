import React, { useState } from 'react';
import { Icon } from '../../components/ui/icons';

const BOLIVIA_DEPARTMENTS = [
  "Santa Cruz",
  "La Paz",
  "Cochabamba",
  "Tarija",
  "Oruro",
  "Potosí",
  "Chuquisaca (Sucre)",
  "Beni",
  "Pando"
];

export const TiendaAmigaCart = ({
  cart = [],
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onContinueShopping,
  onCompleteOrder,
  resolveAssetUrl,
  whatsappNumber = '59163488086'
}) => {
  const [couponCode, setCouponCode] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);
  const [showCheckoutForm, setShowCheckoutForm] = useState(false);
  
  // Checkout Form fields
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    department: 'Santa Cruz',
    address: '',
    notes: '',
    paymentMethod: 'contraentrega' // 'contraentrega' | 'qr'
  });

  const [formErrors, setFormErrors] = useState({});

  // Subtotal calculation
  const subtotal = cart.reduce((sum, item) => {
    const price = parseFloat(item.price_bs) || parseFloat(item.price) || 0;
    return sum + (price * item.quantity);
  }, 0);

  const discountAmount = couponApplied ? Math.round(subtotal * 0.1) : 0;
  const isFreeShipping = subtotal >= 300;
  const shippingCost = isFreeShipping ? 0 : (cart.length > 0 ? 15 : 0);
  const total = Math.max(0, subtotal - discountAmount + shippingCost);

  const formatBs = (num) => `Bs. ${Number(num).toFixed(2)}`;

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (!couponCode.trim()) return;
    if (couponCode.toUpperCase() === 'KALDIREV10' || couponCode.toUpperCase() === 'TIENS') {
      setCouponApplied(true);
    } else {
      alert('Cupón no válido. Prueba KALDIREV10');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Por favor ingresa tu nombre';
    if (!formData.phone.trim() || formData.phone.length < 8) errors.phone = 'Ingresa un número de celular válido';
    if (!formData.address.trim()) errors.address = 'Ingresa tu dirección o referencia';

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    if (onCompleteOrder) {
      onCompleteOrder({
        ...formData,
        items: cart,
        subtotal,
        shippingCost,
        discountAmount,
        total
      });
    } else {
      // Direct WhatsApp Order Fallback
      const itemsList = cart.map(i => `• ${i.name} (x${i.quantity}) - Bs. ${(parseFloat(i.price_bs || i.price) * i.quantity).toFixed(1)}`).join('\n');
      const msg = `*NUEVO PEDIDO - KALDIREV BOLIVIA*\n\n` +
        `👤 *Cliente:* ${formData.name}\n` +
        `📱 *Teléfono:* ${formData.phone}\n` +
        `📍 *Ciudad:* ${formData.department}\n` +
        `🏠 *Dirección:* ${formData.address}\n` +
        `💳 *Método de Pago:* ${formData.paymentMethod === 'contraentrega' ? 'Efectivo contraentrega' : 'Pago por QR Simple'}\n\n` +
        `🛒 *Productos:*\n${itemsList}\n\n` +
        `📦 *Envío:* ${isFreeShipping ? 'GRATIS' : 'Bs. 15.00'}\n` +
        `💰 *TOTAL A PAGAR:* Bs. ${total.toFixed(2)}`;
      
      window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`, '_blank');
    }
  };

  return (
    <div className="tienda-cart-wrapper animate-fade-in">
      
      {/* 1. TOP UTILITY ANNOUNCEMENT BAR (Tienda Amiga Style) */}
      <div className="tienda-utility-bar">
        <div className="tienda-utility-container">
          <div className="tienda-utility-left">
            <span className="tienda-wa-pill">
              <Icon.Phone size={14} /> WhatsApp: +591 {whatsappNumber.replace('591', '')}
            </span>
            <span className="tienda-ship-pill">
              <Icon.Truck size={14} /> ¡Envío a domicilio GRATIS para compras mayores a Bs. 300!
            </span>
          </div>
          <div className="tienda-utility-right">
            <span className="tienda-city-selector">
              <Icon.MapPin size={14} /> Santa Cruz de la Sierra & Toda Bolivia
            </span>
          </div>
        </div>
      </div>

      <div className="tienda-cart-container">
        
        {/* Breadcrumb / Back button */}
        <div className="tienda-cart-nav">
          <button 
            type="button" 
            className="tienda-back-btn" 
            onClick={onContinueShopping}
          >
            <Icon.ChevronLeft size={16} /> Volver a la Tienda
          </button>
        </div>

        <h1 className="tienda-cart-title">Carrito de Compras</h1>

        {cart.length === 0 ? (
          /* EMPTY CART STATE */
          <div className="tienda-empty-card">
            <div className="tienda-empty-icon-wrap">
              <Icon.ShoppingCart size={48} />
            </div>
            <h2>Tu carrito está actualmente vacío</h2>
            <p>Descubre nuestros suplementos y kits certificados Tiens con despacho express a tu puerta.</p>
            <button 
              type="button" 
              className="tienda-btn-primary" 
              onClick={onContinueShopping}
            >
              Explorar Catálogo de Productos
            </button>
          </div>
        ) : (
          /* 2-COLUMN TIENDA AMIGA DESKTOP LAYOUT */
          <div className="tienda-cart-layout">
            
            {/* LEFT COLUMN: LIST OF PRODUCTS IN CART */}
            <div className="tienda-cart-items-column">
              <div className="tienda-items-card">
                {cart.map((item, idx) => {
                  const price = parseFloat(item.price_bs) || parseFloat(item.price) || 0;
                  const itemTotal = price * item.quantity;
                  const itemImage = item.imageUrl || (item.images && item.images[0]?.url) || 'products/cordycafe.webp';
                  const resolvedSrc = resolveAssetUrl ? resolveAssetUrl(itemImage) : itemImage;
                  const finalImgSrc = resolvedSrc && resolvedSrc.trim() !== '' ? resolvedSrc : 'products/cordycafe.webp';

                  return (
                    <div key={`${item.id}-${idx}`} className="tienda-item-row">
                      
                      {/* Product Thumbnail */}
                      <div className="tienda-item-thumb">
                        <img 
                          src={finalImgSrc} 
                          alt={item.name || "Producto en carrito"} 
                        />
                      </div>

                      {/* Product Details */}
                      <div className="tienda-item-details">
                        <h3 className="tienda-item-name">{item.name}</h3>
                        <div className="tienda-item-badge">
                          <span>{item.type === 'combo' ? 'Kit / Combo Especial' : 'Suplemento Original'}</span>
                        </div>
                        <div className="tienda-item-actions-row">
                          <button
                            type="button"
                            className="tienda-btn-delete"
                            onClick={() => onRemoveItem(item.id, item.type || (item.bullets ? 'combo' : 'product'))}
                          >
                            <Icon.Trash2 size={15} />
                            <span>Eliminar</span>
                          </button>
                        </div>
                      </div>

                      {/* Quantity Stepper */}
                      <div className="tienda-item-stepper-wrap">
                        <div className="tienda-stepper">
                          <button
                            type="button"
                            className="tienda-step-btn"
                            onClick={() => onUpdateQuantity(item.id, item.type, Math.max(1, item.quantity - 1))}
                            disabled={item.quantity <= 1}
                            aria-label="Disminuir"
                          >
                            <Icon.Minus size={14} />
                          </button>
                          <span className="tienda-step-value">{item.quantity}</span>
                          <button
                            type="button"
                            className="tienda-step-btn"
                            onClick={() => onUpdateQuantity(item.id, item.type, item.quantity + 1)}
                            aria-label="Aumentar"
                          >
                            <Icon.Plus size={14} />
                          </button>
                        </div>
                      </div>

                      {/* Item Total Price */}
                      <div className="tienda-item-pricing">
                        <span className="tienda-item-total">{formatBs(itemTotal)}</span>
                        {item.quantity > 1 && (
                          <span className="tienda-item-unit">{formatBs(price)} c/u</span>
                        )}
                      </div>

                    </div>
                  );
                })}
              </div>

              {/* Free Shipping Progress Indicator (Tienda Amiga Banner) */}
              <div className="tienda-shipping-callout">
                <Icon.ShieldCheck size={20} className="icon-green" />
                <div>
                  <strong>Compra Protegida & Garantía Oficial Tiens</strong>
                  <p>Todos los productos se entregan herméticamente sellados con precinto térmico de seguridad contra manipulación.</p>
                </div>
              </div>

              {/* CHECKOUT DELIVERY FORM (When "Realizar Pedido" is activated) */}
              {showCheckoutForm && (
                <div className="tienda-checkout-form-box animate-fade-in" id="tienda-checkout-form">
                  <div className="tienda-form-header">
                    <h3>
                      <Icon.Truck size={20} /> Datos de Entrega en Bolivia
                    </h3>
                    <p>Completa tus datos para despachar tu pedido hoy mismo.</p>
                  </div>

                  <form onSubmit={handleSubmitOrder} className="tienda-form-body">
                    <div className="tienda-form-grid">
                      <div className="tienda-field">
                        <label>Nombre Completo *</label>
                        <input
                          type="text"
                          name="name"
                          placeholder="Ej. Juan Pérez"
                          value={formData.name}
                          onChange={handleInputChange}
                          className={formErrors.name ? 'error' : ''}
                        />
                        {formErrors.name && <span className="tienda-field-error">{formErrors.name}</span>}
                      </div>

                      <div className="tienda-field">
                        <label>Celular WhatsApp *</label>
                        <input
                          type="tel"
                          name="phone"
                          placeholder="Ej. 78051030"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className={formErrors.phone ? 'error' : ''}
                        />
                        {formErrors.phone && <span className="tienda-field-error">{formErrors.phone}</span>}
                      </div>
                    </div>

                    <div className="tienda-form-grid">
                      <div className="tienda-field">
                        <label>Departamento *</label>
                        <select
                          name="department"
                          value={formData.department}
                          onChange={handleInputChange}
                        >
                          {BOLIVIA_DEPARTMENTS.map(dep => (
                            <option key={dep} value={dep}>{dep}</option>
                          ))}
                        </select>
                      </div>

                      <div className="tienda-field">
                        <label>Dirección / Zona / Referencia *</label>
                        <input
                          type="text"
                          name="address"
                          placeholder="Ej. Av. Banzer 4to anillo, Condominio Sevilla"
                          value={formData.address}
                          onChange={handleInputChange}
                          className={formErrors.address ? 'error' : ''}
                        />
                        {formErrors.address && <span className="tienda-field-error">{formErrors.address}</span>}
                      </div>
                    </div>

                    {/* Forma de Pago */}
                    <div className="tienda-field">
                      <label>Forma de Pago</label>
                      <div className="tienda-payment-options">
                        <label className={`tienda-pay-radio ${formData.paymentMethod === 'contraentrega' ? 'selected' : ''}`}>
                          <input
                            type="radio"
                            name="paymentMethod"
                            value="contraentrega"
                            checked={formData.paymentMethod === 'contraentrega'}
                            onChange={handleInputChange}
                          />
                          <div>
                            <strong>Efectivo Contraentrega</strong>
                            <span>Pagas en persona al recibir tu paquete en tu puerta.</span>
                          </div>
                        </label>

                        <label className={`tienda-pay-radio ${formData.paymentMethod === 'qr' ? 'selected' : ''}`}>
                          <input
                            type="radio"
                            name="paymentMethod"
                            value="qr"
                            checked={formData.paymentMethod === 'qr'}
                            onChange={handleInputChange}
                          />
                          <div>
                            <strong>QR Simple (Cualquier Banco de Bolivia)</strong>
                            <span>Transferencia rápida al instante desde tu banca móvil.</span>
                          </div>
                        </label>
                      </div>
                    </div>

                    <button type="submit" className="tienda-btn-confirm-order">
                      <Icon.Send size={18} /> Confirmar Pedido por WhatsApp
                    </button>
                  </form>
                </div>
              )}

            </div>

            {/* RIGHT COLUMN: "RESUMEN DEL PEDIDO" (Tienda Amiga Exact Style) */}
            <div className="tienda-cart-summary-column">
              
              {/* Resumen Box */}
              <div className="tienda-summary-card">
                <h2 className="tienda-summary-title">Resumen del pedido</h2>
                
                <div className="tienda-summary-row">
                  <span className="tienda-summary-label">Subtotal</span>
                  <span className="tienda-summary-val">{formatBs(subtotal)}</span>
                </div>

                <div className="tienda-summary-row">
                  <span className="tienda-summary-label">Costo de Envío</span>
                  <span className="tienda-summary-val">
                    {isFreeShipping ? (
                      <span className="tienda-free-tag">¡GRATIS!</span>
                    ) : (
                      formatBs(shippingCost)
                    )}
                  </span>
                </div>

                {couponApplied && (
                  <div className="tienda-summary-row tienda-discount-row">
                    <span className="tienda-summary-label">Descuento Especial (10%)</span>
                    <span className="tienda-summary-val">- {formatBs(discountAmount)}</span>
                  </div>
                )}

                <div className="tienda-summary-divider"></div>

                <div className="tienda-summary-row tienda-total-row">
                  <span className="tienda-total-label">Total del pedido</span>
                  <span className="tienda-total-val">{formatBs(total)}</span>
                </div>

                {/* Primary Button */}
                {!showCheckoutForm ? (
                  <button
                    type="button"
                    className="tienda-btn-checkout"
                    onClick={() => {
                      setShowCheckoutForm(true);
                      setTimeout(() => {
                        const el = document.getElementById('tienda-checkout-form');
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }, 100);
                    }}
                  >
                    Realizar Pedido
                  </button>
                ) : (
                  <button
                    type="button"
                    className="tienda-btn-checkout"
                    onClick={() => {
                      const el = document.getElementById('tienda-checkout-form');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    Completar Formulario de Entrega
                  </button>
                )}

                <div className="tienda-summary-guarantee">
                  <Icon.CheckCircle size={15} /> Pagas al momento de recibir tu paquete.
                </div>
              </div>

              {/* Cupón de descuento box (Tienda Amiga Pattern) */}
              <div className="tienda-coupon-card">
                <h3 className="tienda-coupon-title">¿Tienes un cupón de descuento?</h3>
                <form onSubmit={handleApplyCoupon} className="tienda-coupon-form">
                  <input
                    type="text"
                    placeholder="Ingresa el código de cupón"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    disabled={couponApplied}
                    className="tienda-coupon-input"
                  />
                  <button
                    type="submit"
                    className="tienda-coupon-btn"
                    disabled={couponApplied || !couponCode.trim()}
                  >
                    {couponApplied ? 'Aplicado' : 'Aplicar'}
                  </button>
                </form>
                {couponApplied && (
                  <div className="tienda-coupon-success">
                    <Icon.Check size={14} /> ¡Cupón de 10% de descuento aplicado!
                  </div>
                )}
              </div>

              {/* Asistencia Directa */}
              <div className="tienda-help-card">
                <h4>¿Dudas con tu compra?</h4>
                <p>Nuestros asesores de salud autorizados Tiens te guían en tiempo real.</p>
                <a 
                  href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Hola Kaldirev, tengo consultas sobre mi compra.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tienda-help-btn"
                >
                  <Icon.MessageCircle size={16} /> Chatear con Asesor
                </a>
              </div>

            </div>

          </div>
        )}

      </div>

    </div>
  );
};

export default TiendaAmigaCart;

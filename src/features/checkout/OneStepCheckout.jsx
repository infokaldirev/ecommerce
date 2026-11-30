import React, { useState } from 'react';
import { Icon } from '../../components/ui/icons';

const BOLIVIAN_DEPARTMENTS = [
  { id: 'Santa Cruz', name: 'Santa Cruz', fee: 12, deliveryTime: 'Hoy en menos de 2 horas (Courier Express)' },
  { id: 'La Paz', name: 'La Paz / El Alto', fee: 15, deliveryTime: '24 a 48h por Courier Seguro' },
  { id: 'Cochabamba', name: 'Cochabamba', fee: 15, deliveryTime: '24 a 48h por Courier Seguro' },
  { id: 'Sucre', name: 'Chuquisaca (Sucre)', fee: 15, deliveryTime: '24 a 48h por Courier Seguro' },
  { id: 'Tarija', name: 'Tarija', fee: 15, deliveryTime: '24 a 48h por Courier Seguro' },
  { id: 'Oruro', name: 'Oruro', fee: 15, deliveryTime: '24 a 48h por Courier Seguro' },
  { id: 'Potosi', name: 'Potosí', fee: 15, deliveryTime: '24 a 48h por Courier Seguro' },
  { id: 'Beni', name: 'Beni (Trinidad / Riberalta)', fee: 15, deliveryTime: '48h por Flota / Courier' },
  { id: 'Pando', name: 'Pando (Cobija)', fee: 15, deliveryTime: '48h por Encomienda Aérea/Courier' }
];

export const OneStepCheckout = ({
  cart,
  cartSubtotal,
  freeShippingThreshold = 300,
  whatsappSupportNumber = '59163488086',
  onSubmitOrder,
  onCancel
}) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [department, setDepartment] = useState('Santa Cruz');
  const [address, setAddress] = useState('');
  const [reference, setReference] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('contraentrega'); // 'contraentrega' | 'qr'
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const selectedDeptObj = BOLIVIAN_DEPARTMENTS.find(d => d.id === department) || BOLIVIAN_DEPARTMENTS[0];
  const isFreeShipping = cartSubtotal >= freeShippingThreshold;
  const shippingFee = isFreeShipping ? 0 : selectedDeptObj.fee;
  const totalToPay = cartSubtotal + shippingFee;

  const validate = () => {
    const errs = {};
    if (!fullName.trim() || fullName.trim().length < 3) {
      errs.fullName = 'Por favor ingresa tu nombre completo.';
    }
    const cleanPhone = phone.replace(/\D/g, '');
    if (!cleanPhone || cleanPhone.length < 8) {
      errs.phone = 'Ingresa un número de celular o WhatsApp válido (mínimo 8 dígitos).';
    }
    if (!address.trim() || address.trim().length < 4) {
      errs.address = 'Ingresa tu calle, avenida o zona de entrega.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const orderPayload = {
        fullName: fullName.trim(),
        phone: phone.trim(),
        department,
        address: address.trim(),
        reference: reference.trim(),
        paymentMethod,
        notes: notes.trim(),
        shippingFee,
        cartSubtotal,
        totalToPay,
        cart
      };
      if (onSubmitOrder) {
        await onSubmitOrder(orderPayload);
      }
    } catch (err) {
      console.error('Error submitting order:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="enterprise-checkout-wrapper animate-fade-in">
      <div className="checkout-header-bar">
        <button type="button" className="btn-checkout-back" onClick={onCancel}>
          <Icon name="arrowLeft" size={18} color="var(--primary-green)" />
          <span>Volver al Carrito</span>
        </button>
        <div className="checkout-secure-badge">
          <Icon name="lock" size={14} color="#166534" />
          <span>Checkout Seguro Bolivia • Pago al Recibir</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="checkout-main-form" noValidate>
        {/* Step 1: Contact Information */}
        <section className="checkout-section-box">
          <div className="checkout-section-title">
            <div className="step-circle">1</div>
            <h3>Datos de Contacto & WhatsApp</h3>
          </div>
          
          <div className="checkout-fields-grid">
            <div className="form-group">
              <label htmlFor="checkout-name">Nombre y Apellido *</label>
              <input
                id="checkout-name"
                type="text"
                className={`form-input ${errors.fullName ? 'input-error' : ''}`}
                placeholder="Ej. Juan Pérez Revollo"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                autoComplete="name"
              />
              {errors.fullName && <span className="field-error-msg">{errors.fullName}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="checkout-phone">WhatsApp de Entrega (Coordinación) *</label>
              <div className="phone-input-wrapper">
                <span className="phone-prefix">+591</span>
                <input
                  id="checkout-phone"
                  type="tel"
                  className={`form-input phone-input ${errors.phone ? 'input-error' : ''}`}
                  placeholder="71234567"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  autoComplete="tel"
                />
              </div>
              {errors.phone && <span className="field-error-msg">{errors.phone}</span>}
            </div>
          </div>
        </section>

        {/* Step 2: Delivery Location */}
        <section className="checkout-section-box">
          <div className="checkout-section-title">
            <div className="step-circle">2</div>
            <h3>Destino de Envío</h3>
          </div>

          <div className="form-group">
            <label htmlFor="checkout-dept">Ciudad / Departamento *</label>
            <select
              id="checkout-dept"
              className="form-select"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
            >
              {BOLIVIAN_DEPARTMENTS.map((dept) => (
                <option key={dept.id} value={dept.id}>
                  {dept.name} • {dept.deliveryTime}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="checkout-address">Dirección de Entrega (Calle, Edificio, Número) *</label>
            <input
              id="checkout-address"
              type="text"
              className={`form-input ${errors.address ? 'input-error' : ''}`}
              placeholder="Ej. Av. San Martín #450, Edif. Los Cedros Depto 3B"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
            {errors.address && <span className="field-error-msg">{errors.address}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="checkout-reference">Punto de Referencia (Opcional)</label>
            <input
              id="checkout-reference"
              type="text"
              className="form-input"
              placeholder="Ej. Entre 3er y 4to anillo, frente a la farmacia"
              value={reference}
              onChange={(e) => setReference(e.target.value)}
            />
          </div>
        </section>

        {/* Step 3: Payment Method */}
        <section className="checkout-section-box">
          <div className="checkout-section-title">
            <div className="step-circle">3</div>
            <h3>Forma de Pago</h3>
          </div>

          <div className="payment-options-grid">
            <label className={`payment-option-card ${paymentMethod === 'contraentrega' ? 'active' : ''}`}>
              <input
                type="radio"
                name="paymentMethod"
                value="contraentrega"
                checked={paymentMethod === 'contraentrega'}
                onChange={() => setPaymentMethod('contraentrega')}
              />
              <div className="payment-card-content">
                <div className="payment-title-row">
                  <Icon name="truck" size={18} color="var(--primary-green)" />
                  <strong>Pago Contraentrega (Efectivo en Puerta)</strong>
                </div>
                <p>Pagas al repartidor cuando recibas tu producto sellado en tus manos. Cero riesgo.</p>
              </div>
            </label>

            <label className={`payment-option-card ${paymentMethod === 'qr' ? 'active' : ''}`}>
              <input
                type="radio"
                name="paymentMethod"
                value="qr"
                checked={paymentMethod === 'qr'}
                onChange={() => setPaymentMethod('qr')}
              />
              <div className="payment-card-content">
                <div className="payment-title-row">
                  <Icon name="zap" size={18} color="var(--accent-gold)" />
                  <strong>Pago por QR Simple (Cualquier Banco)</strong>
                </div>
                <p>Te enviamos el código QR Simple oficial para pagar desde tu app bancaria.</p>
              </div>
            </label>
          </div>
        </section>

        {/* Order Summary & Final Confirmation */}
        <section className="checkout-summary-box">
          <h4>Resumen de tu Compra</h4>
          <div className="checkout-summary-row">
            <span>Subtotal ({cart.length} items):</span>
            <span>Bs. {cartSubtotal.toFixed(1)}</span>
          </div>

          <div className="checkout-summary-row">
            <span>Costo de Envío ({selectedDeptObj.name}):</span>
            {isFreeShipping ? (
              <span className="free-shipping-text">¡GRATIS! (Meta Bs. 300+)</span>
            ) : (
              <span>Bs. {shippingFee.toFixed(1)}</span>
            )}
          </div>

          <div className="checkout-total-row">
            <span>Total a Pagar:</span>
            <span className="checkout-total-amount">Bs. {totalToPay.toFixed(1)}</span>
          </div>

          <button
            type="submit"
            className="btn-confirm-order-enterprise"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <span>Confirmando Pedido...</span>
            ) : (
              <>
                <Icon name="checkCircle" size={20} color="#ffffff" />
                <span>Confirmar Pedido (Pagas Bs. {totalToPay.toFixed(1)})</span>
              </>
            )}
          </button>

          <p className="checkout-guarantee-note">
            ✓ Tu pedido se empaca con precinto de seguridad térmico Kaldirev. Te contactaremos de inmediato por WhatsApp.
          </p>
        </section>
      </form>
    </div>
  );
};

export default OneStepCheckout;

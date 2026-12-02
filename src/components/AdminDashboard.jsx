import React from 'react';
import { supabase } from '../supabaseClient';
export default function AdminDashboard(props) {
  const [editingBannerId, setEditingBannerId] = React.useState(null);
  const [uploadingBannerSlot, setUploadingBannerSlot] = React.useState(null);
  const [bannerFormData, setBannerFormData] = React.useState({
    name: '',
    desktopImg: '',
    mobileImg: '',
    actionType: 'none',
    actionTarget: '',
    active: true
  });

  const {
    isAdminUnlocked,
    adminPasscode,
    setAdminPasscode,
    passcodeError,
    handleVerifyPasscode,
    adminActiveTab,
    setAdminActiveTab,
    resolveAssetUrl,
    getPendingOrdersCount,
    getTotalSales,
    getCompletedOrdersCount,
    getCancelledOrdersCount,
    getAverageOrderValue,
    getLowStockAlerts,
    getRevenueOverTime,
    getTopProductsData,
    getCategorySalesData,
    getBranchSalesData,
    config,
    configSubTab,
    setConfigSubTab,
    products,
    editingProduct,
    setEditingProduct,
    setProductFormStep,
    productFormStep,
    categoriesList,
    handleSaveProduct,
    handleDeleteProduct,
    handleCloudinaryUpload,
    uploadingImage,
    newImageUrl,
    setNewImageUrl,
    addProdImage,
    newVideoUrl,
    setNewVideoUrl,
    addProdVideo,
    productImages,
    removeProdMedia,
    makeProdCover,
    moveMediaInFilteredList,
    combos,
    editingCombo,
    setEditingCombo,
    formStep,
    setFormStep,
    handleSaveCombo,
    handleDeleteCombo,
    newComboImageUrl,
    setNewComboImageUrl,
    addComboImage,
    newComboVideoUrl,
    setNewComboVideoUrl,
    addComboVideo,
    removeComboMedia,
    makeComboCover,
    moveComboMediaInFilteredList,
    comboProducts,
    handleSaveSettings,
    editingCategory,
    setEditingCategory,
    handleSaveCategory,
    handleDeleteCategory,
    branches,
    setBranches,
    fetchOrders,
    fetchStoreData,
    productStocks,
    setProductStocks,
    orders,
    ordersLoading,
    orderFilterStatus,
    setOrderFilterStatus,
    filteredOrders,
    ordersSearchQuery,
    setOrdersSearchQuery,
    handleUpdateOrderStatus,
    testimonials,
    editingTestimonial,
    setEditingTestimonial,
    handleSaveTestimonial,
    handleDeleteTestimonial,
    faqs,
    editingFaq,
    setEditingFaq,
    handleSaveFaq,
    handleDeleteFaq,
    socialPosts,
    editingSocialPost,
    setEditingSocialPost,
    handleSaveSocialPost,
    handleDeleteSocialPost,
    handleResetDefaultSocialPosts,
    socialConfig,
    socialForm,
    setSocialForm,
    handleSaveSocialConfig,
    syncInstagramPosts,
    showAdminSaveToast,
    MARKETING_COLORS,
    getProductImage,
    getProductAlt,
    getComboImage,
    isVideoUrl,
    promoBanners = [],
    setPromoBanners,
    handleSavePromoBanners,
    uploadFileToCloudinary
  } = props;

    if (!isAdminUnlocked) {
      return (
        <div className="admin-lock-screen animate-fade-in">
          <div className="lock-card">
            <div className="lock-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
              </svg>
            </div>
            <h2><span className="brand-kaldi">Kaldi</span><span className="brand-rev">rev</span> Administrador</h2>
            <p>Ingresa la contraseña maestra para desbloquear la base de datos de Kaldirev Bolivia.</p>
            
            <form onSubmit={handleVerifyPasscode}>
              <input 
                type="password" 
                className="form-input" 
                placeholder="Contraseña (ej. admin o 1928)"
                value={adminPasscode}
                onChange={(e) => setAdminPasscode(e.target.value)}
                required
                style={{ textAlign: 'center' }}
              />
              {passcodeError && <span className="error-text">{passcodeError}</span>}
              <button type="submit" className="btn-dash-save" style={{ marginTop: '1.5rem', width: '100%' }}>
                Desbloquear Panel
              </button>
            </form>
            <button className="btn-dash-exit" style={{ marginTop: '1rem', width: '100%', border: '1px solid var(--border-color)', color: 'var(--text-dark)', background: 'none' }} onClick={() => { window.location.hash = '#catalog'; }}>
              Volver a la Tienda
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="admin-layout animate-fade-in">
        {/* SIDEBAR NAVIGATION PANEL */}
        <aside className="admin-sidebar">
          <div>
            <div className="sidebar-logo">
              <div className="logo-mark" style={{ width: '40px', height: '40px', overflow: 'hidden', background: 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '10px', boxShadow: '0 3px 10px rgba(0,0,0,0.25)', flexShrink: 0 }}>
                <img src={resolveAssetUrl('isotipo-512.png')} alt="Kaldirev | Tienda Oficial Tiens en Bolivia - Salud y Cuidado Personal" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '10px' }} />
              </div>
              <div className="logo-text">
                <span className="logo-title" style={{ fontSize: '1.25rem' }}><span className="brand-kaldi">Kaldi</span><span className="brand-rev">rev</span></span>
                <span className="logo-subtitle" style={{ color: 'var(--accent-gold)' }}>Dark Store</span>
              </div>
            </div>
            
            <nav className="sidebar-nav" style={{ marginTop: '2.5rem', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <button 
                className={`sidebar-nav-btn ${adminActiveTab === "dashboard" ? "active" : ""}`}
                onClick={() => setAdminActiveTab("dashboard")}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ marginRight: '10px' }}>
                  <rect x="3" y="3" width="7" height="9"></rect>
                  <rect x="14" y="3" width="7" height="5"></rect>
                  <rect x="14" y="12" width="7" height="9"></rect>
                  <rect x="3" y="16" width="7" height="5"></rect>
                </svg>
                Estadísticas
              </button>
              <button 
                className={`sidebar-nav-btn ${adminActiveTab === "config" ? "active" : ""}`}
                onClick={() => setAdminActiveTab("config")}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ marginRight: '10px' }}>
                  <circle cx="12" cy="12" r="3"></circle>
                  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
                </svg>
                Ajustes & Catálogo
              </button>
              <button 
                className={`sidebar-nav-btn ${adminActiveTab === "orders" ? "active" : ""}`}
                onClick={() => setAdminActiveTab("orders")}
                style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
              >
                <span style={{ display: 'flex', alignItems: 'center' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ marginRight: '10px' }}>
                    <rect x="2" y="4" width="20" height="16" rx="2"></rect>
                    <line x1="12" y1="4" x2="12" y2="20"></line>
                  </svg>
                  Pedidos
                </span>
                {getPendingOrdersCount() > 0 && <span className="sidebar-badge">{getPendingOrdersCount()}</span>}
              </button>
              <button 
                className={`sidebar-nav-btn ${adminActiveTab === "stocks" ? "active" : ""}`}
                onClick={() => setAdminActiveTab("stocks")}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ marginRight: '10px' }}>
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="9" y1="3" x2="9" y2="21"></line>
                  <line x1="15" y1="3" x2="15" y2="21"></line>
                  <line x1="3" y1="9" x2="21" y2="9"></line>
                  <line x1="3" y1="15" x2="21" y2="15"></line>
                </svg>
                Sucursales & Stock
              </button>
              <button 
                className={`sidebar-nav-btn ${adminActiveTab === "extras" ? "active" : ""}`}
                onClick={() => setAdminActiveTab("extras")}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ marginRight: '10px' }}>
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                </svg>
                Opiniones & FAQs
              </button>
              <button 
                className={`sidebar-nav-btn ${adminActiveTab === "social" ? "active" : ""}`}
                onClick={() => setAdminActiveTab("social")}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ marginRight: '10px' }}>
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
                Redes Sociales
              </button>
              <button
                className={`sidebar-nav-btn ${adminActiveTab === "banners" ? "active" : ""}`}
                onClick={() => setAdminActiveTab("banners")}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ marginRight: "10px" }}>
                  <rect x="2" y="3" width="20" height="14" rx="2"></rect>
                  <line x1="8" y1="21" x2="16" y2="21"></line>
                  <line x1="12" y1="17" x2="12" y2="21"></line>
                </svg>
                Banners de Portada
              </button>
            </nav>
          </div>
          
          <div className="sidebar-footer">
            <div className="admin-profile-sidebar" style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 0' }}>
              <div className="user-avatar-placeholder" style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--accent-gold)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>A</div>
              <div>
                <span style={{ color: 'white', fontSize: '0.85rem', fontWeight: 700, display: 'block' }}>Administrador</span>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Kaldirev Bolivia</span>
              </div>
            </div>
            <button 
              type="button" 
              className="btn-dash-exit" 
              style={{ width: '100%', marginTop: '1rem', background: 'rgba(255,255,255,0.05)', fontSize: '0.85rem' }} 
              onClick={() => { window.location.hash = '#catalog'; }}
            >
              Salir de Admin
            </button>
          </div>
        </aside>

        {/* MAIN DASHBOARD CONTENT AREA */}
        <div className="admin-main">
          {/* Topbar */}
          <header className="admin-topbar">
            <div className="topbar-title-section">
              <span className="admin-dash-subtitle">Panel Master</span>
              <h2 style={{ fontSize: '1.25rem', margin: 0 }}>
                {adminActiveTab === "dashboard" ? "Estadísticas e Indicadores de Negocio" : adminActiveTab === "config" ? "Gestión de Ajustes & Catálogo" : adminActiveTab === "orders" ? "Logística e Historial de Pedidos" : adminActiveTab === "stocks" ? "Control de Almacenes & Multi-Stock" : adminActiveTab === "extras" ? "Administración de FAQs & Testimonios" : adminActiveTab === "social" ? "Gestión de Redes Sociales" : "Gestión de Banners de Portada (Estilo Samsung)"}
              </h2>
            </div>
            
            <div style={{ display: 'flex', gap: '10px' }}>
              <a 
                href="#catalog" 
                className="btn-share" 
                style={{ padding: '0.5rem 1rem', fontSize: '0.85rem', display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}
              >
                Ver Tienda
              </a>
            </div>
          </header>

          {/* Page body */}
          <div className="admin-content-area" style={{ padding: '2rem', overflowY: 'auto', flexGrow: 1 }}>
            
            {/* TAB 0: DASHBOARD / ESTADISTICAS */}
            {adminActiveTab === "dashboard" && (
              <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                
                {/* 1. Metric Cards Grid */}
                <div className="admin-dash-stats-grid" style={{ padding: 0 }}>
                  <div className="stat-card" style={{ borderLeft: '4px solid var(--primary-green)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span className="stat-card-label">Ventas Totales</span>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--primary-green)" strokeWidth="2.5">
                        <line x1="12" y1="1" x2="12" y2="23"></line>
                        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                      </svg>
                    </div>
                    <span className="stat-card-value">Bs. {parseFloat(getTotalSales()).toLocaleString('es-BO', {minimumFractionDigits: 1})}</span>
                    <span className="stat-card-change" style={{ color: 'var(--text-muted)' }}>De órdenes con estado 'Completado'</span>
                  </div>

                  <div className="stat-card" style={{ borderLeft: '4px solid var(--accent-gold)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span className="stat-card-label">Pedidos Recibidos</span>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-gold)" strokeWidth="2.5">
                        <circle cx="9" cy="21" r="1"></circle>
                        <circle cx="20" cy="21" r="1"></circle>
                        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                      </svg>
                    </div>
                    <span className="stat-card-value">{orders.length}</span>
                    <span className="stat-card-change" style={{ fontSize: '0.8rem' }}>
                      <span style={{ color: 'var(--primary-green)', fontWeight: 'bold' }}>{getCompletedOrdersCount()} Comp</span> |{' '}
                      <span style={{ color: 'var(--offer-orange)', fontWeight: 'bold' }}>{getPendingOrdersCount()} Pend</span> |{' '}
                      <span style={{ color: '#d33', fontWeight: 'bold' }}>{getCancelledOrdersCount()} Can</span>
                    </span>
                  </div>

                  <div className="stat-card" style={{ borderLeft: '4px solid #0284c7' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span className="stat-card-label">Ticket Promedio</span>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0284c7" strokeWidth="2.5">
                        <path d="M21.21 15.89A10 10 0 1 1 8 2.83"></path>
                        <path d="M22 12A10 10 0 0 0 12 2v10z"></path>
                      </svg>
                    </div>
                    <span className="stat-card-value">Bs. {parseFloat(getAverageOrderValue()).toLocaleString('es-BO', {minimumFractionDigits: 1})}</span>
                    <span className="stat-card-change" style={{ color: 'var(--text-muted)' }}>Monto medio por venta</span>
                  </div>

                  <div className="stat-card" style={{ borderLeft: `4px solid ${getLowStockAlerts().length > 0 ? 'var(--offer-orange)' : 'var(--primary-green)'}` }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span className="stat-card-label">Alertas de Stock</span>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={getLowStockAlerts().length > 0 ? 'var(--offer-orange)' : 'var(--primary-green)'} strokeWidth="2.5">
                        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
                        <line x1="12" y1="9" x2="12" y2="13"></line>
                        <line x1="12" y1="17" x2="12.01" y2="17"></line>
                      </svg>
                    </div>
                    <span className="stat-card-value" style={{ color: getLowStockAlerts().length > 0 ? 'var(--offer-orange)' : 'inherit' }}>
                      {getLowStockAlerts().length}
                    </span>
                    <span className="stat-card-change" style={{ color: 'var(--text-muted)' }}>Productos con bajo inventario (≤ 5)</span>
                  </div>
                </div>

                {/* 2. Charts and Visualization Row */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', gap: '2rem' }}>
                  
                  {/* Column 1: Sales trends (7 days) */}
                  <div className="stat-card" style={{ padding: '1.5rem', background: 'white' }}>
                    <h3 style={{ fontSize: '1.05rem', marginBottom: '1.5rem', color: 'var(--primary-green)' }}>Historial de Ventas (Últimos 7 Días)</h3>
                    {(() => {
                      const trendData = getRevenueOverTime();
                      const maxAmount = Math.max(...trendData.map(d => d.amount), 200);
                      return (
                        <div style={{ width: '100%' }}>
                          <svg viewBox="0 0 400 200" style={{ width: '100%', height: 'auto', background: 'transparent' }}>
                            {/* Grid Lines */}
                            <line x1="30" y1="30" x2="390" y2="30" stroke="#f1f5f9" strokeWidth="1" />
                            <line x1="30" y1="80" x2="390" y2="80" stroke="#f1f5f9" strokeWidth="1" />
                            <line x1="30" y1="130" x2="390" y2="130" stroke="#f1f5f9" strokeWidth="1" />
                            <line x1="30" y1="170" x2="390" y2="170" stroke="#cbd5e1" strokeWidth="1.5" />
                            
                            {/* Bars */}
                            {trendData.map((d, index) => {
                              const barHeight = (d.amount / maxAmount) * 130;
                              const x = 45 + index * 48;
                              const y = 170 - barHeight;
                              return (
                                <g key={index}>
                                  <rect 
                                    x={x} 
                                    y={y} 
                                    width="24" 
                                    height={barHeight} 
                                    fill="var(--primary-green)" 
                                    rx="3" 
                                    style={{ transition: 'all 0.3s ease', cursor: 'pointer' }}
                                  >
                                    <title>{`Bs. ${d.amount.toFixed(1)}`}</title>
                                  </rect>
                                  {d.amount > 0 && (
                                    <text 
                                      x={x + 12} 
                                      y={y - 6} 
                                      textAnchor="middle" 
                                      fontSize="9" 
                                      fontWeight="bold" 
                                      fill="var(--primary-green)"
                                    >
                                      {d.amount.toFixed(0)}
                                    </text>
                                  )}
                                  <text 
                                    x={x + 12} 
                                    y="185" 
                                    textAnchor="middle" 
                                    fontSize="9" 
                                    fill="var(--text-muted)"
                                    fontWeight="bold"
                                  >
                                    {d.date}
                                  </text>
                                </g>
                              );
                            })}
                          </svg>
                        </div>
                      );
                    })()}
                  </div>

                  {/* Column 2: Category Breakdown */}
                  <div className="stat-card" style={{ padding: '2rem', background: 'white' }}>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: 'var(--primary-green)' }}>Ventas por Categoría</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginTop: '1rem' }}>
                      {getCategorySalesData().length === 0 ? (
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.98rem', textAlign: 'center', margin: '2rem 0' }}>Sin ventas registradas en categorías aún.</p>
                      ) : (
                        getCategorySalesData().map((c, idx) => (
                          <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.95rem', fontWeight: 'bold' }}>
                              <span>{c.category}</span>
                              <span style={{ color: 'var(--primary-green)' }}>Bs. {c.amount.toFixed(1)} ({c.percentage}%)</span>
                            </div>
                            <div style={{ background: '#f1f5f9', borderRadius: '999px', height: '12px', width: '100%', overflow: 'hidden' }}>
                              <div style={{ background: 'var(--primary-green)', height: '100%', width: `${c.percentage}%`, borderRadius: '999px' }}></div>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                </div>

                {/* 3. Detailed Lists Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', gap: '2rem' }}>
                  
                  {/* Top Selling Products */}
                  <div className="stat-card" style={{ padding: '1.5rem', background: 'white' }}>
                    <h3 style={{ fontSize: '1.05rem', marginBottom: '1rem', color: 'var(--primary-green)' }}>Packs más Vendidos</h3>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="admin-table" style={{ width: '100%' }}>
                        <thead>
                          <tr>
                            <th style={{ padding: '8px' }}>Rank</th>
                            <th style={{ padding: '8px' }}>Producto / Pack</th>
                            <th style={{ padding: '8px', textAlign: 'center' }}>Cant. Vendida</th>
                          </tr>
                        </thead>
                        <tbody>
                          {getTopProductsData().length === 0 ? (
                            <tr>
                              <td colSpan="3" style={{ textAlign: 'center', padding: '1.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>Aún no hay ventas de productos completadas.</td>
                            </tr>
                          ) : (
                            getTopProductsData().map((p, idx) => (
                              <tr key={idx}>
                                <td style={{ padding: '8px', fontWeight: 'bold', color: 'var(--accent-gold)' }}>#{idx + 1}</td>
                                <td style={{ padding: '8px', fontWeight: 'bold' }}>{p.name}</td>
                                <td style={{ padding: '8px', textAlign: 'center', fontWeight: 'bold', color: 'var(--primary-green)' }}>{p.qty} uds.</td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Sales by Branch/City */}
                  <div className="stat-card" style={{ padding: '1.5rem', background: 'white' }}>
                    <h3 style={{ fontSize: '1.05rem', marginBottom: '1rem', color: 'var(--primary-green)' }}>Ventas por Sucursal / Ciudad</h3>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="admin-table" style={{ width: '100%' }}>
                        <thead>
                          <tr>
                            <th style={{ padding: '8px' }}>Ciudad / Sucursal</th>
                            <th style={{ padding: '8px', textAlign: 'right' }}>Total Recaudado</th>
                          </tr>
                        </thead>
                        <tbody>
                          {getBranchSalesData().length === 0 ? (
                            <tr>
                              <td colSpan="2" style={{ textAlign: 'center', padding: '1.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>Aún no hay ventas por sucursal completadas.</td>
                            </tr>
                          ) : (
                            getBranchSalesData().map((b, idx) => (
                              <tr key={idx}>
                                <td style={{ padding: '8px', fontWeight: 'bold' }}>{b.city}</td>
                                <td style={{ padding: '8px', textAlign: 'right', fontWeight: 'bold', color: 'var(--primary-green)' }}>Bs. {b.amount.toFixed(1)}</td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>

                </div>

                {/* 4. Critical Stock Warnings Alert */}
                {getLowStockAlerts().length > 0 && (
                  <div style={{ padding: '1.5rem', background: '#fffbeb', borderLeft: '5px solid var(--offer-orange)', borderRadius: '12px', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--offer-orange)', fontWeight: 'bold' }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
                        <line x1="12" y1="9" x2="12" y2="13"></line>
                        <line x1="12" y1="17" x2="12.01" y2="17"></line>
                      </svg>
                      <span>¡Alerta Crítica! Productos con bajo nivel de stock (≤ 5 unidades)</span>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '10px', marginTop: '0.5rem' }}>
                      {getLowStockAlerts().map((alert) => (
                        <div key={alert.id} style={{ background: 'white', padding: '10px 15px', borderRadius: '8px', border: '1px solid #fed7aa', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem' }}>
                          <div>
                            <strong style={{ display: 'block', color: 'var(--text-dark)' }}>{alert.productName}</strong>
                            <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Sucursal: {alert.branchName}</span>
                          </div>
                          <span style={{ background: '#ffedd5', color: 'var(--offer-orange)', padding: '4px 8px', borderRadius: '4px', fontWeight: 'bold', fontSize: '0.8rem' }}>
                            {alert.stock} uds.
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB 1: ADJUSTMENTS & COMBOS */}
            {adminActiveTab === "config" && (
              <div className="animate-fade-in">
                {/* SUB-TABS NAVIGATION BAR FOR CONFIG PANEL (Visible only when not editing) */}
                {!editingCombo && !editingProduct && (
                  <div className="admin-subtabs-bar">
                    <button
                      type="button"
                      className={`admin-subtab-btn ${configSubTab === 'products' ? 'active' : ''}`}
                      onClick={() => setConfigSubTab('products')}
                    >
                      Productos Individuales
                    </button>
                    <button
                      type="button"
                      className={`admin-subtab-btn ${configSubTab === 'combos' ? 'active' : ''}`}
                      onClick={() => setConfigSubTab('combos')}
                    >
                      Combos y Packs
                    </button>
                    <button
                      type="button"
                      className={`admin-subtab-btn ${configSubTab === 'categories' ? 'active' : ''}`}
                      onClick={() => setConfigSubTab('categories')}
                    >
                      Categorías
                    </button>
                    <button
                      type="button"
                      className={`admin-subtab-btn ${configSubTab === 'settings' ? 'active' : ''}`}
                      onClick={() => setConfigSubTab('settings')}
                    >
                      Ajustes de Tienda
                    </button>
                  </div>
                )}

                {/* SUB-TAB: PRODUCTS MANAGEMENT */}
                {configSubTab === "products" && !editingCombo && (
                  <div>
                    {editingProduct ? (
                      /* PRODUCT EDITOR WIZARD */
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid var(--border-color)', paddingBottom: '10px' }}>
                          <div>
                            <span className="admin-dash-subtitle" style={{ display: 'block' }}>Edición de Producto</span>
                            <h3 style={{ fontSize: '1.5rem', color: 'var(--primary-green)', margin: 0, fontWeight: 900 }}>
                              {editingProduct.id ? `Modificar Producto: ${editingProduct.name}` : "Registrar Nuevo Producto"}
                            </h3>
                          </div>
                          <button 
                            type="button" 
                            className="btn-share" 
                            style={{ padding: '0.6rem 1.25rem', fontWeight: 800, fontSize: '0.9rem' }}
                            onClick={() => setEditingProduct(null)}
                          >
                            ← Volver a la Lista
                          </button>
                        </div>

                        <div className="admin-combo-editor-layout" style={{ marginTop: '1rem' }}>
                          <div className="dash-panel-card" style={{ padding: '2rem' }}>
                            {/* Product Wizard steps */}
                            <div className="wizard-steps-container">
                              <div 
                                className={`wizard-step ${productFormStep === 1 ? 'active' : ''}`}
                                onClick={() => setProductFormStep(1)}
                                style={{ cursor: 'pointer' }}
                              >
                                1. Información Básica
                              </div>
                              <div 
                                className={`wizard-step ${productFormStep === 2 ? 'active' : ''}`}
                                onClick={() => setProductFormStep(2)}
                                style={{ cursor: 'pointer' }}
                              >
                                2. Precios e Imágenes
                              </div>
                              <div 
                                className={`wizard-step ${productFormStep === 3 ? 'active' : ''}`}
                                onClick={() => setProductFormStep(3)}
                                style={{ cursor: 'pointer' }}
                              >
                                3. Consumo y Detalles
                              </div>
                            </div>

                            <form onSubmit={handleSaveProduct} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                              {productFormStep === 1 && (
                                <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                                  <div className="form-row-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                    <div className="form-group">
                                      <label className="form-label" style={{ fontWeight: 800 }}>Nombre del Producto *</label>
                                      <input 
                                        type="text" 
                                        className="form-input" 
                                        value={editingProduct.name}
                                        onChange={(e) => setEditingProduct({...editingProduct, name: e.target.value})}
                                        required
                                      />
                                    </div>
                                    <div className="form-group">
                                      <label className="form-label" style={{ fontWeight: 800 }}>Categoría *</label>
                                      <select 
                                        className="form-input"
                                        value={editingProduct.category_id}
                                        onChange={(e) => setEditingProduct({...editingProduct, category_id: e.target.value})}
                                        required
                                      >
                                        <option value="">Seleccionar Categoría</option>
                                        {categoriesList.map(cat => (
                                          <option key={cat.id} value={cat.id}>{cat.name}</option>
                                        ))}
                                      </select>
                                    </div>
                                  </div>

                                  <div className="form-row-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                    <div className="form-group">
                                      <label className="form-label" style={{ fontWeight: 800 }}>SKU Código (ej. A05) *</label>
                                      <input 
                                        type="text" 
                                        className="form-input" 
                                        value={editingProduct.sku}
                                        onChange={(e) => setEditingProduct({...editingProduct, sku: e.target.value})}
                                        required
                                      />
                                    </div>
                                    <div className="form-group">
                                      <label className="form-label" style={{ fontWeight: 800 }}>Tagline Frase (ej. Tu café con energía) *</label>
                                      <input 
                                        type="text" 
                                        className="form-input" 
                                        value={editingProduct.tagline || ""}
                                        onChange={(e) => setEditingProduct({...editingProduct, tagline: e.target.value})}
                                        required
                                      />
                                    </div>
                                  </div>

                                  <div className="form-group">
                                    <label className="form-label" style={{ fontWeight: 800 }}>Descripción Larga</label>
                                    <textarea 
                                      className="form-input" 
                                      rows="3"
                                      value={editingProduct.description || ""}
                                      onChange={(e) => setEditingProduct({...editingProduct, description: e.target.value})}
                                    ></textarea>
                                  </div>
                                </div>
                              )}

                              {productFormStep === 2 && (() => {
                                const allUrls = (editingProduct.media_urls || "")
                                  .split('\n')
                                  .map(url => url.trim())
                                  .filter(url => url !== "");
                                const mediaItems = allUrls.map((url, index) => ({ url, index, isVideo: isVideoUrl(url) }));
                                const prodImages = mediaItems.filter(item => !item.isVideo);
                                const prodVideos = mediaItems.filter(item => item.isVideo);

                                return (
                                  <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                                      <div className="form-group">
                                        <label className="form-label" style={{ fontWeight: 800 }}>Precio Oferta (Bs.) *</label>
                                        <input 
                                          type="number" 
                                          step="0.1" 
                                          className="form-input" 
                                          value={editingProduct.price_bs}
                                          onChange={(e) => setEditingProduct({...editingProduct, price_bs: e.target.value})}
                                          required
                                        />
                                      </div>
                                      <div className="form-group">
                                        <label className="form-label" style={{ fontWeight: 800 }}>Precio Regular (Bs.) *</label>
                                        <input 
                                          type="number" 
                                          step="0.1" 
                                          className="form-input" 
                                          value={editingProduct.original_price_bs}
                                          onChange={(e) => setEditingProduct({...editingProduct, original_price_bs: e.target.value})}
                                          required
                                        />
                                      </div>
                                      <div className="form-group">
                                        <label className="form-label" style={{ fontWeight: 800 }}>Precio Costo (Bs.)</label>
                                        <input 
                                          type="number" 
                                          step="0.1" 
                                          className="form-input" 
                                          value={editingProduct.cost_price_bs || ""}
                                          onChange={(e) => setEditingProduct({...editingProduct, cost_price_bs: e.target.value})}
                                          placeholder="ej. 123.2"
                                        />
                                      </div>
                                    </div>
                                    <details style={{ border: '1px solid #e2e8f0', borderRadius: '10px', padding: '12px', background: '#f8fafc', margin: '0.25rem 0' }}>
                                      <summary style={{ cursor: 'pointer', fontWeight: 700, fontSize: '0.88rem', color: '#475569', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
                                        Opciones Avanzadas (Opcional: Distribuidores, Puntos y Color de Fondo)
                                      </summary>
                                      <div style={{ marginTop: '12px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                          <div className="form-group">
                                            <label className="form-label" style={{ fontWeight: 800 }}>Precio Distribuidor (Bs.)</label>
                                            <input 
                                              type="number" 
                                              step="0.1" 
                                              className="form-input" 
                                              value={editingProduct.price_distributor_bs || ""}
                                              onChange={(e) => setEditingProduct({...editingProduct, price_distributor_bs: e.target.value})}
                                              placeholder="ej. 190.0"
                                            />
                                          </div>
                                          <div className="form-group">
                                            <label className="form-label" style={{ fontWeight: 800 }}>Puntos (PV) Tiens</label>
                                            <input 
                                              type="number" 
                                              step="1" 
                                              className="form-input" 
                                              value={editingProduct.points || ""}
                                              onChange={(e) => setEditingProduct({...editingProduct, points: e.target.value})}
                                              placeholder="ej. 28"
                                            />
                                          </div>
                                        </div>

                                        <div className="form-group">
                                          <label className="form-label" style={{ fontWeight: 800, display: 'flex', alignItems: 'center', gap: '6px' }}>
                                            Color de Fondo del Producto (Para fotos PNG transparentes)
                                          </label>
                                          <select 
                                            className="form-input" 
                                            value={editingProduct.bg_color || ""}
                                            onChange={(e) => setEditingProduct({...editingProduct, bg_color: e.target.value})}
                                            style={{ fontWeight: 'bold' }}
                                          >
                                            {MARKETING_COLORS.map(c => (
                                              <option key={c.value} value={c.value} style={{ background: c.value || 'white', color: '#333', fontWeight: 'bold' }}>
                                                {c.name} {c.value ? `(${c.value})` : ""}
                                              </option>
                                            ))}
                                          </select>
                                        </div>
                                      </div>
                                    </details>

                                    {/* SECCIÓN DE IMÁGENES */}
                                    <div style={{ padding: '1.25rem', border: '1px solid rgba(15, 61, 46, 0.08)', borderRadius: '12px', background: '#faf9f6' }}>
                                      <h4 style={{ margin: '0 0 10px 0', color: 'var(--primary-green)', fontWeight: 800, fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                        📷 Imágenes del Producto
                                      </h4>
                                      
                                      {/* Lista de Imágenes */}
                                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '1rem' }}>
                                        {prodImages.length === 0 ? (
                                          <div style={{ padding: '1.5rem', width: '100%', textAlign: 'center', border: '1.5px dashed rgba(15, 61, 46, 0.12)', borderRadius: '8px', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                            Sin imágenes cargadas aún. Sube una foto o añade una URL.
                                          </div>
                                        ) : (
                                          prodImages.map(({ url, index }, idx) => {
                                            const isCover = index === 0; // First URL overall is cover
                                            return (
                                              <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                                                <div style={{ position: 'relative', width: '100px', height: '100px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.03)' }}>
                                                  <img src={resolveAssetUrl(url)} alt="Vista previa" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                                                  {isCover && (
                                                    <span style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'var(--accent-gold)', color: 'var(--primary-green)', fontSize: '0.65rem', fontWeight: 900, textAlign: 'center', padding: '2px 0', textTransform: 'uppercase' }}>
                                                      Portada
                                                    </span>
                                                  )}
                                                  <button 
                                                    type="button" 
                                                    onClick={() => removeProdMedia(index)} 
                                                    style={{ position: 'absolute', top: '4px', right: '4px', background: 'rgba(239, 68, 68, 0.9)', color: 'white', border: 'none', borderRadius: '50%', width: '22px', height: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 'bold', boxShadow: '0 2px 4px rgba(0,0,0,0.2)' }}
                                                    title="Eliminar"
                                                  >
                                                    ×
                                                  </button>
                                                </div>
                                                
                                                {/* Controles de orden e imagen de portada */}
                                                <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                                                  <button 
                                                    type="button"
                                                    onClick={() => moveMediaInFilteredList(prodImages, idx, -1)} 
                                                    disabled={idx === 0} 
                                                    style={{ border: '1px solid #ebdcc9', background: idx === 0 ? '#f0f0f0' : 'white', padding: '2px 6px', borderRadius: '4px', cursor: idx === 0 ? 'not-allowed' : 'pointer', fontSize: '0.7rem', color: idx === 0 ? '#aaa' : '#333' }}
                                                    title="Mover Izquierda"
                                                  >
                                                    ◀
                                                  </button>
                                                  
                                                  {!isCover && (
                                                    <button 
                                                      type="button"
                                                      onClick={() => makeProdCover(index)} 
                                                      style={{ border: '1px solid #ebdcc9', background: '#e2ebd5', color: '#0f3d2e', padding: '2px 6px', borderRadius: '4px', cursor: 'pointer', fontSize: '0.65rem', fontWeight: 'bold' }}
                                                      title="Hacer Portada (Principal)"
                                                    >
                                                      ⭐ Portada
                                                    </button>
                                                  )}
                                                  
                                                  <button 
                                                    type="button"
                                                    onClick={() => moveMediaInFilteredList(prodImages, idx, 1)} 
                                                    disabled={idx === prodImages.length - 1} 
                                                    style={{ border: '1px solid #ebdcc9', background: idx === prodImages.length - 1 ? '#f0f0f0' : 'white', padding: '2px 6px', borderRadius: '4px', cursor: idx === prodImages.length - 1 ? 'not-allowed' : 'pointer', fontSize: '0.7rem', color: idx === prodImages.length - 1 ? '#aaa' : '#333' }}
                                                    title="Mover Derecha"
                                                  >
                                                    ▶
                                                  </button>
                                                </div>
                                              </div>
                                            );
                                          })
                                        )}
                                      </div>

                                      {/* Carga y Adición */}
                                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                        <div style={{ display: 'flex', gap: '8px' }}>
                                          <input 
                                            type="text" 
                                            placeholder="Pegar enlace de imagen (URL)..."
                                            className="form-input"
                                            style={{ flexGrow: 1, padding: '0.5rem 0.8rem', fontSize: '0.9rem' }}
                                            value={newImageUrl}
                                            onChange={(e) => setNewImageUrl(e.target.value)}
                                          />
                                          <button 
                                            type="button" 
                                            className="btn-admin-primary" 
                                            style={{ padding: '0.5rem 1rem', fontSize: '0.88rem', whiteSpace: 'nowrap' }}
                                            onClick={() => addProdImage(newImageUrl)}
                                          >
                                            Agregar URL
                                          </button>
                                        </div>

                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '4px' }}>
                                          <input 
                                            type="file" 
                                            accept="image/*"
                                            id="product-image-file-input"
                                            onChange={(e) => handleCloudinaryUpload(e, 'product_image')}
                                            disabled={uploadingImage}
                                            style={{ display: 'none' }}
                                          />
                                          <label 
                                            htmlFor="product-image-file-input" 
                                            className="btn-admin-primary" 
                                            style={{ padding: '0.5rem 1.2rem', fontSize: '0.88rem', background: '#0e4a36', display: 'inline-flex', alignItems: 'center', gap: '6px', cursor: 'pointer', borderRadius: '8px', fontWeight: 'bold', color: 'white' }}
                                          >
                                            📥 Subir Foto a Cloudinary
                                          </label>
                                          {uploadingImage && (
                                            <span style={{ fontSize: '0.85rem', color: 'var(--offer-orange)', fontWeight: 'bold' }}>
                                              ⏳ Subiendo... por favor espere...
                                            </span>
                                          )}
                                        </div>
                                      </div>
                                    </div>

                                    {/* SECCIÓN DE VIDEOS */}
                                    <div style={{ padding: '1.25rem', border: '1px solid rgba(15, 61, 46, 0.08)', borderRadius: '12px', background: '#faf9f6' }}>
                                      <h4 style={{ margin: '0 0 10px 0', color: 'var(--primary-green)', fontWeight: 800, fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                        🎥 Videos del Producto
                                      </h4>
                                      
                                      {/* Lista de Videos */}
                                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '1rem' }}>
                                        {prodVideos.length === 0 ? (
                                          <div style={{ padding: '1.5rem', width: '100%', textAlign: 'center', border: '1.5px dashed rgba(15, 61, 46, 0.12)', borderRadius: '8px', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                            Sin videos cargados aún. Sube un video o añade una URL de video.
                                          </div>
                                        ) : (
                                          prodVideos.map(({ url, index }, idx) => (
                                            <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                                              <div style={{ position: 'relative', width: '100px', height: '100px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'black', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.03)' }}>
                                                <video src={resolveAssetUrl(url)} autoPlay loop muted playsInline style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                                <button 
                                                  type="button" 
                                                  onClick={() => removeProdMedia(index)} 
                                                  style={{ position: 'absolute', top: '4px', right: '4px', background: 'rgba(239, 68, 68, 0.9)', color: 'white', border: 'none', borderRadius: '50%', width: '22px', height: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 'bold', boxShadow: '0 2px 4px rgba(0,0,0,0.2)' }}
                                                  title="Eliminar"
                                                >
                                                  ×
                                                </button>
                                              </div>
                                              
                                              {/* Controles de orden para videos */}
                                              <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                                                <button 
                                                  type="button"
                                                  onClick={() => moveMediaInFilteredList(prodVideos, idx, -1)} 
                                                  disabled={idx === 0} 
                                                  style={{ border: '1px solid #ebdcc9', background: idx === 0 ? '#f0f0f0' : 'white', padding: '2px 6px', borderRadius: '4px', cursor: idx === 0 ? 'not-allowed' : 'pointer', fontSize: '0.7rem', color: idx === 0 ? '#aaa' : '#333' }}
                                                  title="Mover Izquierda"
                                                >
                                                  ◀
                                                </button>
                                                <button 
                                                  type="button"
                                                  onClick={() => moveMediaInFilteredList(prodVideos, idx, 1)} 
                                                  disabled={idx === prodVideos.length - 1} 
                                                  style={{ border: '1px solid #ebdcc9', background: idx === prodVideos.length - 1 ? '#f0f0f0' : 'white', padding: '2px 6px', borderRadius: '4px', cursor: idx === prodVideos.length - 1 ? 'not-allowed' : 'pointer', fontSize: '0.7rem', color: idx === prodVideos.length - 1 ? '#aaa' : '#333' }}
                                                  title="Mover Derecha"
                                                >
                                                  ▶
                                                </button>
                                              </div>
                                            </div>
                                          ))
                                        )}
                                      </div>

                                      {/* Carga y Adición */}
                                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                        <div style={{ display: 'flex', gap: '8px' }}>
                                          <input 
                                            type="text" 
                                            placeholder="Pegar enlace de video (URL)..."
                                            className="form-input"
                                            style={{ flexGrow: 1, padding: '0.5rem 0.8rem', fontSize: '0.9rem' }}
                                            value={newVideoUrl}
                                            onChange={(e) => setNewVideoUrl(e.target.value)}
                                          />
                                          <button 
                                            type="button" 
                                            className="btn-admin-primary" 
                                            style={{ padding: '0.5rem 1rem', fontSize: '0.88rem', whiteSpace: 'nowrap' }}
                                            onClick={() => addProdVideo(newVideoUrl)}
                                          >
                                            Agregar URL
                                          </button>
                                        </div>

                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '4px' }}>
                                          <input 
                                            type="file" 
                                            accept="video/*"
                                            id="product-video-file-input"
                                            onChange={(e) => handleCloudinaryUpload(e, 'product_video')}
                                            disabled={uploadingImage}
                                            style={{ display: 'none' }}
                                          />
                                          <label 
                                            htmlFor="product-video-file-input" 
                                            className="btn-admin-primary" 
                                            style={{ padding: '0.5rem 1.2rem', fontSize: '0.88rem', background: '#0e4a36', display: 'inline-flex', alignItems: 'center', gap: '6px', cursor: 'pointer', borderRadius: '8px', fontWeight: 'bold', color: 'white' }}
                                          >
                                            📥 Subir Video a Cloudinary
                                          </label>
                                          {uploadingImage && (
                                            <span style={{ fontSize: '0.85rem', color: 'var(--offer-orange)', fontWeight: 'bold' }}>
                                              ⏳ Subiendo... por favor espere...
                                            </span>
                                          )}
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                );
                              })()}

                              {productFormStep === 3 && (
                                <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                                  <div className="form-group">
                                    <label className="form-label" style={{ fontWeight: 800 }}>Beneficios Clave (Uno por línea) *</label>
                                    <textarea 
                                      className="form-input" 
                                      rows="3" 
                                      placeholder="ej. Mejora la digestión&#10;Aporta energía natural sin taquicardia&#10;100% extracto de hierbas"
                                      value={Array.isArray(editingProduct.bullets) ? editingProduct.bullets.join('\n') : editingProduct.bullets || ""}
                                      onChange={(e) => setEditingProduct({...editingProduct, bullets: e.target.value})}
                                    ></textarea>
                                  </div>

                                  <div className="form-row-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                    <div className="form-group">
                                      <label className="form-label" style={{ fontWeight: 800 }}>Dosis Sugerida</label>
                                      <input 
                                        type="text" 
                                        className="form-input" 
                                        placeholder="ej. 1 sobre al día disuelto en agua tibia"
                                        value={editingProduct.dosage || ""}
                                        onChange={(e) => setEditingProduct({...editingProduct, dosage: e.target.value})}
                                      />
                                    </div>
                                    <div className="form-group">
                                      <label className="form-label" style={{ fontWeight: 800 }}>Detalle de Empaque / Contenido</label>
                                      <input 
                                        type="text" 
                                        className="form-input" 
                                        placeholder="ej. Caja original con 12 sobres de 15g"
                                        value={editingProduct.package_detail || ""}
                                        onChange={(e) => setEditingProduct({...editingProduct, package_detail: e.target.value})}
                                      />
                                    </div>
                                  </div>

                                  <div style={{ display: 'flex', gap: '20px', alignItems: 'center', background: '#f8fafc', padding: '10px 14px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                      <input 
                                        type="checkbox" 
                                        id="prodPinned"
                                        checked={!!editingProduct.pinned}
                                        onChange={(e) => setEditingProduct({...editingProduct, pinned: e.target.checked})}
                                        style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                                      />
                                      <label htmlFor="prodPinned" style={{ fontWeight: 800, cursor: 'pointer', fontSize: '0.9rem' }}>Destacar en Inicio</label>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                      <input 
                                        type="checkbox" 
                                        id="prodActive"
                                        checked={editingProduct.is_active !== false}
                                        onChange={(e) => setEditingProduct({...editingProduct, is_active: e.target.checked})}
                                        style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                                      />
                                      <label htmlFor="prodActive" style={{ fontWeight: 800, cursor: 'pointer', fontSize: '0.9rem' }}>Producto Activo / Visible en Tienda</label>
                                    </div>
                                  </div>

                                  {/* FICHA TÉCNICA AVANZADA (OPCIONAL) */}
                                  <details style={{ border: '1px solid #e2e8f0', borderRadius: '10px', padding: '12px', background: '#f8fafc' }}>
                                    <summary style={{ cursor: 'pointer', fontWeight: 700, fontSize: '0.88rem', color: '#475569', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
                                      Ficha Técnica Avanzada (Opcional: Alérgenos, Precauciones, ATP y Etiqueta)
                                    </summary>
                                    <div style={{ marginTop: '12px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                      <div className="form-row-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                        <div className="form-group">
                                          <label className="form-label" style={{ fontWeight: 800 }}>Etiqueta Destacada (Badge)</label>
                                          <input 
                                            type="text" 
                                            className="form-input" 
                                            placeholder="ej. Más Vendido, Popular"
                                            value={editingProduct.badge || ""}
                                            onChange={(e) => setEditingProduct({...editingProduct, badge: e.target.value})}
                                          />
                                        </div>
                                        <div className="form-group">
                                          <label className="form-label" style={{ fontWeight: 800 }}>Modo de Preparación Especial</label>
                                          <input 
                                            type="text" 
                                            className="form-input" 
                                            placeholder="ej. Disolver 1 sobre en 150ml de agua caliente"
                                            value={editingProduct.preparation_mode || ""}
                                            onChange={(e) => setEditingProduct({...editingProduct, preparation_mode: e.target.value})}
                                          />
                                        </div>
                                      </div>

                                      <div className="form-row-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                        <div className="form-group">
                                          <label className="form-label" style={{ fontWeight: 800 }}>Información de Alérgenos</label>
                                          <input 
                                            type="text" 
                                            className="form-input" 
                                            placeholder="ej. Contiene derivados de crustáceos y leche"
                                            value={editingProduct.allergen_info || ""}
                                            onChange={(e) => setEditingProduct({...editingProduct, allergen_info: e.target.value})}
                                          />
                                        </div>
                                        <div className="form-group">
                                          <label className="form-label" style={{ fontWeight: 800 }}>Precauciones / Contraindicaciones</label>
                                          <input 
                                            type="text" 
                                            className="form-input" 
                                            placeholder="ej. Evitar en niños y embarazadas"
                                            value={editingProduct.precautions || ""}
                                            onChange={(e) => setEditingProduct({...editingProduct, precautions: e.target.value})}
                                          />
                                        </div>
                                      </div>

                                      <div className="form-group">
                                        <label className="form-label" style={{ fontWeight: 800 }}>Beneficio ATP / Bioquímico</label>
                                        <input 
                                          type="text" 
                                          className="form-input" 
                                          placeholder="ej. Estimula la fosforilación oxidativa a nivel mitocondrial"
                                          value={editingProduct.atp_benefit || ""}
                                          onChange={(e) => setEditingProduct({...editingProduct, atp_benefit: e.target.value})}
                                        />
                                      </div>
                                    </div>
                                  </details>
                                </div>
                              )}

                              {/* Wizard Navigation */}
                              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1.5rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.25rem' }}>
                                <button
                                  type="button"
                                  className="btn-details-back"
                                  disabled={productFormStep === 1}
                                  onClick={() => setProductFormStep(prev => prev - 1)}
                                  style={{ padding: '0.6rem 1.2rem' }}
                                >
                                  Anterior
                                </button>

                                {productFormStep < 3 ? (
                                  <button
                                    type="button"
                                    className="btn-share"
                                    onClick={() => {
                                      if (productFormStep === 1 && (!editingProduct.name || !editingProduct.category_id || !editingProduct.sku)) {
                                        alert("Por favor completa los campos requeridos (*)");
                                        return;
                                      }
                                      if (productFormStep === 2 && (!editingProduct.price_bs || !editingProduct.original_price_bs || !editingProduct.media_urls)) {
                                        alert("Por favor completa los precios y URL de imagen");
                                        return;
                                      }
                                      setProductFormStep(prev => prev + 1);
                                    }}
                                    style={{ padding: '0.6rem 1.2rem' }}
                                  >
                                    Siguiente
                                  </button>
                                ) : (
                                  <button
                                    type="submit"
                                    className="btn-add-cart"
                                    style={{ padding: '0.6rem 1.5rem', background: 'var(--primary-green)', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 'bold' }}
                                  >
                                    Guardar Producto
                                  </button>
                                )}
                              </div>
                            </form>
                          </div>

                          {/* Live Preview Panel */}
                          <div className="live-preview-card-pane dash-panel-card" style={{ padding: '2rem', background: '#faf9f6', position: 'sticky', top: '20px', border: '1px solid rgba(15, 61, 46, 0.08)', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                            <h4 style={{ margin: 0, color: 'var(--accent-gold)', fontSize: '1rem', fontWeight: 800, textTransform: 'uppercase', borderBottom: '1px solid rgba(15, 61, 46, 0.08)', paddingBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                                Vista Previa en Vivo
                              </span>
                              <span style={{ fontSize: '0.7rem', textTransform: 'none', color: 'var(--text-muted)', background: '#e2ebd5', padding: '2px 8px', borderRadius: '12px', fontWeight: 'bold' }}>Solo Laptop/PC</span>
                            </h4>
                            <div className="product-card" style={{ width: '100%', maxWidth: '320px', margin: '0 auto', background: 'white', cursor: 'default', boxShadow: '0 4px 20px rgba(0,0,0,0.06)', borderRadius: '16px', overflow: 'hidden', pointerEvents: 'none' }}>
                              <div className="product-image-container" style={{ height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: editingProduct.bg_color || '#f8fdfb', position: 'relative' }}>
                                {(() => {
                                  const allUrls = (editingProduct.media_urls || "")
                                    .split('\n')
                                    .map(url => url.trim())
                                    .filter(url => url !== "");
                                  const mainImg = allUrls[0];
                                  if (mainImg) {
                                    if (isVideoUrl(mainImg)) {
                                      return <video src={resolveAssetUrl(mainImg)} autoPlay loop muted playsInline style={{ width: '100%', height: '100%', objectFit: 'contain' }} />;
                                    } else {
                                      return <img src={resolveAssetUrl(mainImg)} alt={getProductAlt(editingProduct.name)} style={{ width: '100%', height: '100%', objectFit: 'contain' }} loading="lazy" />;
                                    }
                                  } else {
                                    return (
                                      <div className="product-image-placeholder" style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'center' }}>
                                        <div className="doypack-illustration">
                                          <div className="doypack-zipper"></div>
                                          <div className="doypack-tag">
                                            <span className="doypack-tag-logo">TIENS</span>
                                            <div className="doypack-tag-dot"></div>
                                          </div>
                                        </div>
                                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Sin imagen aún</span>
                                      </div>
                                    );
                                  }
                                })()}

                              </div>
                              <div className="product-details" style={{ padding: '1.25rem' }}>
                                <span className="product-category" style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 600 }}>
                                  Tiens • {categoriesList.find(cat => String(cat.id) === String(editingProduct.category_id))?.name || 'Nutrición'}
                                </span>
                                <h3 className="product-name" style={{ fontSize: '1.2rem', fontWeight: 800, margin: '4px 0', color: 'var(--primary-green)' }}>
                                  {editingProduct.name || "Nombre del Producto"}
                                </h3>
                                <span style={{ display: 'block', fontSize: '0.85rem', color: '#7c581a', fontWeight: 700, marginBottom: '8px' }}>
                                  {editingProduct.tagline || "Tagline / Frase llamativa"}
                                </span>
                                
                                <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginTop: '8px', marginBottom: '8px' }}>
                                  <span style={{ fontSize: '1.3rem', fontWeight: 900, color: 'var(--primary-green)' }}>
                                    Bs. {parseFloat(editingProduct.price_bs || 0).toFixed(1)}
                                  </span>
                                  <span style={{ fontSize: '0.9rem', textDecoration: 'line-through', color: 'var(--text-muted)' }}>
                                    Bs. {parseFloat(editingProduct.original_price_bs || 0).toFixed(1)}
                                  </span>
                                </div>

                                {editingProduct.dosage && (
                                  <div style={{ marginTop: '8px', fontSize: '0.78rem', color: 'var(--primary-green)', background: 'rgba(15, 61, 46, 0.05)', padding: '6px 10px', borderRadius: '6px', fontWeight: 'bold' }}>
                                    💡 Modo de Uso: {editingProduct.dosage}
                                  </div>
                                )}
                                {editingProduct.package_detail && (
                                  <div style={{ marginTop: '6px', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                                    📦 Envase: {editingProduct.package_detail}
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      /* PRODUCTS LIST SECTION */
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <div>
                            <span className="admin-dash-subtitle" style={{ display: 'block' }}>Configuración de Catálogo</span>
                            <h2 style={{ fontSize: '1.6rem', color: 'var(--primary-green)', margin: 0, fontWeight: 900 }}>Productos en la Base de Datos</h2>
                          </div>
                          <button
                            type="button"
                            className="btn-admin-primary"
                            onClick={() => {
                              setProductFormStep(1);
                              setEditingProduct({
                                name: "",
                                sku: "",
                                tagline: "",
                                category_id: "1",
                                description: "",
                                price_bs: 260,
                                original_price_bs: 300,
                                media_urls: "",
                                bullets: "",
                                dosage: "",
                                package_detail: "",
                                badge: "",
                                pinned: false,
                                bg_color: "",
                                price_distributor_bs: 0,
                                points: 0
                              });
                            }}
                          >
                            + Crear Nuevo Producto
                          </button>
                        </div>

                        <div className="dash-panel-card" style={{ width: '100%' }}>
                          <div className="admin-price-table-container">
                            <table className="admin-price-table">
                              <thead>
                                <tr>
                                  <th>Imagen</th>
                                  <th>SKU / Nombre</th>
                                  <th>Categoría</th>
                                  <th>Precio Oferta</th>
                                  <th>Precio Regular</th>
                                  <th>Destacado</th>
                                  <th style={{ textAlign: 'right' }}>Acciones</th>
                                </tr>
                              </thead>
                              <tbody>
                                {products.map(prod => {
                                  const mainImg = getProductImage(prod.id);
                                  return (
                                    <tr key={prod.id}>
                                      <td>
                                        {mainImg ? (
                                          isVideoUrl(mainImg) ? (
                                            <video src={resolveAssetUrl(mainImg)} autoPlay loop muted playsInline style={{ width: '45px', height: '45px', objectFit: 'cover', borderRadius: '6px', background: '#faf9f6', border: '1px solid var(--border-color)' }} />
                                          ) : (
                                            <img src={resolveAssetUrl(mainImg)} alt={getProductAlt(prod.name)} style={{ width: '45px', height: '45px', objectFit: 'contain', borderRadius: '6px', background: '#faf9f6', border: '1px solid var(--border-color)' }} loading="lazy" />
                                          )
                                        ) : (
                                          <span className="badge-normal" style={{ fontSize: '0.65rem' }}>Sin foto</span>
                                        )}
                                      </td>
                                      <td>
                                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                                          <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--accent-gold)' }}>SKU: {prod.sku || 'N/A'}</span>
                                          <span style={{ fontWeight: 800, color: 'var(--primary-green)' }}>{prod.name}</span>
                                        </div>
                                      </td>
                                      <td>{categoriesList.find(c => String(c.id) === String(prod.category_id))?.name || 'General'}</td>
                                      <td style={{ fontWeight: 900, color: 'var(--primary-green)' }}>Bs. {parseFloat(prod.price_bs).toFixed(1)}</td>
                                      <td style={{ textDecoration: 'line-through', color: 'var(--text-muted)', fontSize: '0.85rem' }}>Bs. {parseFloat(prod.original_price_bs).toFixed(1)}</td>
                                      <td>
                                        {prod.pinned ? (
                                          <span className="badge-highlight" style={{ fontSize: '0.7rem' }}>Destacado</span>
                                        ) : (
                                          <span className="badge-normal" style={{ fontSize: '0.7rem' }}>Básico</span>
                                        )}
                                      </td>
                                      <td style={{ textAlign: 'right' }}>
                                        <div style={{ display: 'flex', gap: '6px', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
                                          <button 
                                            type="button" 
                                            className="btn-admin-edit"
                                            style={{ background: '#f0fdf4', borderColor: '#bbf7d0', color: '#166534', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                                            title="Duplicar este producto para crear uno nuevo rápidamente"
                                            onClick={async () => {
                                              let mediaUrls = "";
                                              const { data: imgList } = await supabase.from('product_images').select('url').eq('product_id', prod.id).order('position', { ascending: true });
                                              if (imgList && imgList.length > 0) {
                                                const uniqueUrls = [...new Set(imgList.map(i => i.url.trim()).filter(Boolean))];
                                                mediaUrls = uniqueUrls.join('\n');
                                              }
                                              const { id, created_at, ...rest } = prod;
                                              setProductFormStep(1);
                                              setEditingProduct({
                                                ...rest,
                                                name: `${prod.name} (Copia)`,
                                                sku: `${prod.sku ? prod.sku + '-COP' : ''}`,
                                                slug: "",
                                                media_urls: mediaUrls
                                              });
                                              if (window.Swal) {
                                                window.Swal.fire({
                                                  toast: true,
                                                  position: 'top-end',
                                                  icon: 'success',
                                                  title: 'Producto duplicado. Ajusta el nombre/precio y guarda.',
                                                  showConfirmButton: false,
                                                  timer: 2500
                                                });
                                              }
                                            }}
                                          >
                                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                                            Duplicar
                                          </button>
                                          <button 
                                            type="button" 
                                            className="btn-admin-edit"
                                            onClick={async () => {
                                              let mediaUrls = "";
                                              const { data: imgList } = await supabase.from('product_images').select('url').eq('product_id', prod.id).order('position', { ascending: true });
                                              if (imgList && imgList.length > 0) {
                                                const uniqueUrls = [...new Set(imgList.map(i => i.url.trim()).filter(Boolean))];
                                                mediaUrls = uniqueUrls.join('\n');
                                              }
                                              
                                              setProductFormStep(1);
                                              setEditingProduct({
                                                ...prod,
                                                media_urls: mediaUrls
                                              });
                                            }}
                                          >
                                            Editar
                                          </button>
                                          <button 
                                            type="button" 
                                            className="btn-admin-delete"
                                            onClick={() => handleDeleteProduct(prod.id)}
                                          >
                                            Borrar
                                          </button>
                                        </div>
                                      </td>
                                    </tr>
                                  );
                                })}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* SUB-TAB: COMBOS/KITS MANAGEMENT */}
                {configSubTab === "combos" && !editingProduct && (
                  <div>
                    {editingCombo ? (
                      /* DEDICATED WORKSPACE FOR EDITING/CREATING COMBOS */
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid var(--border-color)', paddingBottom: '10px' }}>
                          <div>
                            <span className="admin-dash-subtitle" style={{ display: 'block' }}>Edición de Pack / Combo</span>
                            <h3 style={{ fontSize: '1.5rem', color: 'var(--primary-green)', margin: 0, fontWeight: 900 }}>
                              {editingCombo.id ? `Modificar Pack: ${editingCombo.name}` : "Registrar Nuevo Pack / Combo"}
                            </h3>
                          </div>
                          <button 
                            type="button" 
                            className="btn-share" 
                            style={{ padding: '0.6rem 1.25rem', fontWeight: 800, fontSize: '0.9rem' }}
                            onClick={() => setEditingCombo(null)}
                          >
                            ← Volver a la Lista
                          </button>
                        </div>

                        <div className="admin-combo-editor-layout" style={{ marginTop: '1rem' }}>
                          <div className="dash-panel-card" style={{ padding: '2rem' }}>
                            {/* Wizard Steps Indicator */}
                            <div className="wizard-steps-container">
                              <div 
                                className={`wizard-step ${formStep === 1 ? 'active' : ''}`}
                                onClick={() => setFormStep(1)}
                                style={{ cursor: 'pointer' }}
                              >
                                1. Básico
                              </div>
                              <div 
                                className={`wizard-step ${formStep === 2 ? 'active' : ''}`}
                                onClick={() => setFormStep(2)}
                                style={{ cursor: 'pointer' }}
                              >
                                2. Precio & Inclusión
                              </div>
                              <div 
                                className={`wizard-step ${formStep === 3 ? 'active' : ''}`}
                                onClick={() => setFormStep(3)}
                                style={{ cursor: 'pointer' }}
                              >
                                3. Consumo & Destacar
                              </div>
                            </div>

                            <form onSubmit={handleSaveCombo} className="admin-edit-combo-form" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                              
                              {/* STEP 1: BASIC INFORMATION */}
                              {formStep === 1 && (
                                <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                                  <div className="form-row-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                    <div className="form-group">
                                      <label className="form-label" style={{ fontWeight: 800 }}>Nombre del Kit *</label>
                                      <input 
                                        type="text" 
                                        required
                                        className="form-input"
                                        placeholder="Ej. Kit Energía Diaria"
                                        value={editingCombo.name}
                                        onChange={(e) => setEditingCombo({...editingCombo, name: e.target.value})}
                                      />
                                    </div>
                                    <div className="form-group">
                                      <label className="form-label" style={{ fontWeight: 800 }}>Categoría *</label>
                                      <input 
                                        type="text" 
                                        required
                                        className="form-input"
                                        placeholder="Ej. Energía o Bienestar"
                                        value={editingCombo.category}
                                        onChange={(e) => setEditingCombo({...editingCombo, category: e.target.value})}
                                      />
                                    </div>
                                  </div>

                                  <div className="form-group">
                                    <label className="form-label" style={{ fontWeight: 800 }}>Frase de Impacto (Tagline) *</label>
                                    <input 
                                      type="text" 
                                      required
                                      className="form-input"
                                      placeholder="Ej. Despierta tu potencial con Cordycafe y Té Tianshi"
                                      value={editingCombo.tagline || ""}
                                      onChange={(e) => setEditingCombo({...editingCombo, tagline: e.target.value})}
                                    />
                                  </div>

                                  <div className="form-group">
                                    <label className="form-label" style={{ fontWeight: 800 }}>Descripción Larga del Combo *</label>
                                    <textarea 
                                      className="form-input" 
                                      rows="3"
                                      required
                                      placeholder="Ej. Pack completo diseñado para combatir el cansancio y mejorar tu vitalidad..."
                                      value={editingCombo.description || ""}
                                      onChange={(e) => setEditingCombo({...editingCombo, description: e.target.value})}
                                    ></textarea>
                                  </div>
                                </div>
                              )}

                              {/* STEP 2: PRICING, INCLUSIONS & MULTIMEDIA */}
                              {formStep === 2 && (() => {
                                const allUrls = (editingCombo.image_url || "")
                                  .split(',')
                                  .map(url => url.trim())
                                  .filter(url => url !== "");
                                const mediaItems = allUrls.map((url, index) => ({ url, index, isVideo: isVideoUrl(url) }));
                                const comboImages = mediaItems.filter(item => !item.isVideo);
                                const comboVideos = mediaItems.filter(item => item.isVideo);

                                return (
                                  <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                                    <div className="form-row-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                      <div className="form-group">
                                        <label className="form-label" style={{ fontWeight: 800 }}>Precio Oferta del Pack (Bs.) *</label>
                                        <input 
                                          type="number" 
                                          step="0.1"
                                          required
                                          className="form-input"
                                          placeholder="Ej. 188.5"
                                          value={editingCombo.price_bs}
                                          onChange={(e) => setEditingCombo({...editingCombo, price_bs: e.target.value})}
                                        />
                                      </div>
                                      <div className="form-group">
                                        <label className="form-label" style={{ fontWeight: 800 }}>Precio Regular Sumado (Bs.) *</label>
                                        <input 
                                          type="number" 
                                          step="0.1"
                                          required
                                          className="form-input"
                                          placeholder="Ej. 220"
                                          value={editingCombo.original_price_bs}
                                          onChange={(e) => setEditingCombo({...editingCombo, original_price_bs: e.target.value})}
                                        />
                                      </div>
                                    </div>
                                    <div className="form-row-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                      <div className="form-group">
                                        <label className="form-label" style={{ fontWeight: 800 }}>Lista de Productos Incluidos (ej: 1x Cordycafe, 1x Calcio) *</label>
                                        <input 
                                          type="text" 
                                          required
                                          className="form-input" 
                                          placeholder="Ej. 1x Cordycafe Tiens, 1x Calcio Nutritivo"
                                          value={editingCombo.includes}
                                          onChange={(e) => setEditingCombo({...editingCombo, includes: e.target.value})}
                                        />
                                      </div>
                                      <div className="form-group">
                                        <label className="form-label" style={{ fontWeight: 800 }}>Presentación del Combo (Envase)</label>
                                        <input 
                                          type="text" 
                                          className="form-input" 
                                          placeholder="Ej. Caja original de cartón + Doypack kraft"
                                          value={editingCombo.package_detail}
                                          onChange={(e) => setEditingCombo({...editingCombo, package_detail: e.target.value})}
                                        />
                                      </div>
                                    </div>

                                    {/* OPCIONES AVANZADAS (OPCIONAL) */}
                                    <details style={{ border: '1px solid #e2e8f0', borderRadius: '10px', padding: '12px', background: '#f8fafc', margin: '0.25rem 0' }}>
                                      <summary style={{ cursor: 'pointer', fontWeight: 700, fontSize: '0.88rem', color: '#475569', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
                                        Opciones Avanzadas (Opcional: Distribuidores, Puntos y Color de Fondo)
                                      </summary>
                                      <div style={{ marginTop: '12px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                        <div className="form-row-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                          <div className="form-group">
                                            <label className="form-label" style={{ fontWeight: 800 }}>Precio Distribuidor del Pack (Bs.)</label>
                                            <input 
                                              type="number" 
                                              step="0.1"
                                              className="form-input"
                                              placeholder="Ej. 140"
                                              value={editingCombo.price_distributor_bs || ""}
                                              onChange={(e) => setEditingCombo({...editingCombo, price_distributor_bs: e.target.value})}
                                            />
                                          </div>
                                          <div className="form-group">
                                            <label className="form-label" style={{ fontWeight: 800 }}>Puntos (PV) del Pack</label>
                                            <input 
                                              type="number" 
                                              step="1"
                                              className="form-input"
                                              placeholder="Ej. 15"
                                              value={editingCombo.points || ""}
                                              onChange={(e) => setEditingCombo({...editingCombo, points: e.target.value})}
                                            />
                                          </div>
                                        </div>

                                        <div className="form-group">
                                          <label className="form-label" style={{ fontWeight: 800, display: 'flex', alignItems: 'center', gap: '6px' }}>
                                            Color de Fondo del Combo (Para fotos PNG transparentes)
                                          </label>
                                          <select 
                                            className="form-input" 
                                            value={editingCombo.bg_color || ""}
                                            onChange={(e) => setEditingCombo({...editingCombo, bg_color: e.target.value})}
                                            style={{ fontWeight: 'bold' }}
                                          >
                                            {MARKETING_COLORS.map(c => (
                                              <option key={c.value} value={c.value} style={{ background: c.value || 'white', color: '#333', fontWeight: 'bold' }}>
                                                {c.name} {c.value ? `(${c.value})` : ""}
                                              </option>
                                            ))}
                                          </select>
                                        </div>
                                      </div>
                                    </details>

                                    {/* SECCIÓN DE IMÁGENES */}
                                    <div style={{ padding: '1.25rem', border: '1px solid rgba(15, 61, 46, 0.08)', borderRadius: '12px', background: '#faf9f6' }}>
                                      <h4 style={{ margin: '0 0 10px 0', color: 'var(--primary-green)', fontWeight: 800, fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
                                        Imágenes del Combo / Kit
                                      </h4>
                                      
                                      {/* Lista de Imágenes */}
                                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '1rem' }}>
                                        {comboImages.length === 0 ? (
                                          <div style={{ padding: '1.5rem', width: '100%', textAlign: 'center', border: '1.5px dashed rgba(15, 61, 46, 0.12)', borderRadius: '8px', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                            Sin imágenes cargadas aún. Sube una foto o añade una URL.
                                          </div>
                                        ) : (
                                          comboImages.map(({ url, index }, idx) => {
                                            const isCover = index === 0;
                                            return (
                                              <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                                                <div style={{ position: 'relative', width: '100px', height: '100px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.03)' }}>
                                                  <img src={resolveAssetUrl(url)} alt="Vista previa" style={{ width: '100%', height: '100%', objectFit: 'contain' }} loading="lazy" />
                                                  {isCover && (
                                                    <span style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'var(--accent-gold)', color: 'var(--primary-green)', fontSize: '0.65rem', fontWeight: 900, textAlign: 'center', padding: '2px 0', textTransform: 'uppercase' }}>
                                                      Portada
                                                    </span>
                                                  )}
                                                  <button 
                                                    type="button" 
                                                    onClick={() => removeComboMedia(index)} 
                                                    style={{ position: 'absolute', top: '4px', right: '4px', background: 'rgba(239, 68, 68, 0.9)', color: 'white', border: 'none', borderRadius: '50%', width: '22px', height: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 'bold', boxShadow: '0 2px 4px rgba(0,0,0,0.2)' }}
                                                    title="Eliminar"
                                                  >
                                                    ×
                                                  </button>
                                                </div>
                                                
                                                <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                                                  <button 
                                                    type="button"
                                                    onClick={() => moveComboMediaInFilteredList(comboImages, idx, -1)} 
                                                    disabled={idx === 0} 
                                                    style={{ border: '1px solid #ebdcc9', background: idx === 0 ? '#f0f0f0' : 'white', padding: '2px 6px', borderRadius: '4px', cursor: idx === 0 ? 'not-allowed' : 'pointer', fontSize: '0.7rem', color: idx === 0 ? '#aaa' : '#333' }}
                                                    title="Mover Izquierda"
                                                  >
                                                    ◀
                                                  </button>
                                                  
                                                  {!isCover && (
                                                    <button 
                                                      type="button"
                                                      onClick={() => makeComboCover(index)} 
                                                      style={{ border: '1px solid #ebdcc9', background: '#e2ebd5', color: '#0f3d2e', padding: '2px 6px', borderRadius: '4px', cursor: 'pointer', fontSize: '0.65rem', fontWeight: 'bold' }}
                                                      title="Hacer Portada (Principal)"
                                                    >
                                                      ⭐ Portada
                                                    </button>
                                                  )}
                                                  
                                                  <button 
                                                    type="button"
                                                    onClick={() => moveComboMediaInFilteredList(comboImages, idx, 1)} 
                                                    disabled={idx === comboImages.length - 1} 
                                                    style={{ border: '1px solid #ebdcc9', background: idx === comboImages.length - 1 ? '#f0f0f0' : 'white', padding: '2px 6px', borderRadius: '4px', cursor: idx === comboImages.length - 1 ? 'not-allowed' : 'pointer', fontSize: '0.7rem', color: idx === comboImages.length - 1 ? '#aaa' : '#333' }}
                                                    title="Mover Derecha"
                                                  >
                                                    ▶
                                                  </button>
                                                </div>
                                              </div>
                                            );
                                          })
                                        )}
                                      </div>

                                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                        <div style={{ display: 'flex', gap: '8px' }}>
                                          <input 
                                            type="text" 
                                            placeholder="Pegar enlace de imagen (URL)..."
                                            className="form-input"
                                            style={{ flexGrow: 1, padding: '0.5rem 0.8rem', fontSize: '0.9rem' }}
                                            value={newComboImageUrl}
                                            onChange={(e) => setNewComboImageUrl(e.target.value)}
                                          />
                                          <button 
                                            type="button" 
                                            className="btn-admin-primary" 
                                            style={{ padding: '0.5rem 1rem', fontSize: '0.88rem', whiteSpace: 'nowrap' }}
                                            onClick={() => addComboImage(newComboImageUrl)}
                                          >
                                            Agregar URL
                                          </button>
                                        </div>

                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                          <input 
                                            type="file" 
                                            accept="image/*"
                                            id="combo-image-file-input"
                                            onChange={(e) => handleCloudinaryUpload(e, 'combo_image')}
                                            disabled={uploadingImage}
                                            style={{ display: 'none' }}
                                          />
                                          <label htmlFor="combo-image-file-input" className="btn-admin-primary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', borderRadius: '6px', fontWeight: 'bold', color: 'white', background: '#0e4a36' }}>
                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: '5px' }}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
                                            Subir Foto
                                          </label>
                                        </div>
                                      </div>
                                    </div>

                                    {/* SECCIÓN DE VIDEOS */}
                                    <div style={{ padding: '1.25rem', border: '1px solid rgba(15, 61, 46, 0.08)', borderRadius: '12px', background: '#faf9f6', marginTop: '1rem' }}>
                                      <h4 style={{ margin: '0 0 10px 0', color: 'var(--primary-green)', fontWeight: 800, fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="23 7 16 12 23 17 23 7"></polygon><rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect></svg>
                                        Videos del Combo / Kit
                                      </h4>
                                      
                                      {/* Lista de Videos */}
                                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '1rem' }}>
                                        {comboVideos.length === 0 ? (
                                          <div style={{ padding: '1.5rem', width: '100%', textAlign: 'center', border: '1.5px dashed rgba(15, 61, 46, 0.12)', borderRadius: '8px', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                            Sin videos promocionales. Sube un video o añade una URL.
                                          </div>
                                        ) : (
                                          comboVideos.map(({ url, index }, idx) => {
                                            const isCover = index === 0;
                                            return (
                                              <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                                                <div style={{ position: 'relative', width: '100px', height: '100px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'black', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.03)' }}>
                                                  <video src={resolveAssetUrl(url)} muted autoPlay loop style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                                  {isCover && (
                                                    <span style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'var(--accent-gold)', color: 'var(--primary-green)', fontSize: '0.65rem', fontWeight: 900, textAlign: 'center', padding: '2px 0', textTransform: 'uppercase' }}>
                                                      Portada
                                                    </span>
                                                  )}
                                                  <button 
                                                    type="button" 
                                                    onClick={() => removeComboMedia(index)} 
                                                    style={{ position: 'absolute', top: '4px', right: '4px', background: 'rgba(239, 68, 68, 0.9)', color: 'white', border: 'none', borderRadius: '50%', width: '22px', height: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 'bold', boxShadow: '0 2px 4px rgba(0,0,0,0.2)' }}
                                                    title="Eliminar"
                                                  >
                                                    ×
                                                  </button>
                                                </div>

                                                <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                                                  <button 
                                                    type="button"
                                                    onClick={() => moveComboMediaInFilteredList(comboVideos, idx, -1)} 
                                                    disabled={idx === 0} 
                                                    style={{ border: '1px solid #ebdcc9', background: idx === 0 ? '#f0f0f0' : 'white', padding: '2px 6px', borderRadius: '4px', cursor: idx === 0 ? 'not-allowed' : 'pointer', fontSize: '0.7rem', color: idx === 0 ? '#aaa' : '#333' }}
                                                    title="Mover Izquierda"
                                                  >
                                                    ◀
                                                  </button>
                                                  
                                                  {!isCover && (
                                                    <button 
                                                      type="button"
                                                      onClick={() => makeComboCover(index)} 
                                                      style={{ border: '1px solid #ebdcc9', background: '#e2ebd5', color: '#0f3d2e', padding: '2px 6px', borderRadius: '4px', cursor: 'pointer', fontSize: '0.65rem', fontWeight: 'bold' }}
                                                      title="Hacer Portada (Principal)"
                                                    >
                                                      ⭐ Portada
                                                    </button>
                                                  )}
                                                  
                                                  <button 
                                                    type="button"
                                                    onClick={() => moveComboMediaInFilteredList(comboVideos, idx, 1)} 
                                                    disabled={idx === comboVideos.length - 1} 
                                                    style={{ border: '1px solid #ebdcc9', background: idx === comboVideos.length - 1 ? '#f0f0f0' : 'white', padding: '2px 6px', borderRadius: '4px', cursor: idx === comboVideos.length - 1 ? 'not-allowed' : 'pointer', fontSize: '0.7rem', color: idx === comboImages.length - 1 ? '#aaa' : '#333' }}
                                                    title="Mover Derecha"
                                                  >
                                                    ▶
                                                  </button>
                                                </div>
                                              </div>
                                            );
                                          })
                                        )}
                                      </div>

                                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                        <div style={{ display: 'flex', gap: '8px' }}>
                                          <input 
                                            type="text" 
                                            placeholder="Pegar enlace de video (URL)..."
                                            className="form-input"
                                            style={{ flexGrow: 1, padding: '0.5rem 0.8rem', fontSize: '0.9rem' }}
                                            value={newComboVideoUrl}
                                            onChange={(e) => setNewComboVideoUrl(e.target.value)}
                                          />
                                          <button 
                                            type="button" 
                                            className="btn-primary" 
                                            style={{ padding: '0.5rem 1rem', fontSize: '0.88rem', whiteSpace: 'nowrap', border: '1px solid var(--border-color)', borderRadius: '6px' }}
                                            onClick={() => addComboVideo(newComboVideoUrl)}
                                          >
                                            Agregar URL
                                          </button>
                                        </div>

                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                          <input 
                                            type="file" 
                                            accept="video/*"
                                            id="combo-video-file-input"
                                            onChange={(e) => handleCloudinaryUpload(e, 'combo_video')}
                                            disabled={uploadingImage}
                                            style={{ display: 'none' }}
                                          />
                                          <label htmlFor="combo-video-file-input" className="btn-admin-primary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', borderRadius: '6px', fontWeight: 'bold', color: 'white', background: '#0e4a36' }}>
                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: '5px' }}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
                                            Subir Video
                                          </label>
                                        </div>
                                      </div>
                                    </div>

                                    {uploadingImage && (
                                      <span style={{ fontSize: '0.85rem', color: 'var(--offer-orange)', fontWeight: 'bold', display: 'block', marginTop: '4px' }}>
                                        Subiendo archivo... por favor espere...
                                      </span>
                                    )}
                                  </div>
                                );
                              })()}

                              {/* STEP 3: CONSUMPTION AND PINNED BADGES */}
                              {formStep === 3 && (
                                <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                                  <div className="form-group">
                                    <label className="form-label" style={{ fontWeight: 800 }}>Detalles/Beneficios Clave (Uno por línea) *</label>
                                    <textarea 
                                      required
                                      className="form-input"
                                      rows="4"
                                      placeholder="Ej. Estimula el sistema inmune&#10;Aporta energía natural sin taquicardia&#10;Contiene calcio orgánico altamente absorbible"
                                      value={Array.isArray(editingCombo.bullets) ? editingCombo.bullets.join('\n') : editingCombo.bullets}
                                      onChange={(e) => setEditingCombo({...editingCombo, bullets: e.target.value})}
                                    ></textarea>
                                  </div>

                                  <div className="form-group">
                                    <label className="form-label" style={{ fontWeight: 800 }}>Dosis recomendada y Modo de uso *</label>
                                    <input 
                                      type="text" 
                                      required
                                      className="form-input"
                                      placeholder="Ej. Tomar 1 sobre de Cordycafe en la mañana y 1 sobre de Calcio antes de dormir."
                                      value={editingCombo.dosage}
                                      onChange={(e) => setEditingCombo({...editingCombo, dosage: e.target.value})}
                                    />
                                  </div>

                                  <div className="form-row-2" style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '1rem', alignItems: 'center' }}>
                                    <div className="form-group">
                                      <label className="form-label" style={{ fontWeight: 800 }}>Etiqueta de Oferta especial (ej: Popular, Más Vendido)</label>
                                      <input 
                                        type="text" 
                                        className="form-input"
                                        placeholder="Ej. Popular"
                                        value={editingCombo.badge || ""}
                                        onChange={(e) => setEditingCombo({...editingCombo, badge: e.target.value})}
                                      />
                                    </div>

                                    <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '8px', paddingTop: '1.5rem' }}>
                                      <input 
                                        type="checkbox" 
                                        id="pinned"
                                        checked={!!editingCombo.pinned}
                                        onChange={(e) => setEditingCombo({...editingCombo, pinned: e.target.checked})}
                                        style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                                      />
                                      <label htmlFor="pinned" style={{ fontWeight: 800, cursor: 'pointer' }}>Destacar en Inicio (Pinear)</label>
                                    </div>
                                  </div>
                                </div>
                              )}

                              {/* Navigation Buttons for Wizard */}
                              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1.5rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.25rem' }}>
                                <button 
                                  type="button" 
                                  className="btn-details-back"
                                  disabled={formStep === 1}
                                  onClick={() => setFormStep(prev => prev - 1)}
                                  style={{ padding: '0.6rem 1.2rem' }}
                                >
                                  Anterior
                                </button>
                                
                                {formStep < 3 ? (
                                  <button 
                                    type="button" 
                                    className="btn-share"
                                    onClick={() => {
                                      if (formStep === 1 && (!editingCombo.name || !editingCombo.category)) {
                                        alert("Por favor completa los campos requeridos (*)");
                                        return;
                                      }
                                      if (formStep === 2 && (!editingCombo.price_bs || !editingCombo.original_price_bs || !editingCombo.includes)) {
                                        alert("Por favor completa los precios e ingredientes requeridos (*)");
                                        return;
                                      }
                                      setFormStep(prev => prev + 1);
                                    }}
                                    style={{ padding: '0.6rem 1.25rem' }}
                                  >
                                    Siguiente
                                  </button>
                                ) : (
                                  <button 
                                    type="submit" 
                                    className="btn-add-cart"
                                    style={{ padding: '0.6rem 1.5rem', background: 'var(--primary-green)', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 'bold' }}
                                  >
                                    Guardar Combo / Kit
                                  </button>
                                )}
                              </div>
                            </form>
                          </div>

                          {/* Live Preview Panel for Combo */}
                          <div className="live-preview-card-pane dash-panel-card" style={{ padding: '2rem', background: '#faf9f6', position: 'sticky', top: '20px', border: '1px solid rgba(15, 61, 46, 0.08)', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                            <h4 style={{ margin: 0, color: 'var(--accent-gold)', fontSize: '1rem', fontWeight: 800, textTransform: 'uppercase', borderBottom: '1px solid rgba(15, 61, 46, 0.08)', paddingBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                                Vista Previa en Vivo
                              </span>
                              <span style={{ fontSize: '0.7rem', textTransform: 'none', color: 'var(--text-muted)', background: '#e2ebd5', padding: '2px 8px', borderRadius: '12px', fontWeight: 'bold' }}>Solo Laptop/PC</span>
                            </h4>
                            <div className="product-card" style={{ width: '100%', maxWidth: '320px', margin: '0 auto', background: 'white', cursor: 'default', boxShadow: '0 4px 20px rgba(0,0,0,0.06)', borderRadius: '16px', overflow: 'hidden', pointerEvents: 'none' }}>
                              <div className="product-image-container" style={{ height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: editingCombo.bg_color || '#f8fdfb', position: 'relative' }}>
                                {(() => {
                                  const urls = (editingCombo.image_url || "")
                                    .split(',')
                                    .map(url => url.trim())
                                    .filter(Boolean);
                                  const mainImg = urls[0];
                                  if (mainImg) {
                                    if (isVideoUrl(mainImg)) {
                                      return <video src={resolveAssetUrl(mainImg)} autoPlay loop muted playsInline style={{ width: '100%', height: '100%', objectFit: 'contain' }} />;
                                    } else {
                                      return <img src={resolveAssetUrl(mainImg)} alt={getProductAlt(editingCombo.name)} style={{ width: '100%', height: '100%', objectFit: 'contain' }} loading="lazy" />;
                                    }
                                  } else {
                                    return (
                                      <div className="product-image-placeholder" style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'center' }}>
                                        <div className="doypack-illustration">
                                          <div className="doypack-zipper"></div>
                                          <div className="doypack-tag" style={{ background: 'var(--accent-gold)' }}>
                                            <span className="doypack-tag-logo" style={{ color: 'var(--primary-green)' }}>PACK</span>
                                            <div className="doypack-tag-dot"></div>
                                          </div>
                                        </div>
                                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Mosaico autogenerado</span>
                                      </div>
                                    );
                                  }
                                })()}

                              </div>
                              <div className="product-details" style={{ padding: '1.25rem' }}>
                                <span className="product-category" style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 600 }}>
                                  Combo • {editingCombo.category || "General"}
                                </span>
                                <h3 className="product-name" style={{ fontSize: '1.2rem', fontWeight: 800, margin: '4px 0', color: 'var(--primary-green)' }}>
                                  {editingCombo.name || "Nombre del Combo"}
                                </h3>
                                <span style={{ display: 'block', fontSize: '0.85rem', color: '#7c581a', fontWeight: 700, marginBottom: '8px' }}>
                                  {editingCombo.tagline || "Tagline / Frase llamativa"}
                                </span>
                                
                                <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginTop: '8px', marginBottom: '8px' }}>
                                  <span style={{ fontSize: '1.3rem', fontWeight: 900, color: 'var(--primary-green)' }}>
                                    Bs. {parseFloat(editingCombo.price_bs || 0).toFixed(1)}
                                  </span>
                                  <span style={{ fontSize: '0.9rem', textDecoration: 'line-through', color: 'var(--text-muted)' }}>
                                    Bs. {parseFloat(editingCombo.original_price_bs || 0).toFixed(1)}
                                  </span>
                                </div>

                                {editingCombo.includes && (
                                  <div style={{ marginTop: '8px', fontSize: '0.78rem', color: 'var(--text-dark)', background: 'rgba(15, 61, 46, 0.05)', padding: '6px 10px', borderRadius: '6px' }}>
                                    <strong>Incluye:</strong> {editingCombo.includes}
                                  </div>
                                )}
                                {editingCombo.package_detail && (
                                  <div style={{ marginTop: '6px', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                                    <strong>Presentación:</strong> {editingCombo.package_detail}
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      /* LIST OF COMBOS IN CONFIG DATABASE */
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <div>
                            <span className="admin-dash-subtitle" style={{ display: 'block' }}>Configuración de Catálogo</span>
                            <h2 style={{ fontSize: '1.6rem', color: 'var(--primary-green)', margin: 0, fontWeight: 900 }}>Combos y Packs Registrados</h2>
                          </div>
                          <button 
                            type="button" 
                            className="btn-admin-primary" 
                            onClick={() => {
                              setFormStep(1);
                              setEditingCombo({
                                name: "",
                                category: "Energía",
                                price_bs: 50,
                                original_price_bs: 70,
                                includes: "",
                                bullets: "",
                                dosage: "",
                                package_detail: "Bolsa doypack kraft original sellada con sello de seguridad Kaldirev.",
                                description: "",
                                badge: "",
                                tagline: "",
                                image_url: "",
                                pinned: false,
                                price_distributor_bs: 0,
                                points: 0
                              });
                            }}
                          >
                            + Crear Nuevo Combo / Kit
                          </button>
                        </div>

                        {/* Combos list table card */}
                        <div className="dash-panel-card" style={{ width: '100%' }}>
                          <div className="admin-price-table-container">
                            <table className="admin-price-table">
                              <thead>
                                <tr>
                                  <th>Imagen</th>
                                  <th>Nombre del Kit</th>
                                  <th>Productos Incluidos</th>
                                  <th>Categoría</th>
                                  <th>Precio Oferta</th>
                                  <th>Precio Regular</th>
                                  <th>Catálogo</th>
                                  <th style={{ textAlign: 'right' }}>Acciones</th>
                                </tr>
                              </thead>
                              <tbody>
                                {combos.map(combo => (
                                  <tr key={combo.id}>
                                    <td>
                                      {getComboImage(combo.id) ? (
                                        isVideoUrl(getComboImage(combo.id)) ? (
                                          <video src={resolveAssetUrl(getComboImage(combo.id))} autoPlay loop muted playsInline style={{ width: '45px', height: '45px', objectFit: 'cover', borderRadius: '6px', background: '#faf9f6', border: '1px solid var(--border-color)' }} />
                                        ) : (
                                          <img src={resolveAssetUrl(getComboImage(combo.id))} alt={getProductAlt(combo.name, combo.category)} style={{ width: '45px', height: '45px', objectFit: 'contain', borderRadius: '6px', background: '#faf9f6', border: '1px solid var(--border-color)' }} loading="lazy" />
                                        )
                                      ) : (
                                        <span className="badge-normal" style={{ fontSize: '0.65rem' }}>Sin foto</span>
                                      )}
                                    </td>
                                    <td style={{ fontWeight: 800, color: 'var(--primary-green)' }}>{combo.name}</td>
                                    <td style={{ fontSize: '0.85rem', color: 'var(--text-muted)', maxWidth: '280px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} title={combo.includes}>
                                      {combo.includes}
                                    </td>
                                    <td>{combo.category}</td>
                                    <td style={{ fontWeight: 900, color: 'var(--primary-green)' }}>Bs. {parseFloat(combo.price_bs).toFixed(1)}</td>
                                    <td style={{ textDecoration: 'line-through', color: 'var(--text-muted)', fontSize: '0.85rem' }}>Bs. {parseFloat(combo.original_price_bs).toFixed(1)}</td>
                                    <td>
                                      {combo.pinned ? (
                                        <span className="badge-highlight" style={{ fontSize: '0.7rem' }}>Destacado</span>
                                      ) : (
                                        <span className="badge-normal" style={{ fontSize: '0.7rem' }}>Básico</span>
                                      )}
                                    </td>
                                    <td style={{ textAlign: 'right' }}>
                                      <div style={{ display: 'flex', gap: '6px', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
                                        <button 
                                          type="button" 
                                          className="btn-admin-edit"
                                          style={{ background: '#f0fdf4', borderColor: '#bbf7d0', color: '#166534', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                                          title="Duplicar este pack para crear uno nuevo rápidamente"
                                          onClick={() => {
                                            const { id, created_at, ...rest } = combo;
                                            setFormStep(1);
                                            setEditingCombo({
                                              ...rest,
                                              name: `${combo.name} (Copia)`,
                                              slug: ""
                                            });
                                            if (window.Swal) {
                                              window.Swal.fire({
                                                toast: true,
                                                position: 'top-end',
                                                icon: 'success',
                                                title: 'Pack duplicado. Ajusta el nombre/precio y guarda.',
                                                showConfirmButton: false,
                                                timer: 2500
                                              });
                                            }
                                          }}
                                        >
                                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                                          Duplicar
                                        </button>
                                        <button 
                                          type="button" 
                                          className="btn-admin-edit" 
                                          onClick={() => { setFormStep(1); setEditingCombo(combo); }}
                                        >
                                          Editar
                                        </button>
                                        <button 
                                          type="button" 
                                          className="btn-admin-delete" 
                                          onClick={() => handleDeleteCombo(combo.id)}
                                        >
                                          Borrar
                                        </button>
                                      </div>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* SUB-TAB: STORE SETTINGS */}
                {configSubTab === "settings" && (
                  <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div>
                      <span className="admin-dash-subtitle" style={{ display: 'block' }}>Ajustes e Integraciones</span>
                      <h2 style={{ fontSize: '1.6rem', color: 'var(--primary-green)', margin: 0, fontWeight: 900 }}>Configuración de Tienda</h2>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }} className="admin-settings-layout">
                      {/* Generales settings */}
                      <div className="dash-panel-card" style={{ padding: '1.5rem' }}>
                        <h3 style={{ fontSize: '1.25rem', color: 'var(--primary-green)', marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>🚀 Enlace de WhatsApp & Delivery</h3>
                        <form onSubmit={(e) => {
                          e.preventDefault();
                          const val = e.target.whatsapp_number.value;
                          handleSaveSettings('whatsapp_number', val);
                        }} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                          <div className="form-group">
                            <label className="form-label" style={{ fontWeight: 800 }}>Número Oficial de WhatsApp (con código de país, sin +)</label>
                            <input 
                              type="text" 
                              name="whatsapp_number"
                              className="form-input" 
                              defaultValue={config.whatsappNumber}
                              required
                            />
                            <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>ej. 59163488086 (código de Bolivia 591 + número)</span>
                          </div>
                          
                          <div className="form-group">
                            <label className="form-label" style={{ fontWeight: 800 }}>Tipo de Cambio (Bs. por USD)</label>
                            <input 
                              type="number" 
                              step="0.01"
                              className="form-input" 
                              value={config.exchangeRate}
                              onChange={(e) => handleSaveSettings('exchange_rate', e.target.value)}
                              required
                            />
                          </div>

                          <button type="submit" className="btn-add-cart" style={{ width: '100%', marginTop: '10px', background: 'var(--primary-green)', color: 'white', border: 'none', padding: '0.6rem 1.25rem', borderRadius: '8px', fontWeight: 'bold' }}>
                            Guardar Enlace Oficial
                          </button>
                        </form>
                      </div>

                      {/* Flash Deal Settings */}
                      <div className="dash-panel-card" style={{ padding: '1.5rem' }}>
                        <h3 style={{ fontSize: '1.25rem', color: 'var(--primary-green)', marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>⚡ Oferta Relámpago (Banner Superior)</h3>
                        <form onSubmit={(e) => {
                          e.preventDefault();
                          const val = {
                            is_active: e.target.is_active.checked,
                            title: e.target.title.value,
                            subtitle: e.target.subtitle.value,
                            discount_tag: e.target.discount_tag.value,
                            hours: parseInt(e.target.hours.value) || 0,
                            minutes: parseInt(e.target.minutes.value) || 0,
                            seconds: 0,
                            combo_id: parseInt(e.target.combo_id.value)
                          };
                          handleSaveSettings('flash_deal', val);
                        }} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                          <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                            <input 
                              type="checkbox" 
                              name="is_active"
                              id="flashActive"
                              defaultChecked={config.flashDeal?.is_active}
                              style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                            />
                            <label htmlFor="flashActive" style={{ fontWeight: 800, cursor: 'pointer' }}>Activar Oferta Relámpago</label>
                          </div>

                          <div className="form-group">
                            <label className="form-label" style={{ fontWeight: 800 }}>Título de la Oferta</label>
                            <input 
                              type="text" 
                              name="title"
                              className="form-input" 
                              defaultValue={config.flashDeal?.title}
                              required
                            />
                          </div>

                          <div className="form-group">
                            <label className="form-label" style={{ fontWeight: 800 }}>Subtítulo / Detalles</label>
                            <input 
                              type="text" 
                              name="subtitle"
                              className="form-input" 
                              defaultValue={config.flashDeal?.subtitle}
                              required
                            />
                          </div>

                          <div className="form-row-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                            <div className="form-group">
                              <label className="form-label" style={{ fontWeight: 800 }}>Etiqueta Descuento</label>
                              <input 
                                type="text" 
                                name="discount_tag"
                                className="form-input" 
                                placeholder="ej. 25% OFF"
                                defaultValue={config.flashDeal?.discount_tag}
                                required
                              />
                            </div>
                            <div className="form-group">
                              <label className="form-label" style={{ fontWeight: 800 }}>Combo Enlazado</label>
                              <select 
                                name="combo_id"
                                className="form-input"
                                defaultValue={config.flashDeal?.combo_id}
                                required
                              >
                                {combos.map(combo => (
                                  <option key={combo.id} value={combo.id}>{combo.name}</option>
                                ))}
                              </select>
                            </div>
                          </div>

                          <div className="form-row-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                            <div className="form-group">
                              <label className="form-label" style={{ fontWeight: 800 }}>Duración (Horas)</label>
                              <input 
                                type="number" 
                                name="hours"
                                className="form-input" 
                                defaultValue={config.flashDeal?.hours || 4}
                                required
                              />
                            </div>
                            <div className="form-group">
                              <label className="form-label" style={{ fontWeight: 800 }}>Minutos</label>
                              <input 
                                type="number" 
                                name="minutes"
                                className="form-input" 
                                defaultValue={config.flashDeal?.minutes || 30}
                                required
                              />
                            </div>
                          </div>

                          <button type="submit" className="btn-add-cart" style={{ width: '100%', marginTop: '10px', background: 'var(--primary-green)', color: 'white', border: 'none', padding: '0.6rem 1.25rem', borderRadius: '8px', fontWeight: 'bold' }}>
                            Guardar Ajuste de Oferta
                          </button>
                        </form>
                      </div>
                    </div>
                  </div>
                )}

                {configSubTab === "categories" && (
                  <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div>
                      <span className="admin-dash-subtitle" style={{ display: 'block' }}>Configuración de Estructura</span>
                      <h2 style={{ fontSize: '1.6rem', color: 'var(--primary-green)', margin: 0, fontWeight: 900 }}>Gestión de Categorías y Relaciones</h2>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1.9fr', gap: '1.5rem' }} className="admin-settings-layout">
                      {/* Formulario de Agregar / Editar Categoría */}
                      <div className="dash-panel-card" style={{ padding: '1.5rem', height: 'fit-content' }}>
                        <h3 style={{ fontSize: '1.25rem', color: 'var(--primary-green)', marginBottom: '1.25rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px', fontWeight: 800 }}>
                          {editingCategory && editingCategory.id ? '✏️ Editar Categoría' : '✨ Crear Nueva Categoría'}
                        </h3>
                        <form onSubmit={handleSaveCategory} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                          <div className="form-group">
                            <label className="form-label" style={{ fontWeight: 800 }}>Nombre de la Categoría *</label>
                            <input 
                              type="text" 
                              className="form-input" 
                              required 
                              placeholder="ej. Nutrición Deportiva"
                              value={editingCategory ? editingCategory.name : ""}
                              onChange={(e) => {
                                const name = e.target.value;
                                const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
                                if (editingCategory) {
                                  setEditingCategory({ ...editingCategory, name, slug });
                                } else {
                                  setEditingCategory({ name, slug, description: "" });
                                }
                              }}
                            />
                          </div>

                          <div className="form-group">
                            <label className="form-label" style={{ fontWeight: 800 }}>Slug (URL Amigable) *</label>
                            <input 
                              type="text" 
                              className="form-input" 
                              required 
                              placeholder="ej. nutricion-deportiva"
                              value={editingCategory ? editingCategory.slug : ""}
                              onChange={(e) => {
                                const slug = e.target.value.toLowerCase().replace(/[^a-z0-9-]+/g, '');
                                if (editingCategory) {
                                  setEditingCategory({ ...editingCategory, slug });
                                } else {
                                  setEditingCategory({ name: "", slug, description: "" });
                                }
                              }}
                            />
                          </div>

                          <div className="form-group">
                            <label className="form-label" style={{ fontWeight: 800 }}>Descripción</label>
                            <textarea 
                              className="form-input" 
                              rows="3" 
                              placeholder="Descripción breve de los productos en esta categoría..."
                              value={editingCategory ? editingCategory.description : ""}
                              onChange={(e) => {
                                const description = e.target.value;
                                if (editingCategory) {
                                  setEditingCategory({ ...editingCategory, description });
                                } else {
                                  setEditingCategory({ name: "", slug: "", description });
                                }
                              }}
                            ></textarea>
                          </div>

                          <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                            <button 
                              type="submit" 
                              className="btn-add-cart" 
                              style={{ flex: 1, background: 'var(--primary-green)', color: 'white', border: 'none', padding: '0.6rem', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}
                            >
                              Guardar
                            </button>
                            {editingCategory && (
                              <button 
                                type="button" 
                                className="btn-details-back" 
                                style={{ flex: 1, padding: '0.6rem' }}
                                onClick={() => setEditingCategory(null)}
                              >
                                Cancelar
                              </button>
                            )}
                          </div>
                        </form>
                      </div>

                      {/* Lista de Categorías y sus Productos */}
                      <div className="dash-panel-card" style={{ padding: '1.5rem' }}>
                        <h3 style={{ fontSize: '1.25rem', color: 'var(--primary-green)', marginBottom: '1.25rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px', fontWeight: 800 }}>
                          📋 Categorías Registradas
                        </h3>
                        
                        <div className="admin-price-table-container">
                          <table className="admin-price-table">
                            <thead>
                              <tr>
                                <th>ID</th>
                                <th>Nombre / Slug</th>
                                <th>Descripción</th>
                                <th>Productos</th>
                                <th style={{ textAlign: 'right' }}>Acciones</th>
                              </tr>
                            </thead>
                            <tbody>
                              {categoriesList.map(cat => {
                                const catProducts = products.filter(p => String(p.category_id) === String(cat.id));
                                return (
                                  <tr key={cat.id} style={{ verticalAlign: 'top' }}>
                                    <td style={{ fontWeight: 'bold', color: 'var(--accent-gold)' }}>#{cat.id}</td>
                                    <td>
                                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                                        <span style={{ fontWeight: 800, color: 'var(--primary-green)' }}>{cat.name}</span>
                                        <code style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{cat.slug}</code>
                                      </div>
                                    </td>
                                    <td style={{ fontSize: '0.8rem', maxWidth: '180px', whiteSpace: 'normal', wordBreak: 'break-word' }}>
                                      {cat.description || <span style={{ color: '#aaa', fontStyle: 'italic' }}>Sin descripción</span>}
                                    </td>
                                    <td>
                                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                        <span className="badge-highlight" style={{ fontSize: '0.72rem', display: 'inline-block', width: 'fit-content' }}>
                                          📦 {catProducts.length} producto{catProducts.length !== 1 ? 's' : ''}
                                        </span>
                                        {catProducts.length > 0 && (
                                          <div style={{ maxHeight: '70px', overflowY: 'auto', border: '1px solid #ebdcc9', borderRadius: '4px', padding: '4px 6px', background: '#faf9f6', fontSize: '0.7rem' }}>
                                            <ul style={{ margin: 0, paddingLeft: '12px', listStyleType: 'circle' }}>
                                              {catProducts.map(p => (
                                                <li key={p.id} style={{ color: 'var(--primary-green)', fontWeight: 600 }}>
                                                  {p.name} <span style={{ fontSize: '0.6rem', color: 'var(--accent-gold)' }}>({p.sku || 'N/A'})</span>
                                                </li>
                                              ))}
                                            </ul>
                                          </div>
                                        )}
                                      </div>
                                    </td>
                                    <td style={{ textAlign: 'right' }}>
                                      <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                                        <button 
                                          type="button" 
                                          className="btn-admin-edit"
                                          onClick={() => {
                                            setEditingCategory({
                                              id: cat.id,
                                              name: cat.name,
                                              slug: cat.slug,
                                              description: cat.description || ""
                                            });
                                          }}
                                        >
                                          Editar
                                        </button>
                                        <button 
                                          type="button" 
                                          className="btn-admin-delete"
                                          onClick={() => handleDeleteCategory(cat.id)}
                                        >
                                          Borrar
                                        </button>
                                      </div>
                                    </td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB 2: REGISTERED ORDERS LOG */}
            {adminActiveTab === "orders" && (
              <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <section className="admin-dash-stats-grid" style={{ padding: 0 }}>
                  <div className="stat-card">
                    <span className="stat-card-label">Ventas Totales</span>
                    <span className="stat-card-value">Bs. {getTotalSales()}</span>
                    <span className="stat-card-change">Pedidos completados</span>
                  </div>
                  <div className="stat-card">
                    <span className="stat-card-label">Pedidos Pendientes</span>
                    <span className="stat-card-value">{getPendingOrdersCount()} Activos</span>
                    <span className="stat-card-change">Por despachar</span>
                  </div>
                  <div className="stat-card">
                    <span className="stat-card-label">Total Pedidos</span>
                    <span className="stat-card-value">{orders.length}</span>
                    <span className="stat-card-change">Pedidos registrados en base de datos</span>
                  </div>
                </section>

                <div className="dash-panel-card">
                  <div className="orders-header-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
                    <h3 className="dash-panel-card-title" style={{ margin: 0, border: 'none', padding: 0 }}>Historial de Ventas</h3>
                    
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.9rem', fontWeight: 700 }}>Filtrar Estado:</span>
                      <select 
                        className="form-select"
                        style={{ width: '150px', padding: '0.4rem 0.6rem' }}
                        value={orderFilterStatus}
                        onChange={(e) => setOrderFilterStatus(e.target.value)}
                      >
                        <option value="Todos">Todos</option>
                        <option value="Pendiente">Pendientes</option>
                        <option value="Completado">Completados</option>
                        <option value="Cancelado">Cancelados</option>
                      </select>
                      <button type="button" className="btn-share" onClick={fetchOrders} style={{ padding: '0.5rem 1rem' }}>Refrescar</button>
                    </div>
                  </div>

                  {ordersLoading ? (
                    <div className="skeleton-container" style={{ padding: '2rem' }}>
                      <div className="skeleton-line" style={{ height: '30px', margin: '10px 0' }}></div>
                      <div className="skeleton-line" style={{ height: '30px', margin: '10px 0' }}></div>
                    </div>
                  ) : filteredOrders.length === 0 ? (
                    <div className="admin-empty-state" style={{ padding: '4rem 1rem' }}>
                      <p>No se encontraron pedidos con el filtro seleccionado.</p>
                    </div>
                  ) : (
                    <div className="admin-price-table-container">
                      <table className="admin-price-table">
                        <thead>
                          <tr>
                            <th>Fecha</th>
                            <th>Cliente</th>
                            <th>WhatsApp</th>
                            <th>Detalle Envío</th>
                            <th>Detalle de Kits</th>
                            <th>Pago</th>
                            <th>Logística</th>
                            <th>Total</th>
                            <th>Estado</th>
                            <th>Acciones</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredOrders.map(order => (
                            <tr key={order.id}>
                              <td style={{ fontSize: '0.78rem', whiteSpace: 'nowrap' }}>
                                {new Date(order.created_at).toLocaleDateString('es-BO', {
                                  day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit'
                                })}
                              </td>
                              <td style={{ fontWeight: 700 }}>{order.customer_name}</td>
                              <td>
                                <a 
                                  href={`https://wa.me/${order.phone}`} 
                                  target="_blank" 
                                  rel="noreferrer"
                                  style={{ color: 'var(--primary-green)', fontWeight: 800, textDecoration: 'underline' }}
                                >
                                  {order.phone}
                                </a>
                              </td>
                              <td>
                                <span style={{ display: 'block', fontSize: '0.82rem' }}>{order.address}</span>
                                <span style={{ fontSize: '0.75rem', color: 'var(--accent-gold)', fontWeight: 700 }}>
                                  {order.city} ({branches.find(b => b.id === order.branch_id)?.name || 'SCZ'})
                                </span>
                                {order.gps_coordinates && (
                                  <a 
                                    href={order.gps_coordinates} 
                                    target="_blank" 
                                    rel="noreferrer" 
                                    style={{ display: 'flex', alignItems: 'center', gap: '2px', fontSize: '0.72rem', color: '#1a73e8', textDecoration: 'underline', marginTop: '4px' }}
                                  >
                                    📍 Ver GPS Maps
                                  </a>
                                )}
                              </td>
                              <td>
                                <ul style={{ listStyle: 'none', paddingLeft: 0, fontSize: '0.82rem' }}>
                                  {Array.isArray(order.items) && order.items.map((item, idx) => (
                                    <li key={idx}>
                                      <strong>{item.quantity}x</strong> {item.name}
                                    </li>
                                  ))}
                                </ul>
                              </td>
                              <td>
                                <span style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600 }}>{order.payment_method === 'QR Libelula' ? 'QR Libélula' : order.payment_method}</span>
                                {order.payment_method === 'QR Libelula' && (
                                  <div style={{ marginTop: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                    <span className={`status-pill status-${order.qr_payment_status === 'Pagado' ? 'completado' : 'pendiente'}`} style={{ fontSize: '0.72rem', padding: '2px 6px' }}>
                                      {order.qr_payment_status || 'Pendiente'}
                                    </span>
                                    {order.qr_payment_status !== 'Pagado' && (
                                      <button
                                        className="btn-qty"
                                        style={{ fontSize: '0.7rem', padding: '2px 4px', border: '1px solid var(--accent-gold)', cursor: 'pointer', background: 'none' }}
                                        onClick={async () => {
                                          const { error } = await supabase
                                            .from('orders')
                                            .update({ qr_payment_status: 'Pagado' })
                                            .eq('id', order.id);
                                          if (error) {
                                            window.Swal.fire('Error', error.message, 'error');
                                          } else {
                                            window.Swal.fire('Pago Confirmado', 'Pedido marcado como pagado exitosamente.', 'success');
                                            fetchOrders();
                                          }
                                        }}
                                      >
                                        Confirmar
                                      </button>
                                    )}
                                  </div>
                                )}
                              </td>
                              <td>
                                <span style={{ display: 'block', fontSize: '0.82rem', fontWeight: 'bold' }}>{order.delivery_method}</span>
                                {order.delivery_method?.includes('Nacional') || order.delivery_method?.includes('OCS') ? (
                                  <div style={{ marginTop: '5px', display: 'flex', gap: '4px', flexDirection: 'column' }}>
                                    <input 
                                      type="text" 
                                      placeholder="Guía OCS..." 
                                      className="form-input"
                                      style={{ width: '105px', padding: '0.2rem 0.4rem', fontSize: '0.78rem' }}
                                      defaultValue={order.tracking_id || ''}
                                      onBlur={async (e) => {
                                        const newTrackingId = e.target.value;
                                        if (newTrackingId !== order.tracking_id) {
                                          const { error } = await supabase
                                            .from('orders')
                                            .update({ tracking_id: newTrackingId })
                                            .eq('id', order.id);
                                          if (error) {
                                            window.Swal.fire('Error', error.message, 'error');
                                          } else {
                                            window.Swal.fire({
                                              title: 'Rastreo Guardado',
                                              text: `Guía de envío actualizada.`,
                                              icon: 'success',
                                              timer: 1200,
                                              showConfirmButton: false
                                            });
                                            fetchOrders();
                                          }
                                        }
                                      }}
                                    />
                                    {order.tracking_id && (
                                      <button
                                        className="btn-share"
                                        style={{ padding: '2px 6px', fontSize: '0.72rem', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
                                        onClick={() => {
                                          const trackingMsg = `¡Hola ${order.customer_name}! Tu pedido de suplementos Kaldirev ya ha sido despachado por OCS Courier interdepartamental. 📦\n\nTu número de guía de rastreo es: *${order.tracking_id}*.\nPuedes realizar el seguimiento en la sucursal de OCS o bus de flota indicada.\n\n¡Gracias por tu confianza! 🌱`;
                                          const waUrl = `https://api.whatsapp.com/send?phone=${order.phone}&text=${encodeURIComponent(trackingMsg)}`;
                                          window.open(waUrl, '_blank');
                                        }}
                                      >
                                        📲 Enviar Guía WA
                                      </button>
                                    )}
                                  </div>
                                ) : (
                                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Mismo día local</span>
                                )}
                              </td>
                              <td style={{ fontWeight: 800, color: 'var(--primary-green)', fontSize: '1.05rem' }}>Bs. {parseFloat(order.total_bs).toFixed(1)}</td>
                              <td>
                                <span className={`status-pill status-${order.status.toLowerCase()}`}>
                                  {order.status}
                                </span>
                              </td>
                              <td>
                                <div style={{ display: 'flex', gap: '6px' }}>
                                  {order.status !== 'Completado' && (
                                    <button 
                                      className="btn-admin-edit" 
                                      onClick={() => handleUpdateOrderStatus(order.id, 'Completado')}
                                    >
                                      ✔ Listo
                                    </button>
                                  )}
                                  {order.status !== 'Cancelado' && (
                                    <button 
                                      className="btn-admin-delete" 
                                      onClick={() => handleUpdateOrderStatus(order.id, 'Cancelado')}
                                    >
                                      ✖ Cancelar
                                    </button>
                                  )}
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB 4: STOCKS AND BRANCHES */}
            {adminActiveTab === "stocks" && (
              <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {/* Branches List & Management */}
                <div className="dash-panel-card" style={{ width: '100%' }}>
                  <div style={{ borderBottom: '2px solid var(--border-color)', paddingBottom: '10px', marginBottom: '1.25rem' }}>
                    <h3 style={{ fontSize: '1.3rem', color: 'var(--primary-green)', margin: 0 }}>
                      Sucursales Activas y Costos de Envío
                    </h3>
                  </div>
                  <div className="admin-price-table-container">
                    <table className="admin-price-table">
                      <thead>
                        <tr>
                          <th>ID</th>
                          <th>Ciudad / Sucursal</th>
                          <th>Dirección / Almacén</th>
                          <th>Costo de Envío (Bs.)</th>
                          <th>Acciones</th>
                        </tr>
                      </thead>
                      <tbody>
                        {branches.map(b => (
                          <tr key={b.id}>
                            <td>{b.id}</td>
                            <td><strong>{b.name}</strong></td>
                            <td>{b.address || 'Sin dirección registrada'}</td>
                            <td>
                              <input 
                                type="number" 
                                className="form-input" 
                                style={{ width: '80px', padding: '0.3rem 0.5rem', fontSize: '0.85rem' }}
                                value={b.shipping_cost_bs} 
                                onChange={(e) => {
                                  const newVal = parseFloat(e.target.value) || 0;
                                  setBranches(prev => prev.map(item => item.id === b.id ? { ...item, shipping_cost_bs: newVal } : item));
                                }}
                              />
                            </td>
                            <td>
                              <button 
                                className="btn-success-close" 
                                style={{ padding: '0.3rem 0.8rem', fontSize: '0.8rem', width: 'auto', background: 'var(--accent-gold)' }}
                                onClick={async () => {
                                  const { error } = await supabase
                                    .from('branches')
                                    .update({ shipping_cost_bs: b.shipping_cost_bs })
                                    .eq('id', b.id);
                                  if (error) {
                                    window.Swal.fire('Error', error.message, 'error');
                                  } else {
                                    window.Swal.fire({
                                      title: 'Costo Guardado',
                                      text: `Envío para ${b.name} actualizado.`,
                                      icon: 'success',
                                      timer: 1500,
                                      showConfirmButton: false
                                    });
                                    fetchStoreData();
                                  }
                                }}
                              >
                                Guardar Bs.
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Stock Matrix Editor Grid */}
                <div className="dash-panel-card" style={{ width: '100%' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', borderBottom: '2px solid var(--border-color)', paddingBottom: '10px' }}>
                    <h3 style={{ fontSize: '1.3rem', color: 'var(--primary-green)', margin: 0 }}>
                      Matriz de Existencias Multi-Stock
                    </h3>
                    <span style={{ fontSize: '0.85rem', color: 'var(--accent-gold)', fontWeight: 'bold' }}>
                      Control de Inventario por Almacén
                    </span>
                  </div>

                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
                    Modifica el stock directamente en los casilleros de cada sucursal y presiona el botón "Guardar Cambios de Inventario" para actualizar la base de datos de Supabase.
                  </p>

                  <div className="admin-price-table-container">
                    <table className="admin-price-table">
                      <thead>
                        <tr>
                          <th>Producto Individual</th>
                          {branches.map(b => (
                            <th key={b.id}>{b.name} (Stock)</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {products.map(product => (
                          <tr key={product.id}>
                            <td style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                              {getProductImage(product.id) && (
                                <img src={getProductImage(product.id)} alt={getProductAlt(product.name)} style={{ width: '30px', height: '30px', objectFit: 'cover', borderRadius: '4px' }} loading="lazy" />
                              )}
                              <strong>{product.name}</strong>
                            </td>
                            {branches.map(b => {
                              const getStockForBranch = (pId, bId) => {
                                const obj = productStocks.find(s => s.product_id === pId && s.branch_id === bId);
                                return obj ? obj.stock : 0;
                              };
                              return (
                                <td key={b.id}>
                                  <input 
                                    type="number" 
                                    className="form-input" 
                                    style={{ width: '100px', padding: '0.3rem 0.5rem', fontSize: '0.9rem', fontWeight: 'bold' }}
                                    value={getStockForBranch(product.id, b.id)} 
                                    onChange={(e) => {
                                      const newStockVal = parseInt(e.target.value) || 0;
                                      setProductStocks(prev => {
                                        const exists = prev.some(s => s.product_id === product.id && s.branch_id === b.id);
                                        if (exists) {
                                          return prev.map(s => (s.product_id === product.id && s.branch_id === b.id) ? { ...s, stock: newStockVal } : s);
                                        } else {
                                          return [...prev, { product_id: product.id, branch_id: b.id, stock: newStockVal }];
                                        }
                                      });
                                    }}
                                  />
                                </td>
                              );
                            })}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'flex-end' }}>
                    <button
                      type="button"
                      className="btn-success-close"
                      style={{ padding: '0.85rem 1.75rem', width: 'auto', background: 'var(--primary-green)', fontWeight: 'bold', fontSize: '0.95rem' }}
                      onClick={async () => {
                        try {
                          const upsertPayload = productStocks.map(s => ({
                            product_id: s.product_id,
                            branch_id: s.branch_id,
                            stock: s.stock
                          }));
                          
                          const { error } = await supabase
                            .from('product_stock')
                            .upsert(upsertPayload, { onConflict: 'product_id,branch_id' });
                          
                          if (error) throw error;

                          window.Swal.fire({
                            title: 'Inventario Guardado',
                            text: 'Las existencias de todos los productos y sucursales han sido actualizadas en la base de datos.',
                            icon: 'success',
                            confirmButtonColor: 'var(--primary-green)'
                          });
                          fetchStoreData();
                        } catch (err) {
                          window.Swal.fire('Error al guardar inventario', err.message, 'error');
                        }
                      }}
                    >
                      💾 Guardar Cambios de Inventario
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: TESTIMONIALS & FAQS */}
            {adminActiveTab === "extras" && (
              <div className="admin-two-cols animate-fade-in" style={{ padding: 0 }}>
                {/* Testimonials */}
                <div className="dash-panel-card">
                  <h3 className="dash-panel-card-title">Gestionar Opiniones de Clientes</h3>
                  <form onSubmit={handleSaveTestimonial} style={{ marginBottom: '2rem', padding: '1rem', background: '#faf9f5', borderRadius: '12px' }}>
                    <h4 style={{ marginBottom: '1rem' }}>{editingTestimonial?.id ? "Editar Opinión" : "Crear Nueva Opinión"}</h4>
                    <div className="form-group">
                      <label className="form-label">Texto de la Opinión</label>
                      <textarea 
                        className="form-input"
                        rows="2"
                        required
                        value={editingTestimonial?.text || ""}
                        onChange={(e) => setEditingTestimonial({ ...editingTestimonial, text: e.target.value })}
                      />
                    </div>
                    <div className="form-row-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '0.5rem' }}>
                      <div className="form-group">
                        <label className="form-label">Autor y Ciudad</label>
                        <input 
                          type="text" 
                          className="form-input"
                          placeholder="Ej. Pedro V. (Santa Cruz)"
                          required
                          value={editingTestimonial?.author || ""}
                          onChange={(e) => setEditingTestimonial({ ...editingTestimonial, author: e.target.value })}
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Estrellas</label>
                        <select 
                          className="form-select"
                          value={editingTestimonial?.stars || 5}
                          onChange={(e) => setEditingTestimonial({ ...editingTestimonial, stars: e.target.value })}
                        >
                          <option value="5">5 Estrellas</option>
                          <option value="4">4 Estrellas</option>
                          <option value="3">3 Estrellas</option>
                        </select>
                      </div>
                    </div>
                    <div style={{ marginTop: '1rem', display: 'flex', gap: '8px' }}>
                      <button type="submit" className="btn-dash-save" style={{ flexGrow: 1 }}>
                        Guardar Opinión
                      </button>
                      {editingTestimonial && (
                        <button type="button" className="btn-dash-cancel" onClick={() => setEditingTestimonial(null)}>
                          Cancelar
                        </button>
                      )}
                    </div>
                  </form>

                  <div style={{ maxHeight: '350px', overflowY: 'auto' }}>
                    {testimonials.map(t => (
                      <div key={t.id} style={{ padding: '0.75rem', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                          <p style={{ fontSize: '0.85rem', fontStyle: 'italic' }}>"{t.text}"</p>
                          <span style={{ fontSize: '0.75rem', fontWeight: 700 }}>{t.author} - {t.stars} ⭐</span>
                        </div>
                        <div style={{ display: 'flex', gap: '4px' }}>
                          <button type="button" className="btn-share" style={{ padding: '2px 6px', fontSize: '0.75rem' }} onClick={() => setEditingTestimonial(t)}>Editar</button>
                          <button type="button" className="btn-back-to-cart" style={{ padding: '2px 6px', fontSize: '0.75rem', color: 'red' }} onClick={() => handleDeleteTestimonial(t.id)}>Borrar</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* FAQs */}
                <div className="dash-panel-card">
                  <h3 className="dash-panel-card-title">Gestionar Preguntas Frecuentes</h3>
                  <form onSubmit={handleSaveFaq} style={{ marginBottom: '2rem', padding: '1rem', background: '#faf9f5', borderRadius: '12px' }}>
                    <h4 style={{ marginBottom: '1rem' }}>{editingFaq?.id ? "Editar Pregunta" : "Crear Nueva Pregunta"}</h4>
                    <div className="form-group">
                      <label className="form-label">Pregunta</label>
                      <input 
                        type="text" 
                        className="form-input" 
                        required
                        value={editingFaq?.question || ""}
                        onChange={(e) => setEditingFaq({ ...editingFaq, question: e.target.value })}
                      />
                    </div>
                    <div className="form-group" style={{ marginTop: '0.5rem' }}>
                      <label className="form-label">Respuesta</label>
                      <textarea 
                        className="form-input"
                        rows="3"
                        required
                        value={editingFaq?.answer || ""}
                        onChange={(e) => setEditingFaq({ ...editingFaq, answer: e.target.value })}
                      />
                    </div>
                    <div className="form-group" style={{ marginTop: '0.5rem' }}>
                      <label className="form-label">Orden</label>
                      <input 
                        type="number" 
                        className="form-input"
                        value={editingFaq?.display_order || 0}
                        onChange={(e) => setEditingFaq({ ...editingFaq, display_order: e.target.value })}
                      />
                    </div>
                    <div style={{ marginTop: '1rem', display: 'flex', gap: '8px' }}>
                      <button type="submit" className="btn-dash-save" style={{ flexGrow: 1 }}>
                        Guardar Pregunta
                      </button>
                      {editingFaq && (
                        <button type="button" className="btn-dash-cancel" onClick={() => setEditingFaq(null)}>
                          Cancelar
                        </button>
                      )}
                    </div>
                  </form>

                  <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
                    {faqs.map(f => (
                      <div key={f.id} style={{ padding: '0.75rem', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ maxWidth: '75%' }}>
                          <p style={{ fontSize: '0.85rem', fontWeight: 700 }}>{f.question}</p>
                          <p style={{ fontSize: '0.75rem', color: '#666' }}>{f.answer.substring(0, 85)}...</p>
                        </div>
                        <div style={{ display: 'flex', gap: '4px' }}>
                          <button type="button" className="btn-share" style={{ padding: '2px 6px', fontSize: '0.75rem' }} onClick={() => setEditingFaq(f)}>Editar</button>
                          <button type="button" className="btn-back-to-cart" style={{ padding: '2px 6px', fontSize: '0.75rem', color: 'red' }} onClick={() => handleDeleteFaq(f.id)}>Borrar</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB: REDES SOCIALES */}
            {adminActiveTab === "social" && (
              <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#faf9f6', padding: '1.25rem', borderRadius: '12px', border: '1px solid var(--border-color)', flexWrap: 'wrap', gap: '10px' }}>
                  <div>
                    <h3 style={{ margin: 0, fontSize: '1.1rem', color: 'var(--primary-green)' }}>Gestor de Muro de Redes Sociales</h3>
                    <p style={{ margin: '4px 0 0 0', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                      Administra las publicaciones diarias de Facebook, Instagram, TikTok y YouTube que aparecen en la tienda.
                    </p>
                  </div>
                  <button 
                    type="button" 
                    className="btn-back-to-cart" 
                    style={{ padding: '0.5rem 1rem', fontSize: '0.8rem', background: '#fff', color: '#ff6600', border: '1px solid #ff6600', display: 'flex', alignItems: 'center', gap: '6px' }}
                    onClick={handleResetDefaultSocialPosts}
                  >
                    Restaurar Predeterminados
                  </button>
                </div>

                {/* CONFIGURACIÓN DE APIS Y SINCRONIZACIÓN AUTOMÁTICA */}
                <div className="admin-card" style={{ background: '#fff', padding: '1.5rem', borderRadius: '12px', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-color)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem', borderBottom: '1px solid #eee', paddingBottom: '10px', flexWrap: 'wrap' }}>
                    <div style={{ background: 'rgba(225, 48, 108, 0.1)', color: '#e1306c', width: '36px', height: '36px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
                      </svg>
                    </div>
                    <div>
                      <h4 style={{ margin: 0, fontSize: '1rem', color: 'var(--primary-green)', fontWeight: 800 }}>Sincronización Automática con la API de Instagram</h4>
                      <p style={{ margin: '2px 0 0 0', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        Carga y actualiza tus fotos reales de Instagram automáticamente sin mover un dedo.
                      </p>
                    </div>
                  </div>

                  <form onSubmit={handleSaveSocialConfig} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
                      <div className="form-group">
                        <label className="form-label" style={{ fontWeight: 'bold' }}>Instagram Access Token (Token de Acceso de Larga Duración)</label>
                        <input 
                          type="password" 
                          className="form-input"
                          placeholder="Pega tu token de acceso de Instagram aquí..."
                          value={socialForm.instagram_token || ''}
                          onChange={(e) => setSocialForm({ ...socialForm, instagram_token: e.target.value })}
                          style={{ width: '100%', padding: '0.65rem', borderRadius: '8px', border: '1px solid var(--border-color)', fontSize: '0.85rem' }}
                        />
                      </div>
                      
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', justifyContent: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <input 
                            type="checkbox" 
                            id="socialAutoSync"
                            checked={socialForm.auto_sync || false}
                            onChange={(e) => setSocialForm({ ...socialForm, auto_sync: e.target.checked })}
                            style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                          />
                          <label htmlFor="socialAutoSync" className="form-label" style={{ margin: 0, cursor: 'pointer', fontWeight: 'bold', userSelect: 'none' }}>
                            Activar Sincronización Automática (Cada 4 horas)
                          </label>
                        </div>
                        <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                          El sitio web actualizará el feed y refrescará el token en segundo plano de forma transparente al cargarse.
                        </span>
                      </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#fcfaf2', padding: '0.85rem 1.25rem', borderRadius: '10px', border: '1px solid #ebdcc9', flexWrap: 'wrap', gap: '10px' }}>
                      <div style={{ fontSize: '0.8rem' }}>
                        <span style={{ color: 'var(--text-muted)' }}>Última sincronización exitosa: </span>
                        <strong style={{ color: 'var(--primary-green)' }}>
                          {socialConfig.last_sync ? new Date(socialConfig.last_sync).toLocaleString('es-BO') : 'Nunca sincronizado'}
                        </strong>
                        {socialConfig.token_updated_at && (
                          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                            Token guardado de forma segura en Supabase. Se auto-refrescará automáticamente antes de vencer.
                          </div>
                        )}
                      </div>
                      
                      <div style={{ display: 'flex', gap: '10px' }}>
                        <button type="submit" className="btn-dash-save" style={{ padding: '0.6rem 1.25rem', fontSize: '0.85rem' }}>
                          Guardar y Sincronizar
                        </button>
                        {socialConfig.instagram_token && (
                          <button 
                            type="button" 
                            className="btn-share" 
                            style={{ padding: '0.6rem 1.25rem', fontSize: '0.85rem', background: '#fff', border: '1px solid var(--border-color)' }}
                            onClick={async () => {
                              try {
                                if (window.Swal) {
                                  window.Swal.fire({
                                    title: 'Sincronizando...',
                                    text: 'Conectando con Meta para importar tus fotos...',
                                    allowOutsideClick: false,
                                    didOpen: () => {
                                      window.Swal.showLoading();
                                    }
                                  });
                                }
                                await syncInstagramPosts(socialConfig.instagram_token, socialConfig, socialPosts);
                                if (window.Swal) {
                                  window.Swal.fire({
                                    title: '¡Sincronización Completada!',
                                    text: 'Publicaciones reales de Instagram actualizadas correctamente.',
                                    icon: 'success',
                                    confirmButtonColor: '#0f3d2e'
                                  });
                                }
                              } catch (err) {
                                if (window.Swal) {
                                  window.Swal.fire({
                                    title: 'Fallo al Sincronizar',
                                    text: err.message || 'Error de conexión',
                                    icon: 'error',
                                    confirmButtonColor: '#0f3d2e'
                                  });
                                } else {
                                  alert("Error: " + err.message);
                                }
                              }
                            }}
                          >
                            🔄 Sincronizar Ahora
                          </button>
                        )}
                      </div>
                    </div>

                    <details style={{ background: '#faf9f6', padding: '1rem', borderRadius: '10px', border: '1px solid var(--border-color)' }}>
                      <summary style={{ fontSize: '0.85rem', fontWeight: 'bold', color: 'var(--primary-green)', cursor: 'pointer', outline: 'none', userSelect: 'none' }}>
                        ¿Cómo obtengo mi Token de Acceso de Instagram Gratis? (Paso a Paso)
                      </summary>
                      <div style={{ marginTop: '0.75rem', fontSize: '0.8rem', lineHeight: '1.5', color: 'var(--text-dark)' }}>
                        <ol style={{ paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                          <li>Inicia sesión en <a href="https://developers.facebook.com/" target="_blank" rel="noopener noreferrer" style={{ color: '#007185', fontWeight: 'bold', textDecoration: 'underline' }}>Meta for Developers</a> con tu Facebook comercial.</li>
                          <li>Crea una app (<strong>Mis Apps</strong> &rarr; <strong>Crear App</strong>). Elige <strong>Otro</strong> &rarr; <strong>Consumidor</strong> o añade el producto <strong>Instagram Basic Display</strong>.</li>
                          <li>Configura la visualización básica y en la pestaña de roles añade tu cuenta personal de Instagram como <strong>Instagram Test User</strong> (Usuario de pruebas de Instagram).</li>
                          <li>Acepta la invitación en tu cuenta de Instagram (desde la app móvil o web en <i>Configuración &rarr; Aplicaciones y sitios web &rarr; Apps de prueba</i>).</li>
                          <li>Regresa al panel de Meta Developers, ve al generador de tokens de usuario de prueba y haz clic en <strong>Generate Token</strong>.</li>
                          <li>Inicia sesión en Instagram, autoriza los permisos y copia el token largo que te genera. Pégalo arriba y presiona Guardar.</li>
                        </ol>
                        <p style={{ marginTop: '8px', fontStyle: 'italic', color: 'var(--text-muted)' }}>
                          <strong>Nota de seguridad:</strong> Este token es de solo lectura. Se guarda de forma segura en tu base de datos Supabase y permite automatizar las actualizaciones del feed.
                        </p>
                      </div>
                    </details>
                  </form>
                </div>

                <div className="admin-grid-two-cols" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
                  {/* FORMULARIO DE EDICIÓN/CREACIÓN */}
                  <div className="admin-card" style={{ background: '#fff', padding: '1.5rem', borderRadius: '12px', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-color)' }}>
                    <h4 style={{ fontSize: '1rem', marginBottom: '1.25rem', color: 'var(--primary-green)', fontWeight: 800, borderBottom: '1px solid #eee', paddingBottom: '8px' }}>
                      {editingSocialPost ? "Editar Publicación" : "Añadir Nueva Publicación"}
                    </h4>
                    
                    <form onSubmit={handleSaveSocialPost}>
                      <div className="form-group" style={{ marginBottom: '1rem' }}>
                        <label className="form-label">Plataforma *</label>
                        <select 
                          className="form-input"
                          value={socialForm.platform}
                          onChange={(e) => setSocialForm({ ...socialForm, platform: e.target.value })}
                          required
                          style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid var(--border-color)' }}
                        >
                          <option value="instagram">Instagram</option>
                          <option value="tiktok">TikTok</option>
                          <option value="facebook">Facebook</option>
                          <option value="youtube">YouTube</option>
                        </select>
                      </div>

                      <div className="form-group" style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <input 
                          type="checkbox" 
                          id="socialUseNativeEmbed"
                          checked={socialForm.use_native_embed}
                          onChange={(e) => setSocialForm({ ...socialForm, use_native_embed: e.target.checked })}
                          style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                        />
                        <label htmlFor="socialUseNativeEmbed" className="form-label" style={{ margin: 0, cursor: 'pointer', userSelect: 'none' }}>
                          Usar Embebido Oficial Nativo (Muestra tu post real en vivo)
                        </label>
                      </div>

                      <div className="form-group" style={{ marginBottom: '1rem' }}>
                        <label className="form-label">URL de la Imagen {!socialForm.use_native_embed && " *"}</label>
                        <input 
                          type="url" 
                          className="form-input"
                          placeholder="https://images.unsplash.com/... (opcional si usas embebido)"
                          value={socialForm.image_url}
                          onChange={(e) => setSocialForm({ ...socialForm, image_url: e.target.value })}
                          required={!socialForm.use_native_embed}
                          style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid var(--border-color)' }}
                        />
                        <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block', marginTop: '4px' }}>
                          Opcional si usas embebido nativo. De lo contrario, copia la dirección de la imagen de tu publicación.
                        </span>
                      </div>

                      <div className="form-group" style={{ marginBottom: '1rem' }}>
                        <label className="form-label">Enlace al Post Original *</label>
                        <input 
                          type="url" 
                          className="form-input"
                          placeholder="https://www.instagram.com/p/... o enlace oficial"
                          value={socialForm.post_url}
                          onChange={(e) => setSocialForm({ ...socialForm, post_url: e.target.value })}
                          required
                          style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid var(--border-color)' }}
                        />
                        <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block', marginTop: '4px' }}>
                          Enlace de la publicación original de Instagram, TikTok, Facebook o YouTube.
                        </span>
                      </div>

                      <div className="form-group" style={{ marginBottom: '1rem' }}>
                        <label className="form-label">Descripción / Caption {!socialForm.use_native_embed && " *"}</label>
                        <textarea 
                          className="form-input"
                          rows="3"
                          placeholder="Escribe el pie de foto descriptivo del post (opcional si usas embebido)..."
                          value={socialForm.caption}
                          onChange={(e) => setSocialForm({ ...socialForm, caption: e.target.value })}
                          required={!socialForm.use_native_embed}
                          style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid var(--border-color)' }}
                        />
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '1.25rem' }}>
                        <div className="form-group">
                          <label className="form-label">Likes Simulados</label>
                          <input 
                            type="number" 
                            className="form-input"
                            value={socialForm.likes}
                            onChange={(e) => setSocialForm({ ...socialForm, likes: e.target.value })}
                            style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid var(--border-color)' }}
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Comentarios</label>
                          <input 
                            type="number" 
                            className="form-input"
                            value={socialForm.comments}
                            onChange={(e) => setSocialForm({ ...socialForm, comments: e.target.value })}
                            style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid var(--border-color)' }}
                          />
                        </div>
                      </div>

                      <div className="form-group" style={{ marginBottom: '1.25rem' }}>
                        <label className="form-label">Fecha de Publicación</label>
                        <input 
                          type="date" 
                          className="form-input"
                          value={socialForm.date}
                          onChange={(e) => setSocialForm({ ...socialForm, date: e.target.value })}
                          style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid var(--border-color)' }}
                        />
                      </div>

                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button type="submit" className="btn-dash-save" style={{ flexGrow: 1, padding: '0.75rem' }}>
                          {editingSocialPost ? "Guardar Cambios" : "Añadir Publicación"}
                        </button>
                        {editingSocialPost && (
                          <button 
                            type="button" 
                            className="btn-dash-cancel" 
                            style={{ padding: '0.75rem' }} 
                            onClick={() => {
                              setEditingSocialPost(null);
                              setSocialForm({
                                platform: 'instagram',
                                image_url: '',
                                post_url: '',
                                caption: '',
                                date: new Date().toISOString().split('T')[0],
                                likes: 0,
                                comments: 0
                              });
                            }}
                          >
                            Cancelar
                          </button>
                        )}
                      </div>
                    </form>
                  </div>

                  {/* LISTADO DE PUBLICACIONES EXISTENTES */}
                  <div className="admin-card" style={{ background: '#fff', padding: '1.5rem', borderRadius: '12px', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column' }}>
                    <h4 style={{ fontSize: '1rem', marginBottom: '1.25rem', color: 'var(--primary-green)', fontWeight: 800, borderBottom: '1px solid #eee', paddingBottom: '8px' }}>
                      Publicaciones Activas ({socialPosts.length})
                    </h4>
                    
                    <div style={{ flexGrow: 1, maxHeight: '550px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px', paddingRight: '4px' }}>
                      {socialPosts.length === 0 ? (
                        <p style={{ textAlign: 'center', color: 'var(--text-muted)', margin: '2rem 0', fontSize: '0.9rem' }}>
                          No hay publicaciones en el feed. Agrega una arriba o restaura las predeterminadas.
                        </p>
                      ) : (
                        socialPosts.map(post => {
                          let platformColor = '#e1306c';
                          if (post.platform === 'tiktok') platformColor = '#000000';
                          if (post.platform === 'facebook') platformColor = '#1877f2';
                          if (post.platform === 'youtube') platformColor = '#ff0000';

                          return (
                            <div key={post.id} style={{ display: 'flex', gap: '12px', padding: '10px', background: '#faf9f6', borderRadius: '8px', border: '1px solid #eee', alignItems: 'center' }}>
                              <img 
                                src={post.image_url && !post.image_url.includes('fbcdn') && !post.image_url.includes('cdninstagram') ? post.image_url : resolveAssetUrl('isotipo-512.png')} 
                                alt={`Kaldirev ${post.platform} - Santa Cruz Bolivia`} 
                                style={{ width: '56px', height: '56px', objectFit: 'cover', borderRadius: '6px', background: '#eee' }} 
                                loading="lazy"
                                onError={(e) => {
                                  e.currentTarget.onerror = null;
                                  e.currentTarget.src = resolveAssetUrl('isotipo-512.png');
                                }} 
                              />
                              <div style={{ flexGrow: 1, minWidth: 0 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '2px' }}>
                                  <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', fontWeight: 'bold', color: platformColor }}>
                                    {post.platform}
                                  </span>
                                  <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
                                    {post.date}
                                  </span>
                                </div>
                                <p style={{ fontSize: '0.78rem', margin: 0, color: 'var(--text-dark)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                  {post.caption}
                                </p>
                              </div>
                              <div style={{ display: 'flex', gap: '4px', flexShrink: 0 }}>
                                <button 
                                  type="button" 
                                  className="btn-share" 
                                  style={{ padding: '4px 8px', fontSize: '0.7rem' }} 
                                  onClick={() => {
                                    setEditingSocialPost(post);
                                    setSocialForm({
                                      platform: post.platform,
                                      image_url: post.image_url,
                                      post_url: post.post_url,
                                      caption: post.caption,
                                      date: post.date,
                                      likes: post.likes || 0,
                                      comments: post.comments || 0,
                                      use_native_embed: post.use_native_embed !== false
                                    });
                                  }}
                                >
                                  Editar
                                </button>
                                <button 
                                  type="button" 
                                  className="btn-back-to-cart" 
                                  style={{ padding: '4px 8px', fontSize: '0.7rem', color: 'red', borderColor: 'rgba(255,0,0,0.1)' }} 
                                  onClick={() => handleDeleteSocialPost(post.id)}
                                >
                                  Borrar
                                </button>
                              </div>
                            </div>
                          );
                        })
                      )}

                                </div>
                  </div>
                </div>
              </div>
            )}
            {/* ==================== TAB 7: GESTIÓN DE BANNERS DE PORTADA (IMÁGENES RESPONSIVE) ==================== */}
            {adminActiveTab === "banners" && (() => {
              const sortedBanners = [...(promoBanners || [])]
                .map((b, idx) => ({
                  ...b,
                  name: b.name || b.title || `Promoción ${idx + 1}`,
                  desktopImg: b.desktopImg || b.imgSrc || '',
                  mobileImg: b.mobileImg || b.imgSrc || '',
                  actionType: b.actionType || 'none',
                  actionTarget: b.actionTarget || '',
                  active: b.active !== false,
                  order: typeof b.order === 'number' ? b.order : idx
                }))
                .sort((a, b) => a.order - b.order);

              const handleMoveBanner = async (index, direction) => {
                const targetIndex = index + direction;
                if (targetIndex < 0 || targetIndex >= sortedBanners.length) return;
                const reordered = [...sortedBanners];
                const [moved] = reordered.splice(index, 1);
                reordered.splice(targetIndex, 0, moved);
                const normalized = reordered.map((b, i) => ({ ...b, order: i }));
                if (handleSavePromoBanners) await handleSavePromoBanners(normalized);
              };

              const handleBannerImageUpload = async (e, slot) => {
                const file = e.target.files?.[0];
                if (!file || !uploadFileToCloudinary) return;
                setUploadingBannerSlot(slot);
                const url = await uploadFileToCloudinary(file);
                setUploadingBannerSlot(null);
                e.target.value = '';
                if (url) {
                  setBannerFormData(prev => ({
                    ...prev,
                    [slot === 'desktop' ? 'desktopImg' : 'mobileImg']: url
                  }));
                }
              };

              return (
                <div className="admin-banners-manager animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
                  {/* Header Card */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', background: '#ffffff', padding: '1.5rem', borderRadius: '16px', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
                    <div>
                      <h3 style={{ margin: '0 0 6px 0', fontSize: '1.35rem', fontWeight: 850, color: 'var(--primary-green)' }}>
                        Banners de Portada (Imágenes Promocionales del Mes)
                      </h3>
                      <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)', maxWidth: '680px', lineHeight: 1.45 }}>
                        Sube tus diseños publicitarios listos sin textos encima. Coloca la <strong>versión horizontal para computadora</strong> y la <strong>versión vertical para celular</strong>, y ordénalos con las flechas ↑ ↓ para elegir qué promoción sale primero.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setBannerFormData({
                          id: Date.now(),
                          name: '',
                          desktopImg: '',
                          mobileImg: '',
                          actionType: 'none',
                          actionTarget: '',
                          active: true
                        });
                        setEditingBannerId('new');
                      }}
                      className="btn-dash-save"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '0.8rem 1.4rem', fontSize: '0.92rem' }}
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                      Subir Nuevo Banner
                    </button>
                  </div>

                  {/* Size Guide Strip */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
                    <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '12px', padding: '0.9rem 1.15rem', display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: '#0e3e2f', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><rect x="2" y="3" width="20" height="14" rx="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>
                      </div>
                      <div>
                        <strong style={{ display: 'block', fontSize: '0.86rem', color: '#064e3b' }}>Computadora (Horizontal)</strong>
                        <span style={{ fontSize: '0.78rem', color: '#047857' }}>Recomendado: 1920 × 680 px (o 16:6 panorámico)</span>
                      </div>
                    </div>
                    <div style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '12px', padding: '0.9rem 1.15rem', display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: '#1e40af', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><rect x="5" y="2" width="14" height="20" rx="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>
                      </div>
                      <div>
                        <strong style={{ display: 'block', fontSize: '0.86rem', color: '#1e3a8a' }}>Celular (Vertical / 3:4 o 4:5)</strong>
                        <span style={{ fontSize: '0.78rem', color: '#1d4ed8' }}>Recomendado: 900 × 1200 px o 1080 × 1350 px</span>
                      </div>
                    </div>
                  </div>

                  {/* CREATE / EDIT FORM */}
                  {editingBannerId && (
                    <div className="card-form animate-fade-in" style={{ background: '#ffffff', padding: '1.75rem', borderRadius: '18px', border: '2px solid var(--primary-green)', boxShadow: '0 10px 30px rgba(14,62,47,0.1)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
                        <h4 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 800, color: 'var(--primary-green)' }}>
                          {editingBannerId === 'new' ? 'Nuevo Banner Promocional' : 'Editar Banner Promocional'}
                        </h4>
                        <button
                          type="button"
                          onClick={() => setEditingBannerId(null)}
                          style={{ background: '#f1f5f9', border: 'none', width: '32px', height: '32px', borderRadius: '50%', fontSize: '1.1rem', cursor: 'pointer', color: '#475569' }}
                        >
                          ✕
                        </button>
                      </div>

                      <form onSubmit={async (e) => {
                        e.preventDefault();
                        if (!bannerFormData.desktopImg && !bannerFormData.mobileImg) {
                          alert('Por favor sube o pega al menos una imagen (PC o Celular).');
                          return;
                        }
                        let updated = [...sortedBanners];
                        const payload = {
                          id: editingBannerId === 'new' ? Date.now() : bannerFormData.id,
                          name: bannerFormData.name.trim() || 'Promoción Kaldirev',
                          desktopImg: bannerFormData.desktopImg.trim() || bannerFormData.mobileImg.trim(),
                          mobileImg: bannerFormData.mobileImg.trim() || bannerFormData.desktopImg.trim(),
                          actionType: bannerFormData.actionType || 'none',
                          actionTarget: bannerFormData.actionTarget || '',
                          active: bannerFormData.active !== false,
                          order: editingBannerId === 'new' ? updated.length : (typeof bannerFormData.order === 'number' ? bannerFormData.order : updated.length)
                        };
                        if (editingBannerId === 'new') {
                          updated.push(payload);
                        } else {
                          updated = updated.map(b => b.id === payload.id ? payload : b);
                        }
                        const normalized = updated.map((b, i) => ({ ...b, order: i }));
                        const savedOk = handleSavePromoBanners ? await handleSavePromoBanners(normalized) : false;
                        if (savedOk) {
                          setEditingBannerId(null);
                        }
                      }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                          {/* Campaign Name */}
                          <div className="form-group">
                            <label className="form-label" style={{ fontWeight: 800 }}>Nombre de la Campaña / Mes *</label>
                            <input
                              type="text"
                              className="form-input"
                              required
                              placeholder="Ej: Promo Diciembre — CordyCafé Energía"
                              value={bannerFormData.name}
                              onChange={(e) => setBannerFormData({ ...bannerFormData, name: e.target.value })}
                            />
                            <span style={{ fontSize: '0.75rem', color: '#64748b' }}>Solo sirve para organizarte en el Admin (no se escribe sobre la imagen).</span>
                          </div>

                          {/* Dual Upload Grid: Desktop & Mobile */}
                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.25rem' }}>
                            {/* Desktop Image Slot */}
                            <div style={{ background: '#f8fafc', border: '1.5px solid #e2e8f0', borderRadius: '14px', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <label style={{ fontWeight: 800, fontSize: '0.9rem', color: '#0f172a' }}>1. Imagen Computadora (Horizontal)</label>
                                <label style={{ background: 'var(--primary-green)', color: '#fff', padding: '6px 12px', borderRadius: '8px', fontSize: '0.78rem', fontWeight: 700, cursor: 'pointer' }}>
                                  {uploadingBannerSlot === 'desktop' ? 'Subiendo...' : 'Subir Archivo'}
                                  <input type="file" accept="image/*" style={{ display: 'none' }} onChange={(e) => handleBannerImageUpload(e, 'desktop')} disabled={uploadingBannerSlot !== null} />
                                </label>
                              </div>
                              <input
                                type="text"
                                className="form-input"
                                placeholder="Sube una imagen o pega URL de Cloudinary (https://res.cloudinary.com/...)"
                                value={bannerFormData.desktopImg}
                                onChange={(e) => setBannerFormData({ ...bannerFormData, desktopImg: e.target.value })}
                              />
                              <div style={{ width: '100%', aspectRatio: '16 / 6', background: '#e2e8f0', borderRadius: '10px', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px dashed #cbd5e1' }}>
                                {bannerFormData.desktopImg ? (
                                  <img src={resolveAssetUrl ? resolveAssetUrl(bannerFormData.desktopImg) : bannerFormData.desktopImg} alt="Vista previa PC" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                ) : (
                                  <span style={{ fontSize: '0.78rem', color: '#64748b' }}>Vista previa Horizontal (PC)</span>
                                )}
                              </div>
                            </div>

                            {/* Mobile Image Slot */}
                            <div style={{ background: '#f8fafc', border: '1.5px solid #e2e8f0', borderRadius: '14px', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <label style={{ fontWeight: 800, fontSize: '0.9rem', color: '#0f172a' }}>2. Imagen Celular (Vertical 3:4 / 4:5)</label>
                                <label style={{ background: '#1e40af', color: '#fff', padding: '6px 12px', borderRadius: '8px', fontSize: '0.78rem', fontWeight: 700, cursor: 'pointer' }}>
                                  {uploadingBannerSlot === 'mobile' ? 'Subiendo...' : 'Subir Archivo'}
                                  <input type="file" accept="image/*" style={{ display: 'none' }} onChange={(e) => handleBannerImageUpload(e, 'mobile')} disabled={uploadingBannerSlot !== null} />
                                </label>
                              </div>
                              <input
                                type="text"
                                className="form-input"
                                placeholder="Sube una imagen o pega URL de Cloudinary (si está vacío usa la de PC)"
                                value={bannerFormData.mobileImg}
                                onChange={(e) => setBannerFormData({ ...bannerFormData, mobileImg: e.target.value })}
                              />
                              <div style={{ width: '140px', margin: '0 auto', aspectRatio: '3 / 4', background: '#e2e8f0', borderRadius: '12px', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px dashed #cbd5e1' }}>
                                {bannerFormData.mobileImg ? (
                                  <img src={resolveAssetUrl ? resolveAssetUrl(bannerFormData.mobileImg) : bannerFormData.mobileImg} alt="Vista previa Celular" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                ) : (
                                  <span style={{ fontSize: '0.74rem', color: '#64748b', textAlign: 'center', padding: '8px' }}>Vista previa Celular</span>
                                )}
                              </div>
                            </div>
                          </div>

                          {/* Optional Click Action */}
                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem', background: '#f8fafc', padding: '1rem', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                            <div className="form-group" style={{ margin: 0 }}>
                              <label className="form-label" style={{ fontWeight: 700 }}>Al tocar la imagen (Opcional)</label>
                              <select
                                className="form-input"
                                value={bannerFormData.actionType}
                                onChange={(e) => setBannerFormData({ ...bannerFormData, actionType: e.target.value, actionTarget: '' })}
                              >
                                <option value="none">Solo mostrar imagen (Sin enlace)</option>
                                <option value="product">Abrir un Producto específico</option>
                                <option value="combo">Abrir un Combo / Kit específico</option>
                                <option value="category">Filtrar una Categoría</option>
                                <option value="scroll_kits">Ir a Kits Recomendados</option>
                                <option value="scroll_all">Ir al Catálogo</option>
                                <option value="url">Abrir enlace externo (URL)</option>
                              </select>
                            </div>

                            {bannerFormData.actionType === 'product' && (
                              <div className="form-group" style={{ margin: 0 }}>
                                <label className="form-label" style={{ fontWeight: 700 }}>Seleccionar Producto</label>
                                <select className="form-input" value={bannerFormData.actionTarget} onChange={(e) => setBannerFormData({ ...bannerFormData, actionTarget: e.target.value })}>
                                  <option value="">-- Elige un producto --</option>
                                  {(products || []).map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                                </select>
                              </div>
                            )}

                            {bannerFormData.actionType === 'combo' && (
                              <div className="form-group" style={{ margin: 0 }}>
                                <label className="form-label" style={{ fontWeight: 700 }}>Seleccionar Combo / Kit</label>
                                <select className="form-input" value={bannerFormData.actionTarget} onChange={(e) => setBannerFormData({ ...bannerFormData, actionTarget: e.target.value })}>
                                  <option value="">-- Elige un kit --</option>
                                  {(combos || []).map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                                </select>
                              </div>
                            )}

                            {bannerFormData.actionType === 'category' && (
                              <div className="form-group" style={{ margin: 0 }}>
                                <label className="form-label" style={{ fontWeight: 700 }}>Seleccionar Categoría</label>
                                <select className="form-input" value={bannerFormData.actionTarget} onChange={(e) => setBannerFormData({ ...bannerFormData, actionTarget: e.target.value })}>
                                  <option value="">-- Elige una categoría --</option>
                                  {(categoriesList || []).map(cat => <option key={cat.id} value={cat.name}>{cat.name}</option>)}
                                </select>
                              </div>
                            )}

                            {bannerFormData.actionType === 'url' && (
                              <div className="form-group" style={{ margin: 0 }}>
                                <label className="form-label" style={{ fontWeight: 700 }}>Enlace destino (URL)</label>
                                <input type="url" className="form-input" placeholder="https://..." value={bannerFormData.actionTarget} onChange={(e) => setBannerFormData({ ...bannerFormData, actionTarget: e.target.value })} />
                              </div>
                            )}
                          </div>

                          {/* Active Switch */}
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <input
                              type="checkbox"
                              id="banner-active-chk"
                              checked={bannerFormData.active !== false}
                              onChange={(e) => setBannerFormData({ ...bannerFormData, active: e.target.checked })}
                              style={{ width: '19px', height: '19px', cursor: 'pointer' }}
                            />
                            <label htmlFor="banner-active-chk" style={{ fontWeight: 700, cursor: 'pointer', fontSize: '0.9rem' }}>
                              Activo (Visible en la portada de la tienda)
                            </label>
                          </div>
                        </div>

                        <div style={{ display: 'flex', gap: '12px', marginTop: '1.5rem', justifyContent: 'flex-end' }}>
                          <button
                            type="button"
                            onClick={() => setEditingBannerId(null)}
                            className="btn-dash-exit"
                            style={{ padding: '0.7rem 1.4rem', background: '#e2e8f0', color: '#334155' }}
                          >
                            Cancelar
                          </button>
                          <button
                            type="submit"
                            className="btn-dash-save"
                            disabled={uploadingBannerSlot !== null}
                            style={{ padding: '0.7rem 1.8rem', fontWeight: 800 }}
                          >
                            Guardar Banner
                          </button>
                        </div>
                      </form>
                    </div>
                  )}

                  {/* ORDERED LIST OF BANNERS */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <h4 style={{ margin: 0, fontSize: '1.08rem', fontWeight: 800, color: 'var(--text-dark)' }}>
                        Orden de Reproducción ({sortedBanners.length} {sortedBanners.length === 1 ? 'banner' : 'banners'})
                      </h4>
                      <span style={{ fontSize: '0.8rem', color: '#64748b' }}>Usa ↑ y ↓ para cambiar el orden en que aparecen</span>
                    </div>

                    {sortedBanners.length === 0 ? (
                      <div style={{ background: '#ffffff', border: '1.5px dashed #cbd5e1', borderRadius: '16px', padding: '2.5rem', textAlign: 'center', color: '#64748b' }}>
                        No hay banners cargados todavía. Presiona <strong>"Subir Nuevo Banner"</strong> para agregar tu primera promoción del mes.
                      </div>
                    ) : (
                      sortedBanners.map((b, idx) => (
                        <div
                          key={b.id}
                          style={{
                            background: '#ffffff',
                            borderRadius: '16px',
                            border: b.active ? '1px solid #e2e8f0' : '1.5px dashed #cbd5e1',
                            padding: '1rem 1.25rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '1.25rem',
                            flexWrap: 'wrap',
                            opacity: b.active ? 1 : 0.65,
                            boxShadow: '0 2px 10px rgba(15,23,42,0.04)'
                          }}
                        >
                          {/* Order controls & Position Badge */}
                          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                              <button
                                type="button"
                                disabled={idx === 0}
                                onClick={() => handleMoveBanner(idx, -1)}
                                title="Subir orden"
                                style={{
                                  width: '30px', height: '28px', borderRadius: '8px', border: '1px solid #cbd5e1',
                                  background: idx === 0 ? '#f1f5f9' : '#ffffff', color: idx === 0 ? '#94a3b8' : '#0f172a',
                                  cursor: idx === 0 ? 'not-allowed' : 'pointer', fontWeight: 800
                                }}
                              >
                                ↑
                              </button>
                              <button
                                type="button"
                                disabled={idx === sortedBanners.length - 1}
                                onClick={() => handleMoveBanner(idx, 1)}
                                title="Bajar orden"
                                style={{
                                  width: '30px', height: '28px', borderRadius: '8px', border: '1px solid #cbd5e1',
                                  background: idx === sortedBanners.length - 1 ? '#f1f5f9' : '#ffffff', color: idx === sortedBanners.length - 1 ? '#94a3b8' : '#0f172a',
                                  cursor: idx === sortedBanners.length - 1 ? 'not-allowed' : 'pointer', fontWeight: 800
                                }}
                              >
                                ↓
                              </button>
                            </div>

                            <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'var(--primary-green)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '0.95rem', flexShrink: 0 }}>
                              #{idx + 1}
                            </div>

                            {/* Dual Previews: Desktop + Mobile */}
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3px' }}>
                                <div style={{ width: '130px', height: '54px', borderRadius: '8px', overflow: 'hidden', background: '#f1f5f9', border: '1px solid #e2e8f0' }}>
                                  {b.desktopImg && <img src={resolveAssetUrl ? resolveAssetUrl(b.desktopImg) : b.desktopImg} alt="PC" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
                                </div>
                                <span style={{ fontSize: '0.68rem', color: '#64748b', fontWeight: 700 }}>PC</span>
                              </div>
                              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3px' }}>
                                <div style={{ width: '44px', height: '54px', borderRadius: '8px', overflow: 'hidden', background: '#f1f5f9', border: '1px solid #e2e8f0' }}>
                                  {b.mobileImg && <img src={resolveAssetUrl ? resolveAssetUrl(b.mobileImg) : b.mobileImg} alt="Móvil" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
                                </div>
                                <span style={{ fontSize: '0.68rem', color: '#64748b', fontWeight: 700 }}>Celular</span>
                              </div>
                            </div>

                            {/* Name & Status */}
                            <div style={{ minWidth: '180px' }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '4px' }}>
                                <strong style={{ fontSize: '0.98rem', color: '#0f172a' }}>{b.name}</strong>
                                <span style={{ fontSize: '0.7rem', fontWeight: 800, padding: '2px 8px', borderRadius: '12px', background: b.active ? '#dcfce7' : '#f1f5f9', color: b.active ? '#166534' : '#64748b' }}>
                                  {b.active ? 'Activo' : 'Pausado'}
                                </span>
                                {(b.desktopImg?.includes('cloudinary.com') && b.mobileImg?.includes('cloudinary.com')) ? (
                                  <span style={{ fontSize: '0.68rem', fontWeight: 800, padding: '2px 7px', borderRadius: '12px', background: '#eff6ff', color: '#1d4ed8' }}>
                                    Cloudinary ✓
                                  </span>
                                ) : (
                                  <span style={{ fontSize: '0.68rem', fontWeight: 800, padding: '2px 7px', borderRadius: '12px', background: '#fef2f2', color: '#b91c1c' }}>
                                    Ruta local ⚠
                                  </span>
                                )}
                              </div>
                              <span style={{ fontSize: '0.78rem', color: '#64748b' }}>
                                Clic: {b.actionType === 'none' ? 'Solo imagen' : b.actionType === 'product' ? 'Abre producto' : b.actionType === 'combo' ? 'Abre kit' : b.actionType === 'category' ? `Categoría: ${b.actionTarget}` : b.actionType === 'scroll_kits' ? 'Kits Recomendados' : b.actionType === 'url' ? 'Enlace externo' : 'Catálogo'}
                              </span>
                            </div>
                          </div>

                          {/* Row Actions */}
                          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                            <button
                              type="button"
                              onClick={() => {
                                setBannerFormData({ ...b });
                                setEditingBannerId(b.id);
                              }}
                              style={{ padding: '7px 14px', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#ffffff', color: '#0f172a', fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer' }}
                            >
                              Editar
                            </button>
                            <button
                              type="button"
                              onClick={async () => {
                                const updated = sortedBanners.map((item, i) => item.id === b.id ? { ...item, active: !item.active, order: i } : { ...item, order: i });
                                if (handleSavePromoBanners) await handleSavePromoBanners(updated);
                              }}
                              style={{ padding: '7px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#f8fafc', color: '#334155', fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer' }}
                            >
                              {b.active ? 'Pausar' : 'Activar'}
                            </button>
                            <button
                              type="button"
                              onClick={async () => {
                                if (!confirm(`¿Eliminar el banner "${b.name}"?`)) return;
                                const updated = sortedBanners.filter(item => item.id !== b.id).map((item, i) => ({ ...item, order: i }));
                                if (handleSavePromoBanners) await handleSavePromoBanners(updated);
                              }}
                              style={{ padding: '7px 12px', borderRadius: '8px', border: 'none', background: '#fee2e2', color: '#b91c1c', fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer' }}
                            >
                              Eliminar
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              );
            })()}


          </div>
        </div>

        {/* Save Toast Notification */}
        {showAdminSaveToast && (
          <div className="toast-admin-save">
            ¡Configuración guardada exitosamente en Supabase!
          </div>
        )}
      </div>
    );
}

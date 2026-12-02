import React, { useState, useEffect, useMemo, useRef, lazy, Suspense } from 'react';
const AdminDashboard = lazy(() => import('./components/AdminDashboard'));
import { supabase } from './supabaseClient';
import { ProductCard } from './features/catalog/ProductCard';
import { PromoBannerSlider } from './features/catalog/PromoBannerSlider';
import { SamsungShowcase } from './features/catalog/SamsungShowcase';
import { BundleSave } from './features/catalog/BundleSave';
import { StickyBuyBar } from './features/catalog/StickyBuyBar';
import { OneStepCheckout } from './features/checkout/OneStepCheckout';
import { CartDrawer } from './features/cart/CartDrawer';
import { TiendaAmigaCart } from './features/cart/TiendaAmigaCart';
import { Icon } from './components/ui/icons';
import './App.css';

const getEffectivePriceAndPoints = (item) => {
  const regularPrice = parseFloat(item.price_bs) || parseFloat(item.price) || 0;
  return { price: regularPrice, points: 0 };
};

// Fallback Combos Data in Bolivianos
// Fallback Combos Data in Bolivianos
const DEFAULT_CATEGORIES = [
  { id: 1, name: "Energía", slug: "energia" },
  { id: 2, name: "Bienestar", slug: "bienestar" },
  { id: 3, name: "Saludable", slug: "saludable" },
  { id: 4, name: "Café", slug: "cafe" },
  { id: 5, name: "Belleza", slug: "belleza" }
];

const DEFAULT_PRODUCTS = [
  {
    id: 1,
    name: "Cordycafe Tiens",
    price_bs: 188.5,
    original_price_bs: 220,
    category_id: 4,
    description: "Café instantáneo gourmet elaborado con granos seleccionados y adicionado con polvo de micelio de hongo Cordyceps Sinensis.",
    bullets: [
      "Energía natural de larga duración sin nerviosismo",
      "Fortalece la función pulmonar y renal",
      "Apoya al sistema inmune y rendimiento físico"
    ],
    dosage: "Disolver 1 sobre en una taza de agua caliente por la mañana.",
    package_detail: "Caja conteniendo 12 sobres de 15g cada uno.",
    badge: "Popular",
    tagline: "Tu café con energía natural y salud",
    pinned: true,
    atp_benefit: "Aumenta los niveles de ATP (trifosfato de adenosina), la principal fuente de energía celular, mejorando la resistencia física y mental mientras reduce la fatiga y el estrés.",
    preparation_mode: "Tomar un sobre al día, preferiblemente por la mañana. Mezclar el contenido en una taza con 150 ml de agua caliente y revolver hasta disolver.",
    allergen_info: "Este producto contiene derivados de crustáceos y leche desnatada. No apto para personas con alergias a mariscos o intolerancia a los lácteos.",
    precautions: "No se recomienda su consumo en personas con alergia o intolerancia a los lácteos. Evitar en niños, mujeres embarazadas o personas sensibles a la cafeína. Se recomienda consumir suficiente agua durante el día.",
    cost_price_bs: 123.25,
    is_active: true
  },
  {
    id: 2,
    name: "Calcio Nutritivo Tiens",
    price_bs: 260,
    original_price_bs: 300,
    category_id: 2,
    description: "Suplemento dietario de calcio en polvo de alta absorción biológica, enriquecido con vitaminas, minerales y aminoácidos.",
    bullets: [
      "Tasa de absorción superior al 95% patentada",
      "Fortalece la estructura ósea y dientes",
      "Previene calambres y dolores articulares"
    ],
    dosage: "Disolver 1 sobre en media taza de agua tibia antes de acostarse.",
    package_detail: "Caja con sobres individuales sellados herméticamente de 10g cada uno.",
    badge: "Más Vendido",
    tagline: "Huesos fuertes y vitalidad diaria",
    pinned: true
  },
  {
    id: 3,
    name: "Té Tianshi",
    price_bs: 260,
    original_price_bs: 300,
    category_id: 1,
    description: "Té herbal tradicional formulado con hojas de té verde y extractos naturales para la desintoxicación celular.",
    bullets: [
      "Potente antioxidante y desintoxicador natural",
      "Ayuda a regular el colesterol y triglicéridos",
      "Promueve una digestión saludable"
    ],
    dosage: "Hervir 1 sobre en un litro de agua y tomar como agua de tiempo.",
    package_detail: "Caja conteniendo sobres filtrantes con doble empaque sellado.",
    badge: "Detox",
    tagline: "Limpia, desintoxica y renueva tu cuerpo",
    pinned: false
  },
  {
    id: 4,
    name: "Calcio para Niños",
    price_bs: 260,
    original_price_bs: 300,
    category_id: 2,
    description: "Fórmula de calcio en polvo enriquecida para apoyar el sano desarrollo óseo e intelectual de los niños.",
    bullets: [
      "Apoya el desarrollo físico y el crecimiento óseo",
      "Enriquecido con taurina, lecitina y vitaminas esenciales",
      "Apoya al desarrollo intelectual y memoria infantil"
    ],
    dosage: "Disolver 1 sobre en media taza de agua tibia antes de dormir.",
    package_detail: "Caja conteniendo 10 sobres de 10g cada uno.",
    badge: "Infantil",
    tagline: "Crecimiento fuerte y desarrollo inteligente",
    pinned: false
  },
  {
    id: 5,
    name: "Spakare Aceite Corporal",
    price_bs: 249.6,
    original_price_bs: 290,
    category_id: 5,
    description: "Aceite corporal nutritivo con extractos de hierbas y aceites esenciales para la suavidad de la piel.",
    bullets: [
      "Hidratación profunda sin efecto grasoso",
      "Ideal para masajes y alivio de tensión muscular",
      "Combate la resequedad de la piel"
    ],
    dosage: "Aplicar sobre la piel limpia y masajear suavemente hasta absorber.",
    package_detail: "Botella dispensadora premium sellada de fábrica.",
    badge: "Cuidado Piel",
    tagline: "Suavidad e hidratación profunda",
    pinned: true
  },
  {
    id: 6,
    name: "Gel Rejuvenecedor Tiens",
    price_bs: 313.3,
    original_price_bs: 360,
    category_id: 5,
    description: "Gel facial tensor enriquecido con extractos de plantas naturales para una piel más firme y radiante.",
    bullets: [
      "Efecto tensor inmediato que disminuye líneas",
      "Estimula la producción de colágeno",
      "Fórmula refrescante e hidratante"
    ],
    dosage: "Aplicar unas gotas sobre el rostro limpio por la mañana y noche.",
    package_detail: "Frasco premium con dosificador sellado.",
    badge: "Antiedad",
    tagline: "Juventud y firmeza en tu rostro",
    pinned: true
  },
  {
    id: 7,
    name: "Toallas Sanitarias Airiz Tiens (Oxígeno Activo e Ion Negativo)",
    slug: "toallas-airiz-tiens",
    price_bs: 95,
    original_price_bs: 120,
    category_id: 5,
    description: "Toallas higiénicas femeninas de tecnología patentada con oxígeno activo e iones negativos para máxima absorción, frescura natural, neutralización de olores y protección íntima.",
    bullets: [
      "Tecnología patentada de Oxígeno Activo e Ion Negativo",
      "Alta capacidad de absorción y diseño anatómico ultra cómodo",
      "Previene irritaciones y equilibra el pH íntimo de forma natural",
      "Empaque individual sellado herméticamente al 100%"
    ],
    dosage: "Uso continuo durante el ciclo menstrual para máxima frescura, protección y alivio.",
    package_detail: "Empaque de aluminio aluminizado hermético y reutilizable con sello de seguridad.",
    badge: "Cuidado Íntimo",
    tagline: "Frescura natural y protección con oxígeno activo",
    pinned: true,
    is_active: true
  }
];

const DEFAULT_PRODUCT_IMAGES = [
  { id: 1, product_id: 1, url: 'https://res.cloudinary.com/dv6d41ect/image/upload/v1758840055/A75_vzmmrq.png', position: 0, is_video: false },
  { id: 2, product_id: 1, url: 'https://res.cloudinary.com/dv6d41ect/video/upload/v1774966537/video-1005263159337962_zpdaac.mp4', position: 1, is_video: true },
  { id: 3, product_id: 2, url: 'https://res.cloudinary.com/dv6d41ect/image/upload/v1758840051/A01_zf5hc8.png', position: 0, is_video: false },
  { id: 4, product_id: 2, url: 'https://res.cloudinary.com/dv6d41ect/video/upload/v1775017763/create-a-hyper-realistic-video-of-a-nutritional-ca_uienjb.mp4', position: 1, is_video: true },
  { id: 5, product_id: 3, url: 'https://res.cloudinary.com/dv6d41ect/image/upload/v1758840052/A05_eazlgz.png', position: 0, is_video: false },
  { id: 6, product_id: 3, url: 'https://res.cloudinary.com/dv6d41ect/video/upload/v1775064602/quiero-que-las-imagenes-dentro-del-producto-se-mue_b3bqjw.mp4', position: 1, is_video: true },
  { id: 7, product_id: 4, url: 'https://res.cloudinary.com/dv6d41ect/image/upload/v1758840051/A03_huuq0n.png', position: 0, is_video: false },
  { id: 8, product_id: 4, url: 'https://res.cloudinary.com/dv6d41ect/video/upload/v1775017763/video-1055317540999190_ian3cg.mp4', position: 1, is_video: true },
  { id: 9, product_id: 5, url: 'https://res.cloudinary.com/hsfhcaic/image/upload/v1786879015/tienda/wkae1lfidlrowioayg9t.webp', position: 0, is_video: false },
  { id: 10, product_id: 6, url: 'https://res.cloudinary.com/hsfhcaic/image/upload/v1786879015/tienda/wkae1lfidlrowioayg9t.webp', position: 0, is_video: false },
  { id: 11, product_id: 7, url: 'https://res.cloudinary.com/dv6d41ect/image/upload/v1758840055/A75_vzmmrq.png', position: 0, is_video: false }
];

const DEFAULT_COMBOS = [
  {
    id: 1,
    name: "Kit Energía Diaria (Salud Ósea, Articular e Inmunológica)",
    slug: "kit-energia-diaria",
    price_bs: 751.4,
    original_price_bs: 865.0,
    cost_price_bs: 580.0,
    description: "Trilogía sinérgica para la regeneración del cartílago, remineralización ósea profunda y fortalecimiento inmune celular integral.",
    badge: "Combo Especial",
    tagline: "Huesos fuertes, articulaciones flexibles y defensas al máximo",
    category: "Bienestar",
    bullets: [
      "Regenera cartílagos y tejido conectivo con Glucosamina",
      "Alta absorción ósea con Calcio Nutritivo patentado",
      "Equilibrio hormonal e inmunológico con Zinc orgánico",
      "Tratamiento completo mensual"
    ],
    dosage: "Tomar según indicación diaria de cada suplemento.",
    package_detail: "Pack completo de frascos y cajas originales selladas.",
    pinned: true,
    image_url: "https://res.cloudinary.com/hsfhcaic/image/upload/v1788530786/tienda/d2bjkmccrxqkcsgjtuxw.webp"
  },
  {
    id: 2,
    name: "Kit Bienestar & Huesos (Trilogía Familiar de Calcio Tiens)",
    slug: "kit-bienestar-huesos",
    price_bs: 861.9,
    original_price_bs: 990.1,
    cost_price_bs: 680.0,
    description: "Solución integral de calcio para cada etapa familiar: adultos, niños en crecimiento y personas que requieren control glucémico.",
    badge: "Combo Especial",
    tagline: "Nutrición ósea y metabólica integral para toda la familia",
    category: "Saludable",
    bullets: [
      "Calcio Adultos de alta absorción (95%)",
      "Calcio Infantil con taurina y lecitina para el desarrollo cerebral",
      "Calcio Dietético especial con polvo de calabaza",
      "Cuidado integral para toda la familia"
    ],
    dosage: "1 sobre al día según edad antes de dormir o por la mañana.",
    package_detail: "Trilogía de cajas originales selladas de fábrica.",
    pinned: true,
    image_url: "https://res.cloudinary.com/hsfhcaic/image/upload/v1788530808/tienda/fgedawvef79tqocct505.webp"
  },
  {
    id: 3,
    name: "Kit Antojo Saludable (Digestión, Control de Grasas y Flora Intestinal)",
    slug: "kit-antojo-saludable",
    price_bs: 1406.6,
    original_price_bs: 1620.0,
    cost_price_bs: 1100.0,
    description: "Tratamiento intensivo de depuración gástrica, absorción selectiva de lípidos y restauración prebiótica de la microbiota intestinal.",
    badge: "Combo Especial",
    tagline: "Digestión ligera, bloqueo de grasas y regeneración de la flora intestinal",
    category: "Energía",
    bullets: [
      "Chitosa para atrapar y eliminar grasas ingeridas",
      "Jarabe FOS para alimentar y regenerar la flora intestinal",
      "Té Tianshi desintoxicante y antioxidante",
      "Efecto vientre plano y digestión óptima"
    ],
    dosage: "Té en ayunas, Jarabe FOS a media tarde y Chitosa antes de comidas principales.",
    package_detail: "Pack completo de suplementos en presentación original.",
    pinned: true,
    image_url: "https://res.cloudinary.com/hsfhcaic/image/upload/v1788530825/tienda/va3bytsmpwqwg998wm7f.webp"
  },
  {
    id: 4,
    name: "Reto Detox 7 Días",
    slug: "reto-detox-7-dias",
    price_bs: 55,
    original_price_bs: 75,
    cost_price_bs: 35,
    description: "Desinflama el abdomen, elimina toxinas acumuladas y combate el tránsito lento desde el primer día sin causar dolor ni cólicos.",
    badge: "Más Vendido",
    tagline: "Limpieza digestiva y colon • 7 Sobres de Té",
    category: "Bienestar",
    bullets: [
      "Alivia la pesadez y acidez después de comidas pesadas.",
      "Regula la digestión de forma 100% natural.",
      "Rinde para 7 litros de infusión herbal.",
      "Incluye 7 sobres individuales sellados herméticamente."
    ],
    dosage: "1 sobre diario infusionado en 1 litro de agua tibia, tomado a lo largo de la mañana o en ayunas.",
    package_detail: "Empaque Kraft ecológico termosellado con 7 sobres individuales de Té Tiens.",
    pinned: false,
    image_url: "https://res.cloudinary.com/hsfhcaic/image/upload/v1788530854/tienda/nstyaguvlrg3scmfopzo.png"
  },
  {
    id: 5,
    name: "Pack Energía y Vitalidad (4 Días)",
    slug: "pack-energia-4-dias",
    price_bs: 75,
    original_price_bs: 100,
    cost_price_bs: 48.32,
    description: "Energía natural sostenida para jornadas largas de trabajo o estudio, sin taquicardia ni irritación estomacal.",
    badge: "Energía Total",
    tagline: "CordyCafé sin gastritis • 4 Sobres",
    category: "Energía",
    bullets: [
      "Contiene extracto de Cordyceps para aumentar rendimiento físico y mental.",
      "Cero acidez (ideal para personas con gastritis).",
      "Reemplaza el café común con un tónico revitalizante.",
      "Incluye 4 sobres individuales de CordyCafé gourmet."
    ],
    dosage: "1 sobre disuelto en una taza de agua caliente a media mañana o al inicio de la jornada laboral.",
    package_detail: "Empaque Kraft ecológico termosellado con 4 sobres individuales de CordyCafé Tiens.",
    pinned: false,
    image_url: "https://res.cloudinary.com/hsfhcaic/image/upload/v1788530871/tienda/y5x46pzsksyfcfx3r5wq.png"
  },
  {
    id: 6,
    name: "Pack Movilidad Total — Huesos & Digestión (4 Días)",
    slug: "pack-movilidad-total",
    price_bs: 120,
    original_price_bs: 160,
    cost_price_bs: 80.0,
    description: "Tratamiento dual para regenerar hueso y articulación con Calcio de alta absorción (95%) mientras el Té aporta hidratación activa y previene el estreñimiento.",
    badge: "Alta Absorción",
    tagline: "Huesos fuertes y digestión activa • 3 Calcios + 4 Tés",
    category: "Bienestar",
    bullets: [
      "3 sobres de Calcio Nutritivo patentado (95% absorción) + 4 sobres de Té Tianshi.",
      "El Calcio regenera hueso/articulación y previene dolores articulares.",
      "El Té aporta hidratación activa y previene el estreñimiento.",
      "Total 7 sobres individuales termosellados."
    ],
    dosage: "Té en infusión durante el día + Calcio disuelto en agua tibia antes de dormir.",
    package_detail: "Empaque Kraft ecológico termosellado con 3 sobres de Calcio y 4 sobres de Té Tiens.",
    pinned: false,
    image_url: "https://res.cloudinary.com/hsfhcaic/image/upload/v1788530887/tienda/nuhfxacpvoffegcmuyfl.png"
  },
  {
    id: 7,
    name: "Combo Dual Pro (10 Tomas)",
    slug: "combo-dual-pro",
    price_bs: 135,
    original_price_bs: 175,
    cost_price_bs: 85.4,
    description: "El tratamiento combinado para limpiar el organismo por la mañana y mantener el rendimiento al máximo durante todo el día.",
    badge: "Mayor Ahorro",
    tagline: "Digestión limpia + Energía total • 10 Sobres",
    category: "Saludable",
    bullets: [
      "5 sobres de Té Digestivo + 5 sobres de CordyCafé.",
      "Ahorras comprándolos juntos en lugar de individuales.",
      "Doble beneficio: Digestión ligera por la mañana y energía prolongada por la tarde.",
      "Total 10 sobres fraccionados termosellados."
    ],
    dosage: "Té herbal durante la mañana + CordyCafé después del almuerzo.",
    package_detail: "Empaque Kraft ecológico con 5 sobres de Té Tianshi y 5 sobres de CordyCafé.",
    pinned: false,
    image_url: "https://res.cloudinary.com/hsfhcaic/image/upload/v1788530871/tienda/y5x46pzsksyfcfx3r5wq.png"
  }
];

const DEFAULT_COMBO_PRODUCTS = [
  { combo_id: 1, product_id: 2, quantity: 1 },
  { combo_id: 2, product_id: 2, quantity: 1 },
  { combo_id: 2, product_id: 4, quantity: 1 },
  { combo_id: 3, product_id: 3, quantity: 1 },
  { combo_id: 4, product_id: 3, quantity: 7 },
  { combo_id: 5, product_id: 1, quantity: 4 },
  { combo_id: 6, product_id: 2, quantity: 3 },
  { combo_id: 6, product_id: 3, quantity: 4 },
  { combo_id: 7, product_id: 3, quantity: 5 },
  { combo_id: 7, product_id: 1, quantity: 5 },
  { combo_id: 1, product_id: 1, quantity: 1 }
];

const DEFAULT_TESTIMONIALS = [
  {
    id: 1,
    text: "El Reto Detox me desinflamó la pesadez estomacal en solo 3 días. El té tiene un sabor herbal muy suave y el paquete llegó termosellado a mi trabajo en Equipetrol.",
    author: "Mariana R. • Santa Cruz (Compra Verificada)",
    stars: 5
  },
  {
    id: 2,
    text: "Pedí el Pack Energía de CordyCafé. Cero acidez para mi gastritis y me da buen rendimiento sin taquicardia. Pagué por QR directo al repartidor.",
    author: "Lic. Carlos Mendoza • La Paz (Compra Verificada)",
    stars: 5
  },
  {
    id: 3,
    text: "Excelente servicio de delivery. El Kit de Calcio Nutritivo le quitó los dolores de articulaciones a mi mamá. 100% sellado y original.",
    author: "Patricia V. • Cochabamba (Compra Verificada)",
    stars: 5
  },
  {
    id: 4,
    text: "Me gusta mucho que vengan en sobres individuales termosellados en papel kraft ecológico. Muy higiénico y fácil de llevar para preparar en la oficina.",
    author: "Dra. Sofía Áñez • Santa Cruz (Compra Verificada)",
    stars: 5
  }
];


// Helper to guarantee valid, permanent image URLs for social media posts (prevents 403 Forbidden from expired Meta CDN tokens)
const resolveSocialImageUrl = (url, fallbackIdx = 1) => {
  if (!url || typeof url !== 'string') {
    return DEFAULT_SOCIAL_POSTS[fallbackIdx % DEFAULT_SOCIAL_POSTS.length]?.image_url || 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600&auto=format&fit=crop&q=80';
  }
  const clean = url.trim();
  if (clean.includes('fbcdn.net') || clean.includes('cdninstagram.com') || clean.includes('instagram.f') || clean.includes('fbcdn')) {
    return DEFAULT_SOCIAL_POSTS[fallbackIdx % DEFAULT_SOCIAL_POSTS.length]?.image_url || 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600&auto=format&fit=crop&q=80';
  }
  return clean;
};

// Banners are managed 100% in Supabase (public.banners) with Cloudinary URLs — zero local hardcoded defaults
const DEFAULT_PROMO_BANNERS = [];

const DEFAULT_SOCIAL_POSTS = [
  {
    id: 1,
    platform: 'instagram',
    image_url: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600&auto=format&fit=crop&q=80',
    caption: '🌱 ¡Empieza tu mañana con bienestar! Nuestro té Tianshi y Cordycafe son la combinación perfecta para llenarte de energía natural sin químicos. 💚 #Kaldirev #SaludNatural #TiensBolivia',
    post_url: 'https://www.instagram.com/kaldirev?igsh=czF1enQ0d2VxcGh5',
    date: '2026-08-14',
    likes: 142,
    comments: 18
  },
  {
    id: 2,
    platform: 'tiktok',
    image_url: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=600&auto=format&fit=crop&q=80',
    caption: '📦 Unboxing de tu pedido Kaldirev. Nos aseguramos de que todos tus suplementos lleguen con el termosellado de seguridad original. ¡Envíos en el día! ⚡️ #UnboxingBolivia #EcoFriendly #SantaCruz',
    post_url: 'https://www.tiktok.com/@kaldirev?_r=1&_t=ZS-98qrZwvHN6z',
    date: '2026-08-12',
    likes: 389,
    comments: 42
  },
  {
    id: 3,
    platform: 'facebook',
    image_url: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&auto=format&fit=crop&q=80',
    caption: '👨‍👩‍👧‍👦 La salud familiar es una prioridad. El Calcio Nutritivo Tiens ofrece un 95% de absorción para fortalecer los huesos de los que más quieres. Escríbenos para una asesoría de salud gratuita por WhatsApp. 📲',
    post_url: 'https://www.facebook.com/share/1DNC7YMQ81/',
    date: '2026-08-10',
    likes: 95,
    comments: 12
  },
  {
    id: 4,
    platform: 'youtube',
    image_url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600&auto=format&fit=crop&q=80',
    caption: '🎥 Te explicamos a fondo cómo el hongo Cordyceps Sinensis estimula tus niveles de ATP celular y mejora la resistencia pulmonar de forma natural. ¡Video completo en nuestro canal! 🔴',
    post_url: 'https://www.youtube.com/@kaldirev',
    date: '2026-08-08',
    likes: 215,
    comments: 31
  },
  {
    id: 5,
    platform: 'instagram',
    image_url: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=600&auto=format&fit=crop&q=80',
    caption: '💆‍♀️ Cuidado y nutrición de adentro hacia afuera. Nuestros packs de belleza y colágeno ayudan a mantener una piel tersa y cabello radiante. ¿Ya los probaste? ✨ #BellezaNatural #SkinCareBolivia #Tiens',
    post_url: 'https://www.instagram.com/kaldirev?igsh=czF1enQ0d2VxcGh5',
    date: '2026-08-05',
    likes: 188,
    comments: 24
  },
  {
    id: 6,
    platform: 'tiktok',
    image_url: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&auto=format&fit=crop&q=80',
    caption: '🧘‍♀️ Un minuto de calma en tu día. Prepárate una taza caliente de Té Reductor y regula tu digestión de manera natural. Sentirse ligero es sentirse bien. 🍃 #DetoxNatural #SaludDigestiva #VidaSana',
    post_url: 'https://www.tiktok.com/@kaldirev?_r=1&_t=ZS-98qrZwvHN6z',
    date: '2026-08-02',
    likes: 512,
    comments: 57
  }
];

const getEmbedUrl = (postUrl, platform) => {
  if (!postUrl) return '';
  try {
    const url = postUrl.trim();
    if (platform === 'youtube') {
      let videoId = '';
      if (url.includes('youtu.be/')) {
        videoId = url.split('youtu.be/')[1].split(/[?#]/)[0];
      } else if (url.includes('youtube.com/shorts/')) {
        videoId = url.split('youtube.com/shorts/')[1].split(/[?#]/)[0];
      } else if (url.includes('v=')) {
        videoId = url.split('v=')[1].split('&')[0];
      } else if (url.includes('embed/')) {
        videoId = url.split('embed/')[1].split(/[?#]/)[0];
      }
      return videoId ? `https://www.youtube.com/embed/${videoId}` : '';
    }
    if (platform === 'tiktok') {
      const matches = url.match(/\/video\/(\d+)/);
      if (matches && matches[1]) {
        return `https://www.tiktok.com/embed/v2/${matches[1]}`;
      }
      return '';
    }
    if (platform === 'instagram') {
      let shortcode = '';
      if (url.includes('/p/')) {
        shortcode = url.split('/p/')[1].split('/')[0];
      } else if (url.includes('/reel/')) {
        shortcode = url.split('/reel/')[1].split('/')[0];
      }
      return shortcode ? `https://www.instagram.com/p/${shortcode}/embed/` : '';
    }
    if (platform === 'facebook') {
      return `https://www.facebook.com/plugins/post.php?href=${encodeURIComponent(url)}&show_text=true&width=500`;
    }
  } catch (e) {
    console.error('Error parsing embed URL:', e);
  }
  return '';
};

function App() {
  // Database states
  const [products, setProducts] = useState([]);
  const [combos, setCombos] = useState([]);
  const [categoriesList, setCategoriesList] = useState([]);
  const [productImages, setProductImages] = useState([]);
  const [productStocks, setProductStocks] = useState([]);
  const [comboProducts, setComboProducts] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [faqs, setFaqs] = useState([]);
  const [socialPosts, setSocialPosts] = useState(DEFAULT_SOCIAL_POSTS);
  const [socialConfig, setSocialConfig] = useState({
    instagram_token: "",
    auto_sync: false,
    last_sync: "",
    token_updated_at: ""
  });
  
  // Promo Banners state (loaded from Supabase public.banners; cache ignores legacy local paths)
  const [promoBanners, setPromoBanners] = useState(() => {
    try {
      const saved = localStorage.getItem('kaldirev_promo_banners');
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(b => {
        const d = b?.desktopImg || b?.imgSrc || '';
        const m = b?.mobileImg || '';
        return d.startsWith('http') || m.startsWith('http');
      });
    } catch (e) {
      return [];
    }
  });
  
  // App configurations
  const [config, setConfig] = useState({
    whatsappNumber: "59163488086",
    exchangeRate: 6.96
  });

  // Loading and error states
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  // Auth states
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);

  // Shopping Cart state
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('kaldirev_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });
  
  const [view, setView] = useState("catalog"); // "catalog", "details", or "admin"
  const [selectedCombo, setSelectedCombo] = useState(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [activeSocialFilter, setActiveSocialFilter] = useState("Todos");
  const [showAllSocial, setShowAllSocial] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [pwaPrompt, setPwaPrompt] = useState(null);
  const [showPwaBanner, setShowPwaBanner] = useState(false);
  
  // UI Interactive states
  const [activeFaqIndex, setActiveFaqIndex] = useState(null);
  const [shareSuccess, setShareSuccess] = useState(false);
  const [showAdminSaveToast, setShowAdminSaveToast] = useState(false);
  const [adminActiveTab, setAdminActiveTab] = useState("dashboard"); // "dashboard", "config", "orders", "stocks", "extras"
  const [uploadingImage, setUploadingImage] = useState(false);
  const [isSubmittingOrder, setIsSubmittingOrder] = useState(false);
  const [countdownTime, setCountdownTime] = useState({ hours: 4, minutes: 32, seconds: 15 });
  const [flashDeal, setFlashDeal] = useState({
    title: "¡Llévate el Kit Energía Diaria con 25% OFF!",
    subtitle: "Potencia tus mañanas con Cordycafe y Té Tianshi.",
    discount_tag: "Oferta Relámpago del Día",
    hours: 4,
    minutes: 32,
    seconds: 15,
    combo_id: 1,
    is_active: true
  });
  const [socialProofOrder, setSocialProofOrder] = useState(null);
  

  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);
  const [infoActiveTab, setInfoActiveTab] = useState("mision"); // "mision" or "legal"
  
  // Orders history (fetched for Admin only)
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [orderFilterStatus, setOrderFilterStatus] = useState("Todos");

  // User Personal Orders History
  const [userOrders, setUserOrders] = useState([]);
  const [userOrdersLoading, setUserOrdersLoading] = useState(false);
  const [userOrdersFilter, setUserOrdersFilter] = useState("todos"); // "todos", "pendientes", "en_camino", "completados"
  const [selectedOrderForDetail, setSelectedOrderForDetail] = useState(null);
  const [ordersSearchQuery, setOrdersSearchQuery] = useState("");
  const [copiedCodeOrder, setCopiedCodeOrder] = useState(null);
  const [expandedOrders, setExpandedOrders] = useState({}); // { [orderId]: boolean }
  const [notificationStatus, setNotificationStatus] = useState(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      return Notification.permission;
    }
    return 'default';
  });
  const [profileSubView, setProfileSubView] = useState('main'); // 'main' | 'personal' | 'address' | 'payment' | 'security' | 'login'
  const [userAddresses, setUserAddresses] = useState(() => {
    try {
      const saved = localStorage.getItem('kaldirev_user_addresses');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          const filtered = parsed.filter(a => a && a.recipient !== 'Ana García' && a.recipient !== 'Ana García (Casa)');
          if (filtered.length > 0) return filtered;
        }
      }
    } catch (e) {
      console.warn("Addresses load error:", e);
    }
    return [];
  });
  const [editingAddressId, setEditingAddressId] = useState(null); // null | 'new' | string id
  const [addressForm, setAddressForm] = useState({
    recipient: '',
    street: '',
    suite: '',
    city: 'Santa Cruz de la Sierra',
    postalCode: '07300',
    country: 'Bolivia'
  });
  const [personalData, setPersonalData] = useState(() => {
    let fullName = (typeof window !== 'undefined' && localStorage.getItem('kaldirev_saved_name')) || '';
    if (fullName === 'Ana García') fullName = '';
    const parts = fullName.trim().split(' ').filter(Boolean);
    let firstName = (typeof window !== 'undefined' && localStorage.getItem('kaldirev_profile_fname')) || parts[0] || '';
    if (firstName === 'Ana') firstName = '';
    let lastName = (typeof window !== 'undefined' && localStorage.getItem('kaldirev_profile_lname')) || parts.slice(1).join(' ') || '';
    if (lastName === 'García') lastName = '';
    let email = (typeof window !== 'undefined' && localStorage.getItem('kaldirev_profile_email')) || '';
    if (email === 'contacto@ana.com') email = '';
    let phone = (typeof window !== 'undefined' && localStorage.getItem('kaldirev_saved_phone')) || '';
    if (phone === '78945612') phone = '';
    let birthDate = (typeof window !== 'undefined' && localStorage.getItem('kaldirev_profile_bdate')) || '';
    if (birthDate === '1995-08-15') birthDate = '';

    return {
      firstName,
      lastName,
      email,
      phone,
      birthDate,
      membershipYear: '',
      renewalYear: ''
    };
  });
  const [securityForm, setSecurityForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [isMyOrdersOpen, setIsMyOrdersOpen] = useState(false);
  const [pointTransactions, setPointTransactions] = useState([]);
  const preloadedUrls = useRef(new Set());

  // Email/Password Auth Modal states
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState("login"); // "login" | "signup"
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authName, setAuthName] = useState("");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  // Public order search states
  const [publicSearchId, setPublicSearchId] = useState('');
  const [publicOrderResult, setPublicOrderResult] = useState(null);
  const [publicSearchLoading, setPublicSearchLoading] = useState(false);
  const [publicSearchError, setPublicSearchError] = useState('');

  // Admin Passcode Lock state
  const [isAdminUnlocked, setIsAdminUnlocked] = useState(false);
  const [adminPasscode, setAdminPasscode] = useState("");
  const [passcodeError, setPasscodeError] = useState("");

  // Admin forms state
  const [editingCombo, setEditingCombo] = useState(null); // for editing/creating combos
  const [formStep, setFormStep] = useState(1);
  const [configSubTab, setConfigSubTab] = useState("products"); // "products" | "combos" | "settings"
  const [editingProduct, setEditingProduct] = useState(null);
  const [editingCategory, setEditingCategory] = useState(null);
  const [isGuestEntered, setIsGuestEntered] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isStandalone, setIsStandalone] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  });
  const [productFormStep, setProductFormStep] = useState(1);
  const [newImageUrl, setNewImageUrl] = useState("");
  const [newVideoUrl, setNewVideoUrl] = useState("");
  const [newComboImageUrl, setNewComboImageUrl] = useState("");
  const [newComboVideoUrl, setNewComboVideoUrl] = useState("");


  const [branches, setBranches] = useState([]);
  // Relational catalog states (comboStocks replaced by productStocks)
  const [selectedBranch, setSelectedBranch] = useState(null);
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);
  const [qrModalOrder, setQrModalOrder] = useState(null);
  const [qrTimer, setQrTimer] = useState(300);
  const [adminFormData, setAdminFormData] = useState({
    whatsappNumber: "",
    exchangeRate: 6.96
  });

  // Extras forms state (Testimonials and FAQs management)
  const [editingTestimonial, setEditingTestimonial] = useState(null);
  const [editingFaq, setEditingFaq] = useState(null);

  // Social media forms state
  const [editingSocialPost, setEditingSocialPost] = useState(null);
  const [socialForm, setSocialForm] = useState({
    platform: 'instagram',
    image_url: '',
    post_url: '',
    caption: '',
    date: new Date().toISOString().split('T')[0],
    likes: 0,
    comments: 0,
    use_native_embed: true
  });

  // Checkout Form states
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    city: 'Santa Cruz',
    paymentMethod: 'Contraentrega',
    deliveryMethod: 'Local (Yango)',
    gpsCoordinates: '',
    distributorCode: ''
  });

  // Initialize Auth session & listen to changes
  useEffect(() => {
    // Sanitizar residuos de Ana García en navegadores de prueba
    try {
      if (localStorage.getItem('kaldirev_saved_name') === 'Ana García') localStorage.removeItem('kaldirev_saved_name');
      if (localStorage.getItem('kaldirev_profile_fname') === 'Ana') localStorage.removeItem('kaldirev_profile_fname');
      if (localStorage.getItem('kaldirev_profile_lname') === 'García') localStorage.removeItem('kaldirev_profile_lname');
      if (localStorage.getItem('kaldirev_profile_email') === 'contacto@ana.com') localStorage.removeItem('kaldirev_profile_email');
      if (localStorage.getItem('kaldirev_saved_phone') === '78945612') localStorage.removeItem('kaldirev_saved_phone');
      const savedAddrs = localStorage.getItem('kaldirev_user_addresses');
      if (savedAddrs && savedAddrs.includes('Ana García')) localStorage.removeItem('kaldirev_user_addresses');
    } catch (e) {}

    const mockUser = localStorage.getItem('kaldirev_mock_user');
    if (mockUser) {
      try {
        const parsed = JSON.parse(mockUser);
        setUser(parsed);
        fetchUserProfile(parsed.id, parsed);
        fetchUserOrders(parsed.id);
        return;
      } catch (e) {
        console.error("Error parsing mock user on boot:", e);
      }
    }

    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        fetchUserProfile(session.user.id, session.user);
        fetchUserOrders(session.user.id);
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      // Check again if mock user is present, if so do not override state
      if (localStorage.getItem('kaldirev_mock_user')) return;
      setUser(session?.user ?? null);
      if (session?.user) {
        fetchUserProfile(session.user.id, session.user);
        fetchUserOrders(session.user.id);
      } else {
        setProfile(null);
        setUserOrders([]); // Clear orders on sign out
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  // Fetch public profile from Supabase with client-side fallback
  const fetchUserProfile = async (userId, currentUser = null) => {
    try {
      let { data: profilesList, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId);
      
      let data = profilesList && profilesList.length > 0 ? profilesList[0] : null;
      
      if (!data) {
        const savedProfile = localStorage.getItem(`kaldirev_local_profile_${userId}`);
        if (savedProfile) {
          try {
            data = JSON.parse(savedProfile);
          } catch (e) {
            console.error("Error parsing saved profile:", e);
          }
        }
      }
      
      if (!data && currentUser) {
        const meta = currentUser.user_metadata || {};
        const newProfile = {
          id: userId,
          full_name: meta.full_name || meta.name || currentUser.email?.split('@')[0] || 'Cliente',
          email: currentUser.email,
          avatar_url: meta.avatar_url || meta.picture || '',
          phone: '',
          address: '',
          city: 'Santa Cruz'
        };
        const { data: insertedData, error: insertError } = await supabase
          .from('profiles')
          .insert([newProfile])
          .select()
          .single();
        
        if (!insertError && insertedData) {
          data = insertedData;
        } else {
          console.warn("Could not write profile to Supabase (possibly RLS restriction). Utilizing local profile fallback.", insertError);
          data = newProfile;
          localStorage.setItem(`kaldirev_local_profile_${userId}`, JSON.stringify(newProfile));
        }
      }

      if (data) {
        setProfile(data);
        setFormData(prev => ({
          ...prev,
          name: prev.name || data.full_name || '',
          phone: prev.phone || data.phone || '',
          address: prev.address || data.address || '',
          city: prev.city || data.city || 'Santa Cruz',
          distributorCode: prev.distributorCode || data.distributor_code || ''
        }));
      }
    } catch (err) {
      console.error("Error fetching user profile:", err);
    }
  };

  // Save changes to user profile
  const saveUserProfile = async (updatedFields) => {
    if (!user) return;
    try {
      const { error } = await supabase
        .from('profiles')
        .update({
          ...updatedFields,
          updated_at: new Date().toISOString()
        })
        .eq('id', user.id);
      
      const savedProfile = localStorage.getItem(`kaldirev_local_profile_${user.id}`);
      let currentLocal = {};
      if (savedProfile) {
        try { currentLocal = JSON.parse(savedProfile); } catch (e) {}
      }
      const newLocal = { ...currentLocal, ...updatedFields, id: user.id };
      localStorage.setItem(`kaldirev_local_profile_${user.id}`, JSON.stringify(newLocal));
      
      setProfile(newLocal);
      setFormData(prev => ({
        ...prev,
        name: newLocal.full_name || prev.name || '',
        phone: newLocal.phone || prev.phone || '',
        address: newLocal.address || prev.address || '',
        city: newLocal.city || prev.city || 'Santa Cruz',
        distributorCode: newLocal.distributor_code || prev.distributorCode || ''
      }));

      if (!error) {
        fetchUserProfile(user.id, user);
        fetchUserOrders(user.id);
      } else {
        console.warn("Could not save profile changes to remote DB (likely RLS policy active). Local copy updated.", error);
      }
    } catch (err) {
      console.error("Error saving user profile:", err);
    }
  };

  // Helper to check if URL is a video (MP4, WebM, etc.)
  const isVideoUrl = (url) => {
    if (!url) return false;
    return url.toLowerCase().endsWith('.mp4') || 
           url.toLowerCase().endsWith('.webm') || 
           url.toLowerCase().endsWith('.ogv') ||
           url.toLowerCase().endsWith('.mov') ||
           url.includes('/video/upload/');
  };

  // Helper to get a real JPG poster thumbnail for Cloudinary video URLs
  const getVideoPosterUrl = (url) => {
    if (!url) return '';
    if (url.includes('res.cloudinary.com') && url.includes('/video/upload/')) {
      const noQuery = url.split('?')[0];
      const withJpg = noQuery.replace(/\.(mp4|webm|mov|ogv)$/i, '.jpg');
      const afterUpload = withJpg.split('/video/upload/')[1] || '';
      if (!/^(so_|w_|f_|q_)/.test(afterUpload)) {
        return withJpg.replace('/video/upload/', '/video/upload/so_0,w_400,f_auto,q_auto/');
      }
      return withJpg;
    }
    return '';
  };

  // Helper to get stock of a product in a branch
  const getProductStock = (productId, branchId) => {
    const stockObj = productStocks.find(s => s.product_id === productId && s.branch_id === branchId);
    return stockObj ? stockObj.stock : 0;
  };

  // Helper to get stock of a combo in a branch (dynamically calculated)
  const getComboStock = (comboId, branchId) => {
    const linked = comboProducts.filter(cp => cp.combo_id === comboId);
    if (linked.length === 0) return 0;
    let minStock = Infinity;
    for (const cp of linked) {
      const pStock = getProductStock(cp.product_id, branchId);
      const possibleCombos = Math.floor(pStock / cp.quantity);
      if (possibleCombos < minStock) {
        minStock = possibleCombos;
      }
    }
    return minStock === Infinity ? 0 : minStock;
  };

  // Helper to get stock of a combo in the selected sucursal/branch
  const getComboStockForSelectedBranch = (comboId) => {
    if (!selectedBranch) return 0;
    return getComboStock(comboId, selectedBranch.id);
  };

  // Helper to get total stock of a combo across all Bolivian sucursales
  const getComboTotalStock = (comboId) => {
    return branches.reduce((acc, branch) => acc + getComboStock(comboId, branch.id), 0);
  };

  // Helper to get total stock of a product across all branches
  const getProductTotalStock = (productId) => {
    return productStocks
      .filter(s => s.product_id === productId)
      .reduce((acc, curr) => acc + curr.stock, 0);
  };

  // Curated marketing background colors for PNGs (Added by Antigravity)
  const MARKETING_COLORS = [
    { name: "Sin fondo (Blanco/Transparente)", value: "" },
    { name: "Amarillo Amazon", value: "#fff9db" },
    { name: "Lila Eléctrico", value: "#f3e8ff" },
    { name: "Celeste Vitalidad", value: "#e0f2fe" },
    { name: "Verde Tiens (Suave)", value: "#e2ebd5" },
    { name: "Naranja Oferta (Suave)", value: "#ffeedd" }
  ];

  // Helper to get the main image of a product
  const getProductImage = (productId) => {
    const img = productImages.find(i => String(i.product_id) === String(productId) && !i.is_video);
    return img ? img.url : '';
  };

  // Helper to resolve local and remote asset URLs (supports HD width/quality for hero banners)
  const resolveAssetUrl = (url, options = {}) => {
    if (!url) return '';
    const { width = 600, quality = 'auto' } = options;

    // Optimize Cloudinary image URLs dynamically without breaking videos or downscaling HD banners
    if (url.includes('res.cloudinary.com') && url.includes('/image/upload/')) {
      const afterUpload = url.split('/image/upload/')[1] || '';
      // Avoid duplicating transformations if URL already has transforms
      if (!/^(w_|f_|q_|c_|dpr_)/.test(afterUpload)) {
        return url.replace('/image/upload/', `/image/upload/w_${width},c_limit,f_auto,q_${quality}/`);
      }
      return url;
    }

    if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:')) {
      return url;
    }
    const cleanUrl = url.replace(/^\//, '');
    const base = import.meta.env.BASE_URL || '/';
    return `${base.endsWith('/') ? base : base + '/'}${cleanUrl}`;
  };

  // Helper to get the main image of a combo dynamically (prefers non-video photo)
  const getComboImage = (comboId) => {
    const comboObj = combos.find(c => String(c.id) === String(comboId));
    if (comboObj && comboObj.image_url !== undefined && comboObj.image_url !== null) {
      const urls = comboObj.image_url.split(',').map(u => u.trim()).filter(Boolean);
      const firstPhoto = urls.find(u => !isVideoUrl(u));
      if (firstPhoto) return firstPhoto;
      if (urls.length > 0) return urls[0];
      return "";
    }

    const linked = comboProducts.filter(cp => String(cp.combo_id) === String(comboId));
    if (linked.length > 0) {
      const prod = products.find(p => String(p.id) === String(linked[0].product_id));
      if (prod) {
        const img = productImages.find(i => String(i.product_id) === String(prod.id) && !i.is_video);
        if (img) return img.url;
        return prod.image_url || "";
      }
    }
    return "";
  };

  // Helper to get image for an order item (product or combo)
  const getOrderItemThumbnail = (item) => {
    if (!item) return resolveAssetUrl('isotipo-512.png');
    if (item.image) return resolveAssetUrl(item.image);
    if (item.image_url) return resolveAssetUrl(item.image_url);
    if (item.id) {
      const pImg = getProductImage(item.id);
      if (pImg) return resolveAssetUrl(pImg);
      const cImg = getComboImage(item.id);
      if (cImg) return resolveAssetUrl(cImg);
    }
    if (item.name) {
      const matchedProd = products.find(p => p.name && p.name.toLowerCase() === item.name.toLowerCase());
      if (matchedProd) {
        const pImg = getProductImage(matchedProd.id) || matchedProd.image_url;
        if (pImg) return resolveAssetUrl(pImg);
      }
      const matchedCombo = combos.find(c => c.name && c.name.toLowerCase() === item.name.toLowerCase());
      if (matchedCombo) {
        const cImg = getComboImage(matchedCombo.id) || matchedCombo.image_url;
        if (cImg) return resolveAssetUrl(cImg);
      }
    }
    return resolveAssetUrl('isotipo-512.png');
  };

  // Helper to generate SEO-optimized alt text with brand and location keywords
  const getProductAlt = (name, category = '') => {
    const cleanName = (name || '').trim();
    if (!cleanName) return 'Kaldirev | Tienda Oficial Tiens en Bolivia - Salud y Cuidado Personal';
    const lowerName = cleanName.toLowerCase();
    
    if (lowerName.includes('airiz') || lowerName.includes('toalla')) {
      return `${cleanName} - Toallas Sanitarias Tiens Oxígeno Activo | Kaldirev Santa Cruz Bolivia`;
    }
    if (lowerName.includes('cordycafe') || lowerName.includes('café') || lowerName.includes('cafe')) {
      return `${cleanName} - Café Saludable Tiens con Cordyceps | Kaldirev Santa Cruz Bolivia`;
    }
    if (lowerName.includes('calcio')) {
      return `${cleanName} - Calcio Nutritivo Tiens Alta Absorción | Kaldirev Santa Cruz Bolivia`;
    }
    if (lowerName.includes('detox') || lowerName.includes('té') || lowerName.includes('te')) {
      return `${cleanName} - Reto Detox Té Tiens Depurativo Digestivo | Kaldirev Santa Cruz Bolivia`;
    }
    if (category) {
      return `${cleanName} (${category}) - Tiens Oficial | Kaldirev Santa Cruz Bolivia`;
    }
    return `${cleanName} - Suplemento y Cuidado Personal Tiens Oficial | Kaldirev Santa Cruz Bolivia`;
  };

  // SEO Deep-Linking URL reader (supports sitemap.xml routes like ?category=... or ?product=...)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const searchParams = new URLSearchParams(window.location.search);
      const catParam = searchParams.get('category');
      if (catParam && categoriesList.length > 0) {
        const found = categoriesList.find(c => (c.slug && c.slug.toLowerCase() === catParam.toLowerCase()) || (c.name && c.name.toLowerCase() === catParam.toLowerCase()));
        if (found) setActiveCategory(found.name);
      }
      const prodParam = searchParams.get('product');
      if (prodParam && (combos.length > 0 || products.length > 0)) {
        const matchedCombo = combos.find(c => (c.slug && c.slug.toLowerCase() === prodParam.toLowerCase()) || (c.name && c.name.toLowerCase().includes(prodParam.toLowerCase())));
        if (matchedCombo) {
          setSelectedCombo(matchedCombo);
          setView("details");
        } else {
          const matchedProd = products.find(p => (p.slug && p.slug.toLowerCase() === prodParam.toLowerCase()) || (p.name && p.name.toLowerCase().includes(prodParam.toLowerCase())));
          if (matchedProd) {
            setSelectedCombo(matchedProd);
            setView("details");
          }
        }
      }
    } catch (e) {
      console.debug("Deep-link parse info:", e);
    }
  }, [categoriesList, combos, products]);

  // Dynamic Image Preloading Algorithm to speed up image rendering (Added by Antigravity)
  useEffect(() => {
    if (products.length > 0) {
      products.forEach(p => {
        const imgUrl = getProductImage(p.id) || p.image_url;
        if (imgUrl && !isVideoUrl(imgUrl)) {
          const resolvedUrl = resolveAssetUrl(imgUrl);
          if (!preloadedUrls.current.has(resolvedUrl)) {
            preloadedUrls.current.add(resolvedUrl);
            const img = new Image();
            img.src = resolvedUrl;
          }
        }
      });
    }
    if (combos.length > 0) {
      combos.forEach(c => {
        const imgUrl = getComboImage(c.id) || c.image_url;
        if (imgUrl && !isVideoUrl(imgUrl)) {
          const resolvedUrl = resolveAssetUrl(imgUrl);
          if (!preloadedUrls.current.has(resolvedUrl)) {
            preloadedUrls.current.add(resolvedUrl);
            const img = new Image();
            img.src = resolvedUrl;
          }
        }
      });
    }
  }, [products, combos, productImages]);

  // Database auto-seed disabled in production so Admin edits in Supabase are permanent and never overwritten
  const syncDatabaseItemsOnce = async () => {
    return;
  };

  // Helper to check if any item in cart is low stock or out of stock in selected branch
  const getOutOfStockItemsForCity = (cityName) => {
    if (!cityName) return [];
    const matchingBranch = branches.find(b => b.name.toLowerCase().includes(cityName.toLowerCase()));
    if (!matchingBranch) return [];
    return cart.filter(item => {
      const itemType = item.cartItemType || 'combo';
      if (itemType === 'product') {
        const stock = getProductStock(item.id, matchingBranch.id);
        return stock < item.quantity;
      } else {
        const stock = getComboStock(item.id, matchingBranch.id);
        return stock < item.quantity;
      }
    });
  };


  // Google Sign-In helper
  const handleGoogleLogin = async () => {
    try {
      const redirectUrl = window.location.href.split('#')[0].split('?')[0];
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: redirectUrl
        }
      });
      if (error) throw error;
    } catch (err) {
      alert("Error al iniciar sesión con Google: " + err.message);
    }
  };

  // Email Sign-In helper
  const handleEmailLogin = async (e) => {
    e.preventDefault();
    if (!authEmail || !authPassword) {
      setAuthError("Por favor, ingresa tu correo y contraseña.");
      return;
    }
    setAuthLoading(true);
    setAuthError("");
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: authEmail,
        password: authPassword
      });
      if (error) throw error;
      setIsAuthModalOpen(false);
      setAuthPassword("");
      setAuthEmail("");
    } catch (err) {
      setAuthError(err.message === "Invalid login credentials" ? "Credenciales incorrectas. Verifica tu correo y contraseña." : err.message);
    } finally {
      setAuthLoading(false);
    }
  };

  // Email Sign-Up helper
  const handleEmailSignup = async (e) => {
    e.preventDefault();
    if (!authEmail || !authPassword || !authName) {
      setAuthError("Por favor, rellena todos los campos obligatorios.");
      return;
    }
    setAuthLoading(true);
    setAuthError("");
    try {
      const { error } = await supabase.auth.signUp({
        email: authEmail,
        password: authPassword,
        options: {
          data: {
            full_name: authName
          }
        }
      });
      if (error) throw error;
      window.Swal.fire({
        title: '¡Registro completado!',
        text: 'Tu cuenta ha sido creada. Si la confirmación de correo está activa, verifica tu correo; de lo contrario, tu sesión se iniciará automáticamente.',
        icon: 'success',
        confirmButtonColor: 'var(--primary-green)'
      });
      setIsAuthModalOpen(false);
      setAuthPassword("");
      setAuthEmail("");
      setAuthName("");
    } catch (err) {
      setAuthError(err.message);
    } finally {
      setAuthLoading(false);
    }
  };

  // Sign-Out helper
  const handleLogout = async () => {
    try {
      localStorage.removeItem('kaldirev_mock_user');
      await supabase.auth.signOut();
      setUser(null);
      setProfile(null);
      setIsGuestEntered(false);
      setUserOrders([]);
      setPointTransactions([]);
    } catch (err) {
      console.error("Error signing out:", err);
      // Fallback clean
      setUser(null);
      setProfile(null);
      setIsGuestEntered(false);
      setUserOrders([]);
      setPointTransactions([]);
    }
  };

  // Fetch all database store items in PARALLEL (high-speed Promise.all bootstrap)
  const fetchStoreData = async () => {
    setLoading(true);
    try {
      const [
        settingsRes,
        bannersRes,
        branchesRes,
        categoriesRes,
        imagesRes,
        productsRes,
        combosRes,
        comboProductsRes,
        productStockRes,
        testRes,
        faqsRes
      ] = await Promise.all([
        supabase.from('settings').select('*'),
        supabase.from('banners').select('*').order('display_order', { ascending: true }),
        supabase.from('branches').select('*').order('id', { ascending: true }),
        supabase.from('categories').select('*').order('id', { ascending: true }),
        supabase.from('product_images').select('*').order('position', { ascending: true }),
        supabase.from('products').select('*').order('id', { ascending: true }),
        supabase.from('combos').select('*').order('id', { ascending: true }),
        supabase.from('combo_products').select('*'),
        supabase.from('product_stock').select('*'),
        supabase.from('testimonials').select('*').order('id', { ascending: true }),
        supabase.from('faqs').select('*').order('display_order', { ascending: true })
      ]);

      const settingsData = settingsRes.data;
      const bannersData = bannersRes.error ? null : bannersRes.data;
      const branchesData = branchesRes.data;
      const categoriesData = categoriesRes.data;
      const imagesData = imagesRes.data;
      const productsData = productsRes.data;
      const combosData = combosRes.data;
      const comboProductsData = comboProductsRes.data;
      const productStockData = productStockRes.data;
      const testData = testRes.data;
      const faqsData = faqsRes.data;

      // 1. Parse settings
      let currentRate = 6.96;
      let currentPhone = "59163488086";
      let currentFlashDeal = {
        title: "¡Llévate el Kit Energía Diaria con 25% OFF!",
        subtitle: "Potencia tus mañanas con Cordycafe y Té Tianshi.",
        discount_tag: "Oferta Relámpago del Día",
        hours: 4,
        minutes: 32,
        seconds: 15,
        combo_id: 1,
        is_active: true
      };
      
      let currentSocialPosts = DEFAULT_SOCIAL_POSTS;
      let currentSocialConfig = {
        instagram_token: "",
        auto_sync: false,
        last_sync: "",
        token_updated_at: ""
      };
      
      let currentPromoBanners = [];
      let legacySettingsBanners = [];
      
      if (settingsData) {
        settingsData.forEach(item => {
          if (item.key === 'exchange_rate') currentRate = parseFloat(item.value) || 6.96;
          if (item.key === 'whatsapp_number') currentPhone = String(item.value || "59163488086").replace(/^"|"$/g, '');
          if (item.key === 'flash_deal') {
            try {
              const val = typeof item.value === 'string' ? JSON.parse(item.value) : item.value;
              if (val) currentFlashDeal = { ...currentFlashDeal, ...val };
            } catch (e) {
              console.error("Error parsing flash_deal setting:", e);
            }
          }
          if (item.key === 'social_posts') {
            try {
              const val = typeof item.value === 'string' ? JSON.parse(item.value) : item.value;
              if (val && Array.isArray(val)) currentSocialPosts = val;
            } catch (e) {
              console.error("Error parsing social_posts setting:", e);
            }
          }
          if (item.key === 'social_config') {
            try {
              const val = typeof item.value === 'string' ? JSON.parse(item.value) : item.value;
              if (val) currentSocialConfig = { ...currentSocialConfig, ...val };
            } catch (e) {
              console.error("Error parsing social_config setting:", e);
            }
          }
          if (item.key === 'promo_banners') {
            try {
              const val = typeof item.value === 'string' ? JSON.parse(item.value) : item.value;
              if (val && Array.isArray(val) && val.length > 0) legacySettingsBanners = val;
            } catch (e) {
              console.error("Error parsing promo_banners setting:", e);
            }
          }
        });
      }

      // Dedicated public.banners table is the single source of truth whenever reachable
      if (!bannersRes.error && Array.isArray(bannersRes.data)) {
        currentPromoBanners = bannersRes.data.map((b, idx) => ({
          id: b.id,
          name: b.name || `Promoción ${idx + 1}`,
          desktopImg: b.desktop_img || '',
          mobileImg: b.mobile_img || b.desktop_img || '',
          actionType: b.action_type || 'none',
          actionTarget: b.action_target || '',
          active: b.is_active !== false,
          order: typeof b.display_order === 'number' ? b.display_order : idx
        }));
      } else if (legacySettingsBanners.length > 0) {
        currentPromoBanners = legacySettingsBanners;
      }
      
      setConfig({
        exchangeRate: currentRate,
        whatsappNumber: currentPhone
      });

      setAdminFormData({
        exchangeRate: currentRate,
        whatsappNumber: currentPhone
      });

      setFlashDeal(currentFlashDeal);
      setCountdownTime({
        hours: parseInt(currentFlashDeal.hours) || 0,
        minutes: parseInt(currentFlashDeal.minutes) || 0,
        seconds: parseInt(currentFlashDeal.seconds) || 0
      });
      setSocialPosts(currentSocialPosts);
      setSocialConfig(currentSocialConfig);
      setPromoBanners(currentPromoBanners);
      try {
        localStorage.setItem('kaldirev_promo_banners', JSON.stringify(currentPromoBanners));
      } catch (e) {}

      // Trigger automatic background sync check only if token is valid
      if (currentSocialConfig.auto_sync && currentSocialConfig.instagram_token && !currentSocialConfig.token_invalid) {
        const lastSync = currentSocialConfig.last_sync ? new Date(currentSocialConfig.last_sync) : new Date(0);
        const hoursDiff = (new Date() - lastSync) / (1000 * 60 * 60);
        if (hoursDiff >= 4) {
          setTimeout(() => {
            syncInstagramPosts(currentSocialConfig.instagram_token, currentSocialConfig, currentSocialPosts, false)
              .catch(err => console.warn("Sincronización en segundo plano de Instagram omitida:", err?.message));
          }, 1500);
        }
      }

      // 2. Process branches
      const branchesList = branchesData && branchesData.length > 0 ? branchesData : [
        { id: 1, name: "Santa Cruz", address: "Av. San Martín, Equipetrol, Santa Cruz", shipping_cost_bs: 12 },
        { id: 2, name: "La Paz", address: "Av. 16 de Julio, El Prado, La Paz", shipping_cost_bs: 15 },
        { id: 3, name: "Cochabamba", address: "Calle España, Zona Central, Cochabamba", shipping_cost_bs: 15 }
      ];
      setBranches(branchesList);
      
      const defaultBranch = branchesList.find(b => b.name.toLowerCase().includes('santa cruz')) || branchesList[0];
      setSelectedBranch(prev => prev || defaultBranch);

      // 3. Process categories
      const finalCategories = categoriesData && categoriesData.length > 0 ? categoriesData : DEFAULT_CATEGORIES;
      setCategoriesList(finalCategories);

      // 4. Process product images
      const finalImages = imagesData && imagesData.length > 0 ? imagesData : DEFAULT_PRODUCT_IMAGES;
      setProductImages(finalImages);

      // 5. Process products
      const finalProducts = (productsData || []).map(p => {
        const mainImg = finalImages.find(img => String(img.product_id) === String(p.id) && !img.is_video);
        let imageUrl = mainImg ? mainImg.url : '';
        if (imageUrl && !imageUrl.startsWith('http') && !imageUrl.startsWith('data:') && !imageUrl.startsWith('products/') && !imageUrl.startsWith('/src/')) {
          imageUrl = `products/${imageUrl.replace(/^\//, '')}`;
        } else if (imageUrl && imageUrl.startsWith('/products/')) {
          imageUrl = imageUrl.substring(1);
        }
        return {
          ...p,
          image_url: imageUrl,
          price_bs: parseFloat(p.price_bs) || 0,
          original_price_bs: parseFloat(p.original_price_bs) || 0,
          price_distributor_bs: parseFloat(p.price_distributor_bs) || 0,
          points: parseInt(p.points) || 0
        };
      });
      const finalProductsList = finalProducts.length > 0 ? finalProducts : DEFAULT_PRODUCTS;
      setProducts(finalProductsList);

      // 6. Process combos
      const finalCombos = (combosData || []).map(c => {
        return {
          ...c,
          price_bs: parseFloat(c.price_bs) || 0,
          original_price_bs: parseFloat(c.original_price_bs) || 0,
          price_distributor_bs: parseFloat(c.price_distributor_bs) || 0,
          points: parseInt(c.points) || 0
        };
      });
      const finalCombosList = finalCombos.length > 0 ? finalCombos : DEFAULT_COMBOS;
      setCombos(finalCombosList);

      // 7. Process combo products link
      setComboProducts(comboProductsData && comboProductsData.length > 0 ? comboProductsData : DEFAULT_COMBO_PRODUCTS);

      // 8. Process product stock per branch
      if (productStockData && productStockData.length > 0) {
        setProductStocks(productStockData);
      } else {
        const fallbackProductStocks = [];
        finalProductsList.forEach(p => {
          branchesList.forEach(b => {
            let stock = 20;
            if (b.name.includes("Santa Cruz")) {
              stock = p.id === 1 ? 50 : (p.id === 2 ? 30 : (p.id === 3 ? 100 : 40));
            } else if (b.name.includes("La Paz")) {
              stock = p.id === 1 ? 30 : (p.id === 2 ? 15 : (p.id === 3 ? 60 : 25));
            } else if (b.name.includes("Cochabamba")) {
              stock = p.id === 1 ? 20 : (p.id === 2 ? 10 : (p.id === 3 ? 40 : 20));
            }
            fallbackProductStocks.push({ product_id: p.id, branch_id: b.id, stock });
          });
        });
        setProductStocks(fallbackProductStocks);
      }

      // 9. Process testimonials & FAQs
      setTestimonials(testData && testData.length > 0 ? testData : DEFAULT_TESTIMONIALS);
      setFaqs(faqsData || []);

    } catch (err) {
      console.error("Error loading Kaldirev database:", err);
      setErrorMsg("No se pudieron cargar los datos de la base de datos. Mostrando datos locales de respaldo.");
      setCategoriesList(DEFAULT_CATEGORIES);
      setProductImages(DEFAULT_PRODUCT_IMAGES);
      setProducts(DEFAULT_PRODUCTS);
      setCombos(DEFAULT_COMBOS);
      setComboProducts(DEFAULT_COMBO_PRODUCTS);
      setTestimonials(DEFAULT_TESTIMONIALS);
      
      const fallbackBranches = [
        { id: 1, name: "Santa Cruz", address: "Av. San Martín, Equipetrol, Santa Cruz", shipping_cost_bs: 12 },
        { id: 2, name: "La Paz", address: "Av. 16 de Julio, El Prado, La Paz", shipping_cost_bs: 15 },
        { id: 3, name: "Cochabamba", address: "Calle España, Zona Central, Cochabamba", shipping_cost_bs: 15 }
      ];
      setBranches(fallbackBranches);
      setSelectedBranch(fallbackBranches[0]);
      
      const fallbackProductStocks = [];
      DEFAULT_PRODUCTS.forEach(p => {
        fallbackBranches.forEach(b => {
          let stock = 20;
          if (b.name.includes("Santa Cruz")) {
            stock = p.id === 1 ? 50 : (p.id === 2 ? 30 : (p.id === 3 ? 100 : 40));
          } else if (b.name.includes("La Paz")) {
            stock = p.id === 1 ? 30 : (p.id === 2 ? 15 : (p.id === 3 ? 60 : 25));
          } else if (b.name.includes("Cochabamba")) {
            stock = p.id === 1 ? 20 : (p.id === 2 ? 10 : (p.id === 3 ? 40 : 20));
          }
          fallbackProductStocks.push({ product_id: p.id, branch_id: b.id, stock });
        });
      });
      setProductStocks(fallbackProductStocks);
    } finally {
      setLoading(false);
    }
  };

  // Fetch orders from Supabase (Admin view)
  const fetchOrders = async () => {
    setOrdersLoading(true);
    try {
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) throw error;
      setOrders(data || []);
    } catch (err) {
      console.error("Error loading orders:", err);
    } finally {
      setOrdersLoading(false);
    }
  };



  // Fetch personal orders from Supabase (User view or Guest recent orders)
  const fetchUserOrders = async (userId) => {
    setUserOrdersLoading(true);
    try {
      if (userId) {
        const { data, error } = await supabase
          .from('orders')
          .select('*')
          .eq('user_id', userId)
          .order('created_at', { ascending: false });
        if (error) throw error;
        setUserOrders(data || []);

        // Load points transactions as well
        const { data: txs, error: txsErr } = await supabase
          .from('point_transactions')
          .select('*')
          .eq('user_id', userId)
          .order('created_at', { ascending: false });
        if (!txsErr) {
          setPointTransactions(txs || []);
        }
      } else {
        // Guest user: check if there are recent order IDs stored locally
        let recentIds = [];
        try {
          recentIds = JSON.parse(localStorage.getItem('kaldirev_recent_orders') || '[]');
        } catch (e) {
          recentIds = [];
        }

        if (recentIds.length > 0) {
          const { data, error } = await supabase
            .from('orders')
            .select('*')
            .in('id', recentIds)
            .order('created_at', { ascending: false });
          if (!error && data) {
            setUserOrders(data);
          } else {
            setUserOrders([]);
          }
        } else {
          setUserOrders([]);
        }
      }
    } catch (err) {
      console.error("Error loading user orders:", err);
    } finally {
      setUserOrdersLoading(false);
    }
  };


  useEffect(() => {
    const initStore = async () => {
      await syncDatabaseItemsOnce();
      await fetchStoreData();
    };
    initStore();
  }, []);

  // Handle QR code timer countdown
  useEffect(() => {
    let interval = null;
    if (isQrModalOpen && qrTimer > 0) {
      interval = setInterval(() => {
        setQrTimer(prev => prev - 1);
      }, 1000);
    } else if (qrTimer === 0) {
      setIsQrModalOpen(false);
      window.Swal.fire({
        title: 'Código QR Expirado',
        text: 'El tiempo límite de 5 minutos ha expirado. Por favor realice su pedido de nuevo.',
        icon: 'error',
        confirmButtonColor: 'var(--primary-green)'
      });
    }
    return () => clearInterval(interval);
  }, [isQrModalOpen, qrTimer]);

  // Listen to hash changes in URL
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#admin') {
        setView("admin");
        if (isAdminUnlocked) {
          fetchOrders();
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (hash === '#catalog') {
        setView("catalog");
        setSelectedCombo(null);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (!hash) {
        setView("catalog");
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [isAdminUnlocked]);

  // Load Google Fonts asynchronously after mount to eliminate render-blocking delay (Added by Antigravity)
  useEffect(() => {
    const preconnect1 = document.createElement('link');
    preconnect1.rel = 'preconnect';
    preconnect1.href = 'https://fonts.googleapis.com';
    document.head.appendChild(preconnect1);

    const preconnect2 = document.createElement('link');
    preconnect2.rel = 'preconnect';
    preconnect2.href = 'https://fonts.gstatic.com';
    preconnect2.crossOrigin = 'anonymous';
    document.head.appendChild(preconnect2);

    const fontLink = document.createElement('link');
    fontLink.rel = 'stylesheet';
    fontLink.href = 'https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600&display=swap';
    document.head.appendChild(fontLink);
  }, []);

  // PWA Install Prompt Listener (Smart App Top Banner)
  useEffect(() => {
    // If running in standalone (already installed), don't show
    if ((window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator?.standalone === true) {
      return;
    }

    const dismissed = localStorage.getItem('kaldirev_pwa_dismissed');
    const dismissedTime = dismissed ? parseInt(dismissed) : 0;
    const sevenDays = 7 * 24 * 60 * 60 * 1000;

    if (!dismissedTime || (Date.now() - dismissedTime > sevenDays)) {
      setShowPwaBanner(true);
    }

    const handleBeforeInstall = (e) => {
      e.preventDefault();
      setPwaPrompt(e);
      if (!dismissedTime || (Date.now() - dismissedTime > sevenDays)) {
        setShowPwaBanner(true);
      }
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
    };
  }, []);

  const handleInstallPwa = async () => {
    if (!pwaPrompt) {
      if (window.Swal) {
        window.Swal.fire({
          title: 'Instalar App Kaldirev',
          imageUrl: resolveAssetUrl('isotipo-512.png'),
          imageWidth: 64,
          imageHeight: 64,
          imageAlt: 'App Kaldirev',
          html: `
            <div style="text-align: left; font-size: 0.9rem; line-height: 1.5; margin-top: 10px;">
              <p><strong>En iPhone / iPad (Safari):</strong><br>1. Toca el botón <strong>Compartir</strong> (flecha hacia arriba 📤).<br>2. Selecciona <strong>"Añadir a pantalla de inicio"</strong>.</p>
              <p style="margin-top: 10px;"><strong>En Android / Chrome:</strong><br>Toca los 3 puntos ⋮ arriba a la derecha y selecciona <strong>"Instalar aplicación"</strong>.</p>
            </div>
          `,
          confirmButtonColor: 'var(--primary-green)',
          confirmButtonText: 'Entendido'
        });
      }
      return;
    }
    pwaPrompt.prompt();
    const { outcome } = await pwaPrompt.userChoice;
    if (outcome === 'accepted') {
      setShowPwaBanner(false);
      setPwaPrompt(null);
    }
  };

  const handleDismissPwa = () => {
    setShowPwaBanner(false);
    localStorage.setItem('kaldirev_pwa_dismissed', Date.now().toString());
  };

  // Push notifications interactive toggle with full feedback and device detection
  const handleNotificationToggle = async () => {
    const isIos = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
    const isStandalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator?.standalone === true;

    if (isIos && !isStandalone) {
      if (window.Swal) {
        window.Swal.fire({
          title: 'Notificaciones en iPhone / iPad',
          imageUrl: resolveAssetUrl('isotipo-512.png'),
          imageWidth: 64,
          imageHeight: 64,
          html: `
            <div style="text-align: left; font-size: 0.88rem; line-height: 1.5; margin-top: 10px;">
              <p>Apple requiere que agregues <strong>Kaldirev</strong> a tu pantalla de inicio para recibir alertas:</p>
              <ol style="padding-left: 18px; margin: 8px 0;">
                <li>Toca el botón <strong>Compartir</strong> (📤 abajo en Safari).</li>
                <li>Selecciona <strong>"Añadir a pantalla de inicio"</strong>.</li>
                <li>Abre la app desde tu pantalla de inicio y toca la campanita para activar alertas.</li>
              </ol>
            </div>
          `,
          confirmButtonColor: 'var(--primary-green)',
          confirmButtonText: 'Entendido'
        });
      }
      return;
    }

    if (!('Notification' in window)) {
      if (window.Swal) {
        window.Swal.fire({
          title: 'Navegador no compatible',
          text: 'Tu navegador actual no admite notificaciones push automáticas. Te recomendamos abrir la web en Google Chrome.',
          icon: 'info',
          confirmButtonColor: 'var(--primary-green)'
        });
      }
      return;
    }

    if (Notification.permission === 'granted') {
      if (window.Swal) {
        const res = await window.Swal.fire({
          title: '¡Notificaciones Activas! 🔔',
          text: 'Ya tienes activadas las alertas de ofertas relámpago y estados de tus pedidos en Kaldirev.',
          imageUrl: resolveAssetUrl('isotipo-512.png'),
          imageWidth: 60,
          imageHeight: 60,
          showCancelButton: true,
          confirmButtonColor: 'var(--primary-green)',
          cancelButtonColor: '#888',
          confirmButtonText: '🔔 Probar alerta en mi pantalla',
          cancelButtonText: 'Listo'
        });

        if (res.isConfirmed) {
          try {
            new Notification('Kaldirev Bienestar 🌿', {
              body: '¡Excelente! Las notificaciones de tu tienda están funcionando al 100%.',
              icon: resolveAssetUrl('isotipo-512.png')
            });
          } catch (e) {
            console.log("Error sending test notification:", e);
          }
        }
      }
      return;
    }

    if (Notification.permission === 'denied') {
      if (window.Swal) {
        window.Swal.fire({
          title: 'Notificaciones Bloqueadas 🔒',
          html: `
            <div style="text-align: left; font-size: 0.88rem; line-height: 1.5; margin-top: 10px;">
              <p>Tu navegador tiene las alertas bloqueadas para esta web.</p>
              <p><strong>Para activarlas:</strong><br>1. Toca el candado o icono de ajustes 🔒 en la barra de direcciones de tu navegador.<br>2. Cambia <strong>Notificaciones</strong> a <strong>Permitir</strong>.<br>3. Recarga la página y presiona la campanita de nuevo.</p>
            </div>
          `,
          icon: 'warning',
          confirmButtonColor: 'var(--primary-green)'
        });
      }
      return;
    }

    // Default state: request permission
    try {
      if (window.OneSignalDeferred) {
        window.OneSignalDeferred.push(async function(OneSignal) {
          try {
            await OneSignal.Notifications.requestPermission();
          } catch (e) {
            console.log("OneSignal permission info:", e);
          }
        });
      }

      const permissionResult = await Notification.requestPermission();
      setNotificationStatus(permissionResult);

      if (permissionResult === 'granted') {
        if (window.Swal) {
          window.Swal.fire({
            title: '¡Notificaciones Activadas! 🎉',
            text: 'Te avisaremos de ofertas exclusivas en combos Tiens y cuando despachemos pedidos.',
            icon: 'success',
            confirmButtonColor: 'var(--primary-green)'
          });
        }
        try {
          new Notification('¡Bienvenido a Kaldirev! 🌿', {
            body: 'Notificaciones activadas con éxito. Recibirás avisos de ofertas y envíos en Bolivia.',
            icon: resolveAssetUrl('isotipo-512.png')
          });
        } catch (e) {
          console.log("Welcome notification error:", e);
        }
      } else if (permissionResult === 'denied') {
        if (window.Swal) {
          window.Swal.fire({
            title: 'Permiso no otorgado',
            text: 'Has cancelado el permiso. Puedes activarlo cuando gustes desde la campanita.',
            icon: 'info',
            confirmButtonColor: 'var(--primary-green)'
          });
        }
      }
    } catch (err) {
      console.error("Error solicitando permisos de notificación:", err);
    }
  };

  // Profile subviews handlers: Addresses, Personal Data & Security (Antigravity)
  const handleSetDefaultAddress = (addressId) => {
    const updated = userAddresses.map(addr => ({
      ...addr,
      isDefault: addr.id === addressId
    }));
    setUserAddresses(updated);
    localStorage.setItem('kaldirev_user_addresses', JSON.stringify(updated));
    const def = updated.find(a => a.id === addressId);
    if (def) {
      const fullAddr = `${def.street}${def.suite ? `, ${def.suite}` : ''}`;
      setFormData(prev => ({
        ...prev,
        address: fullAddr,
        city: def.city
      }));
      localStorage.setItem('kaldirev_saved_address', fullAddr);
      localStorage.setItem('kaldirev_saved_city', def.city);
    }
  };

  const handleDeleteAddress = (addressId) => {
    if (userAddresses.length <= 1) {
      if (window.Swal) {
        window.Swal.fire({
          title: 'Dirección Requerida',
          text: 'Debes mantener al menos una dirección registrada para tus entregas de bienestar.',
          icon: 'info',
          confirmButtonColor: 'var(--primary-green)'
        });
      }
      return;
    }
    const updated = userAddresses.filter(a => a.id !== addressId);
    if (!updated.some(a => a.isDefault) && updated.length > 0) {
      updated[0].isDefault = true;
    }
    setUserAddresses(updated);
    localStorage.setItem('kaldirev_user_addresses', JSON.stringify(updated));
    const def = updated.find(a => a.isDefault) || updated[0];
    if (def) {
      const fullAddr = `${def.street}${def.suite ? `, ${def.suite}` : ''}`;
      setFormData(prev => ({
        ...prev,
        address: fullAddr,
        city: def.city
      }));
    }
  };

  const handleOpenEditAddress = (address) => {
    if (address) {
      setEditingAddressId(address.id);
      setAddressForm({
        recipient: address.recipient || '',
        street: address.street || '',
        suite: address.suite || '',
        city: address.city || 'Santa Cruz de la Sierra',
        postalCode: address.postalCode || '',
        country: address.country || 'Bolivia'
      });
    } else {
      setEditingAddressId('new');
      setAddressForm({
        recipient: personalData.firstName ? `${personalData.firstName} ${personalData.lastName}`.trim() : (formData.name || ''),
        street: '',
        suite: '',
        city: formData.city || 'Santa Cruz de la Sierra',
        postalCode: '07300',
        country: 'Bolivia'
      });
    }
  };

  const handleSaveAddressForm = (e) => {
    e.preventDefault();
    if (!addressForm.recipient.trim() || !addressForm.street.trim()) {
      if (window.Swal) {
        window.Swal.fire({
          title: 'Campos Incompletos',
          text: 'Por favor ingresa el destinatario y la dirección de la calle.',
          icon: 'warning',
          confirmButtonColor: 'var(--primary-green)'
        });
      }
      return;
    }

    let updated;
    if (editingAddressId === 'new') {
      const newAddr = {
        id: 'addr-' + Date.now(),
        recipient: addressForm.recipient.trim(),
        street: addressForm.street.trim(),
        suite: addressForm.suite.trim(),
        city: addressForm.city,
        postalCode: addressForm.postalCode.trim() || '07300',
        country: addressForm.country || 'Bolivia',
        isDefault: userAddresses.length === 0
      };
      updated = [newAddr, ...userAddresses];
    } else {
      updated = userAddresses.map(addr => {
        if (addr.id === editingAddressId) {
          return {
            ...addr,
            recipient: addressForm.recipient.trim(),
            street: addressForm.street.trim(),
            suite: addressForm.suite.trim(),
            city: addressForm.city,
            postalCode: addressForm.postalCode.trim(),
            country: addressForm.country || 'Bolivia'
          };
        }
        return addr;
      });
    }

    setUserAddresses(updated);
    localStorage.setItem('kaldirev_user_addresses', JSON.stringify(updated));
    setEditingAddressId(null);

    const def = updated.find(a => a.isDefault) || updated[0];
    if (def) {
      const fullAddr = `${def.street}${def.suite ? `, ${def.suite}` : ''}`;
      setFormData(prev => ({
        ...prev,
        address: fullAddr,
        city: def.city
      }));
      localStorage.setItem('kaldirev_saved_address', fullAddr);
      localStorage.setItem('kaldirev_saved_city', def.city);
    }

    if (window.Swal) {
      window.Swal.fire({
        title: '¡Dirección Guardada!',
        text: 'La dirección se ha registrado correctamente en tu cuenta.',
        icon: 'success',
        confirmButtonColor: 'var(--primary-green)',
        timer: 1600,
        showConfirmButton: false
      });
    }
  };

  const handleSavePersonalData = async (e) => {
    e.preventDefault();
    const fullName = `${personalData.firstName.trim()} ${personalData.lastName.trim()}`.trim();
    setFormData(prev => ({
      ...prev,
      name: fullName,
      phone: personalData.phone.trim()
    }));
    localStorage.setItem('kaldirev_saved_name', fullName);
    localStorage.setItem('kaldirev_saved_phone', personalData.phone.trim());
    localStorage.setItem('kaldirev_profile_fname', personalData.firstName.trim());
    localStorage.setItem('kaldirev_profile_lname', personalData.lastName.trim());
    localStorage.setItem('kaldirev_profile_bdate', personalData.birthDate);

    if (user) {
      try {
        const updated = { ...profile, full_name: fullName, phone: personalData.phone.trim() };
        await supabase.from('profiles').upsert(updated);
        setProfile(updated);
        localStorage.setItem(`kaldirev_local_profile_${user.id}`, JSON.stringify(updated));
      } catch (err) {
        console.warn("Save profile err:", err);
      }
    }

    if (window.Swal) {
      window.Swal.fire({
        title: '¡Cambios Guardados!',
        text: 'Tus datos personales se han actualizado correctamente.',
        icon: 'success',
        confirmButtonColor: 'var(--primary-green)',
        timer: 1600,
        showConfirmButton: false
      });
    }
  };

  const handleUpdatePassword = async (e) => {
    e.preventDefault();
    if (!securityForm.newPassword || securityForm.newPassword.length < 6) {
      if (window.Swal) {
        window.Swal.fire({
          title: 'Contraseña Muy Corta',
          text: 'La nueva contraseña debe tener al menos 6 caracteres.',
          icon: 'warning',
          confirmButtonColor: 'var(--primary-green)'
        });
      }
      return;
    }
    if (securityForm.newPassword !== securityForm.confirmPassword) {
      if (window.Swal) {
        window.Swal.fire({
          title: 'No Coinciden',
          text: 'La nueva contraseña y su confirmación no coinciden.',
          icon: 'warning',
          confirmButtonColor: 'var(--primary-green)'
        });
      }
      return;
    }

    try {
      if (user) {
        const { error } = await supabase.auth.updateUser({ password: securityForm.newPassword });
        if (error) throw error;
      }
      setSecurityForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      if (window.Swal) {
        window.Swal.fire({
          title: '¡Contraseña Actualizada!',
          text: 'Tu contraseña de acceso ha sido modificada con éxito.',
          icon: 'success',
          confirmButtonColor: 'var(--primary-green)'
        });
      }
      setProfileSubView('main');
    } catch (err) {
      if (window.Swal) {
        window.Swal.fire({
          title: 'Error de Actualización',
          text: err.message || 'No se pudo cambiar la contraseña. Inicia sesión nuevamente.',
          icon: 'error',
          confirmButtonColor: 'var(--primary-green)'
        });
      }
    }
  };

  // Handle auto-opening product/combo from hash routing (e.g. #product-12 or #combo-5) for shared links (Added by Antigravity)
  useEffect(() => {
    if (products.length === 0 && combos.length === 0) return;
    
    const checkHashRoute = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#product-')) {
        const prodId = hash.replace('#product-', '');
        if (view === 'details' && selectedCombo && String(selectedCombo.id) === String(prodId) && selectedCombo.type === 'product') {
          return;
        }
        const found = products.find(p => String(p.id) === String(prodId));
        if (found) {
          openComboDetails(found, 'product');
        }
      } else if (hash.startsWith('#combo-')) {
        const comboId = hash.replace('#combo-', '');
        if (view === 'details' && selectedCombo && String(selectedCombo.id) === String(comboId) && selectedCombo.type === 'combo') {
          return;
        }
        const found = combos.find(c => String(c.id) === String(comboId));
        if (found) {
          openComboDetails(found, 'combo');
        }
      }
    };

    checkHashRoute();
    window.addEventListener('hashchange', checkHashRoute);
    return () => window.removeEventListener('hashchange', checkHashRoute);
  }, [products, combos, view, selectedCombo]);

  // Tick countdown timer down every second (24 hours reset)
  useEffect(() => {
    const timerInterval = setInterval(() => {
      setCountdownTime(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          return { hours: 23, minutes: 59, seconds: 59 };
        }
      });
    }, 1000);
    return () => window.clearInterval(timerInterval);
  }, []);

  // Load orders when admin is unlocked and admin tab changes
  useEffect(() => {
    if (view === "admin" && isAdminUnlocked && adminActiveTab === "orders") {
      fetchOrders();
    }
  }, [view, isAdminUnlocked, adminActiveTab]);

  // Save cart to local storage
  useEffect(() => {
    localStorage.setItem('kaldirev_cart', JSON.stringify(cart));
  }, [cart]);

  // Synchronize socialConfig with socialForm for admin config editing
  useEffect(() => {
    if (socialConfig) {
      setSocialForm(prev => ({
        ...prev,
        instagram_token: socialConfig.instagram_token || '',
        auto_sync: socialConfig.auto_sync || false
      }));
    }
  }, [socialConfig]);

  // Cart operations (Checkout directo y fluido sin obligar a registrarse)
  const addToCart = (item, type = 'combo') => {

    const computedPrice = parseFloat(item.price_bs);
    const computedOriginalPrice = parseFloat(item.original_price_bs);
    const cartItemId = `${type}-${item.id}`;
    
    let imageUrl = item.image_url || '';
    if (type === 'product') {
      imageUrl = getProductImage(item.id) || imageUrl;
    } else if (imageUrl && imageUrl.includes(',')) {
      const firstPhoto = imageUrl.split(',').map(u => u.trim()).find(u => u && !isVideoUrl(u));
      if (firstPhoto) imageUrl = firstPhoto;
    }
    
    setCart(prevCart => {
      const existingItem = prevCart.find(c => c.cartItemId === cartItemId);
      if (existingItem) {
        return prevCart.map(c =>
          c.cartItemId === cartItemId ? { ...c, quantity: c.quantity + 1 } : c
        );
      }
      return [...prevCart, { 
        ...item, 
        cartItemId,
        cartItemType: type,
        price: computedPrice, 
        originalPrice: computedOriginalPrice, 
        image_url: imageUrl,
        quantity: 1 
      }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (cartItemId, change) => {
    setCart(prevCart => {
      return prevCart.map(item => {
        if (item.cartItemId === cartItemId) {
          const newQty = item.quantity + change;
          return newQty > 0 ? { ...item, quantity: newQty } : null;
        }
        return item;
      }).filter(Boolean);
    });
  };

  const removeFromCart = (cartItemId) => {
    setCart(prevCart => prevCart.filter(item => item.cartItemId !== cartItemId));
  };

  const clearCart = () => setCart([]);

  const getCartCount = () => cart.reduce((acc, item) => acc + item.quantity, 0);
  const getCartTotal = () => cart.reduce((acc, item) => {
    const { price } = getEffectivePriceAndPoints(item, profile?.role);
    return acc + (price * item.quantity);
  }, 0);
  const FREE_SHIPPING_THRESHOLD = 300;
  const isEligibleForFreeShipping = (subtotal = getCartTotal()) => subtotal >= FREE_SHIPPING_THRESHOLD;

  const getShippingCost = (city = formData.city) => {
    if (formData.deliveryMethod === 'Retiro en Oficina') return 0;
    if (isEligibleForFreeShipping()) return 0;
    const selectedBranchObj = branches.find(b => b.name.toLowerCase().includes((city || '').toLowerCase())) || branches[0];
    return selectedBranchObj ? parseFloat(selectedBranchObj.shipping_cost_bs) : 15;
  };
  const getFinalTotal = () => getCartTotal() + getShippingCost();

  // Form input handlers
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Get current GPS location using Geolocation API and auto-fill link
  const handleGetGPSLocation = () => {
    if (!navigator.geolocation) {
      alert("La geolocalización no está soportada por tu navegador.");
      return;
    }
    
    window.Swal.fire({
      title: 'Obteniendo tu ubicación actual...',
      text: 'Por favor, acepta los permisos de ubicación en tu navegador.',
      allowOutsideClick: false,
      didOpen: () => {
        window.Swal.showLoading();
      }
    });

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const mapsLink = `https://www.google.com/maps?q=${latitude},${longitude}`;
        setFormData(prev => ({
          ...prev,
          gpsCoordinates: mapsLink
        }));
        window.Swal.fire({
          title: '📍 ¡Ubicación Obtenida!',
          text: 'Se ha completado el enlace de Google Maps con tus coordenadas actuales.',
          icon: 'success',
          timer: 2500,
          showConfirmButton: false
        });
      },
      (error) => {
        let msg = "No pudimos obtener tu ubicación.";
        if (error.code === error.PERMISSION_DENIED) {
          msg = "Permiso denegado. Habilita los permisos de ubicación en tu navegador e inténtalo de nuevo.";
        } else if (error.code === error.POSITION_UNAVAILABLE) {
          msg = "La ubicación no está disponible actualmente.";
        } else if (error.code === error.TIMEOUT) {
          msg = "Se agotó el tiempo de espera al buscar tu ubicación.";
        }
        window.Swal.fire({
          title: 'Error de Ubicación',
          text: msg,
          icon: 'error',
          confirmButtonColor: 'var(--primary-green)'
        });
      },
      {
        enableHighAccuracy: true,
        timeout: 12000,
        maximumAge: 0
      }
    );
  };

  const handleAdminInputChange = (e) => {
    const { name, value } = e.target;
    setAdminFormData(prev => ({ ...prev, [name]: value }));
  };

  // Unlock Admin dashboard
  const handleVerifyPasscode = (e) => {
    e.preventDefault();
    if (adminPasscode === "1928" || adminPasscode === "admin") {
      setIsAdminUnlocked(true);
      setPasscodeError("");
      fetchOrders();
    } else {
      setPasscodeError("Contraseña incorrecta. Intente de nuevo.");
    }
  };


  // Upload image/video to Cloudinary (Unsigned upload)
  const handleCloudinaryUpload = async (e, target = 'combo') => {
    const file = e.target.files[0];
    if (!file) return;

    setUploadingImage(true);
    const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || "hsfhcaic";
    const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || "ecommerce";
    const folder = import.meta.env.VITE_CLOUDINARY_FOLDER || "tienda";

    const data = new FormData();
    data.append("file", file);
    data.append("upload_preset", uploadPreset);
    data.append("folder", folder);

    try {
      const resourceType = file.type.startsWith('video/') ? 'video' : 'image';
      const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/${resourceType}/upload`, {
        method: "POST",
        body: data
      });
      const resJson = await res.json();
      if (resJson.secure_url) {
        if (target.startsWith('combo')) {
          setEditingCombo(prev => {
            const currentUrls = prev.image_url ? prev.image_url.trim() : "";
            const newUrls = currentUrls ? `${currentUrls},${resJson.secure_url}` : resJson.secure_url;
            return {
              ...prev,
              image_url: newUrls
            };
          });
          if (window.Swal) {
            window.Swal.fire('Subido', 'Archivo subido correctamente a Cloudinary y agregado al combo.', 'success');
          } else {
            alert('Archivo subido correctamente a Cloudinary y agregado al combo.');
          }
        } else if (target.startsWith('product')) {
          setEditingProduct(prev => {
            const currentUrls = prev.media_urls ? prev.media_urls.trim() : "";
            const newUrls = currentUrls ? `${currentUrls}\n${resJson.secure_url}` : resJson.secure_url;
            return {
              ...prev,
              media_urls: newUrls
            };
          });
          if (window.Swal) {
            window.Swal.fire('Subido', 'Archivo subido correctamente a Cloudinary y agregado a la lista.', 'success');
          } else {
            alert('Archivo subido correctamente a Cloudinary y agregado a la lista.');
          }
        }
      } else {
        if (window.Swal) {
          window.Swal.fire('Error', 'Fallo al subir el archivo. Revisa el Preset de Cloudinary.', 'error');
        } else {
          alert("Fallo al subir la imagen. Por favor revise el Preset de Cloudinary.");
        }
      }
    } catch (err) {
      console.error("Cloudinary upload error:", err);
      if (window.Swal) {
        window.Swal.fire('Error', 'Error en la conexión con Cloudinary.', 'error');
      } else {
        alert("Error en la conexión con Cloudinary.");
      }
    } finally {
      setUploadingImage(false);
      e.target.value = "";
    }
  };

  // Generic Cloudinary upload helper returning secure_url (used for Promo Banners PC & Mobile)
  const uploadFileToCloudinary = async (file) => {
    if (!file) return null;
    setUploadingImage(true);
    const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || "hsfhcaic";
    const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || "ecommerce";
    const folder = import.meta.env.VITE_CLOUDINARY_FOLDER || "tienda";

    const data = new FormData();
    data.append("file", file);
    data.append("upload_preset", uploadPreset);
    data.append("folder", folder);

    try {
      const resourceType = file.type.startsWith('video/') ? 'video' : 'image';
      const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/${resourceType}/upload`, {
        method: "POST",
        body: data
      });
      const resJson = await res.json();
      if (resJson.secure_url) {
        return resJson.secure_url;
      }
      throw new Error(resJson?.error?.message || "No se pudo subir la imagen a Cloudinary.");
    } catch (err) {
      console.error("Banner Cloudinary upload error:", err);
      if (window.Swal) {
        window.Swal.fire('Error al subir', err.message || 'Revisa tu conexión o el preset de Cloudinary.', 'error');
      } else {
        alert('Error al subir la imagen: ' + (err.message || 'Intenta nuevamente.'));
      }
      return null;
    } finally {
      setUploadingImage(false);
    }
  };

  // Save or edit combo in Supabase
  const handleSaveCombo = async (e) => {
    e.preventDefault();
    if (typeof window.Swal === 'undefined') {
      if (!window.confirm("¿Está seguro de que desea guardar este combo?")) return;
      executeSaveCombo();
      return;
    }

    window.Swal.fire({
      title: '¿Guardar Combo?',
      text: '¿Está seguro de que desea guardar los cambios de este Combo/Kit?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#0f3d2e',
      cancelButtonColor: '#888',
      confirmButtonText: 'Sí, guardar',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        executeSaveCombo();
      }
    });
  };

  const executeSaveCombo = async () => {
    try {
      const payload = {
        name: editingCombo.name,
        category: editingCombo.category,
        price_bs: parseFloat(editingCombo.price_bs),
        original_price_bs: parseFloat(editingCombo.original_price_bs),
        includes: editingCombo.includes,
        description: editingCombo.description || "",
        bullets: typeof editingCombo.bullets === 'string' 
          ? editingCombo.bullets.split('\n').filter(b => b.trim() !== '')
          : editingCombo.bullets,
        dosage: editingCombo.dosage,
        package_detail: editingCombo.package_detail,
        badge: editingCombo.badge || null,
        tagline: editingCombo.tagline || null,
        image_url: editingCombo.image_url || null,
        pinned: !!editingCombo.pinned,
        bg_color: editingCombo.bg_color || null,
        price_distributor_bs: parseFloat(editingCombo.price_distributor_bs) || 0,
        points: parseInt(editingCombo.points) || 0
      };

      if (editingCombo.id) {
        const { error } = await supabase
          .from('combos')
          .update(payload)
          .eq('id', editingCombo.id);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('combos')
          .insert([payload]);
        if (error) throw error;
      }

      setEditingCombo(null);
      fetchStoreData();
      
      if (window.Swal) {
        window.Swal.fire({
          title: '¡Guardado!',
          text: 'El combo se ha registrado correctamente en Supabase.',
          icon: 'success',
          confirmButtonColor: '#0f3d2e'
        });
      } else {
        alert("Combo guardado correctamente.");
      }
    } catch (err) {
      if (window.Swal) {
        window.Swal.fire({
          title: 'Error',
          text: 'Fallo al guardar combo: ' + err.message,
          icon: 'error',
          confirmButtonColor: '#0f3d2e'
        });
      } else {
        alert("Error al guardar combo: " + err.message);
      }
    }
  };

  // Delete Combo from Supabase
  const handleDeleteCombo = async (id) => {
    if (typeof window.Swal === 'undefined') {
      if (!window.confirm("¿Está seguro de que desea eliminar este combo?")) return;
      executeDeleteCombo(id);
      return;
    }

    window.Swal.fire({
      title: '¿Eliminar Combo?',
      text: 'Esta acción no se puede deshacer y borrará el combo permanentemente.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#888',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        executeDeleteCombo(id);
      }
    });
  };

  const executeDeleteCombo = async (id) => {
    try {
      const { error } = await supabase
        .from('combos')
        .delete()
        .eq('id', id);
      if (error) throw error;
      fetchStoreData();
      if (window.Swal) {
        window.Swal.fire({
          title: '¡Eliminado!',
          text: 'El combo ha sido eliminado de la base de datos.',
          icon: 'success',
          confirmButtonColor: '#0f3d2e'
        });
      } else {
        alert("Combo eliminado.");
      }
    } catch (err) {
      if (window.Swal) {
        window.Swal.fire({
          title: 'Error',
          text: 'Error al eliminar combo: ' + err.message,
          icon: 'error',
          confirmButtonColor: '#0f3d2e'
        });
      } else {
        alert("Error al eliminar combo: " + err.message);
      }
    }
  };

  // Save Product to Supabase
  const handleSaveProduct = async (e) => {
    e.preventDefault();
    if (typeof window.Swal === 'undefined') {
      executeSaveProduct();
      return;
    }
    window.Swal.fire({
      title: '¿Guardar Producto?',
      text: 'Se actualizarán los datos de este producto en la base de datos de Supabase.',
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#0f3d2e',
      cancelButtonColor: '#888',
      confirmButtonText: 'Sí, guardar',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        executeSaveProduct();
      }
    });
  };

  const executeSaveProduct = async () => {
    try {
      const payload = {
        name: editingProduct.name,
        sku: editingProduct.sku || "",
        slug: editingProduct.slug || editingProduct.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        price_bs: parseFloat(editingProduct.price_bs),
        original_price_bs: parseFloat(editingProduct.original_price_bs),
        category_id: parseInt(editingProduct.category_id),
        description: editingProduct.description || "",
        bullets: typeof editingProduct.bullets === 'string' 
          ? editingProduct.bullets.split('\n').filter(b => b.trim() !== '')
          : editingProduct.bullets || [],
        dosage: editingProduct.dosage || "",
        package_detail: editingProduct.package_detail || "",
        badge: editingProduct.badge || null,
        tagline: editingProduct.tagline || null,
        pinned: !!editingProduct.pinned,
        bg_color: editingProduct.bg_color || null,
        allergen_info: editingProduct.allergen_info || null,
        precautions: editingProduct.precautions || null,
        preparation_mode: editingProduct.preparation_mode || null,
        atp_benefit: editingProduct.atp_benefit || null,
        cost_price_bs: parseFloat(editingProduct.cost_price_bs) || 0,
        is_active: editingProduct.is_active !== undefined ? !!editingProduct.is_active : true,
        price_distributor_bs: parseFloat(editingProduct.price_distributor_bs) || 0,
        points: parseInt(editingProduct.points) || 0
      };

      let resId = editingProduct.id;
      if (editingProduct.id) {
        const { error } = await supabase
          .from('products')
          .update(payload)
          .eq('id', editingProduct.id);
        if (error) throw error;
      } else {
        const { data, error } = await supabase
          .from('products')
          .insert([payload])
          .select();
        if (error) throw error;
        if (data && data[0]) {
          resId = data[0].id;
        }
      }

      // Save multiple images/videos
      if (resId && editingProduct.media_urls !== undefined) {
        // Clear existing product images
        const { error: deleteError } = await supabase.from('product_images').delete().eq('product_id', resId);
        if (deleteError) throw deleteError;
        
        // Insert new ones
        const list = (editingProduct.media_urls || "")
          .split('\n')
          .map(url => url.trim())
          .filter(url => url !== "");
        
        if (list.length > 0) {
          const insertPayload = list.map((url, index) => ({
            product_id: resId,
            url,
            position: index,
            is_video: isVideoUrl(url)
          }));
          const { error } = await supabase.from('product_images').insert(insertPayload);
          if (error) throw error;
        }
      }

      setEditingProduct(null);
      fetchStoreData();
      
      if (window.Swal) {
        window.Swal.fire({
          title: '¡Guardado!',
          text: 'El producto se ha guardado correctamente en Supabase.',
          icon: 'success',
          confirmButtonColor: '#0f3d2e'
        });
      } else {
        alert("Producto guardado correctamente.");
      }
    } catch (err) {
      if (window.Swal) {
        window.Swal.fire({
          title: 'Error',
          text: 'Fallo al guardar producto: ' + err.message,
          icon: 'error',
          confirmButtonColor: '#0f3d2e'
        });
      } else {
        alert("Error al guardar producto: " + err.message);
      }
    }
  };

  const addProdImage = (url) => {
    if (!url) return;
    const trimmed = url.trim();
    setEditingProduct(prev => {
      const current = prev.media_urls || "";
      const list = current.split('\n').map(u => u.trim()).filter(Boolean);
      if (list.includes(trimmed)) {
        if (window.Swal) {
          window.Swal.fire('Información', 'Esta imagen ya está agregada al producto.', 'info');
        } else {
          alert('Esta imagen ya está agregada al producto.');
        }
        return prev;
      }
      const updated = current ? `${current.trim()}\n${trimmed}` : trimmed;
      return { ...prev, media_urls: updated };
    });
    setNewImageUrl("");
  };

  const addProdVideo = (url) => {
    if (!url) return;
    const trimmed = url.trim();
    setEditingProduct(prev => {
      const current = prev.media_urls || "";
      const list = current.split('\n').map(u => u.trim()).filter(Boolean);
      if (list.includes(trimmed)) {
        if (window.Swal) {
          window.Swal.fire('Información', 'Este video ya está agregado al producto.', 'info');
        } else {
          alert('Este video ya está agregado al producto.');
        }
        return prev;
      }
      const updated = current ? `${current.trim()}\n${trimmed}` : trimmed;
      return { ...prev, media_urls: updated };
    });
    setNewVideoUrl("");
  };

  const removeProdMedia = (indexToRemove) => {
    setEditingProduct(prev => {
      const current = (prev.media_urls || "")
        .split('\n')
        .map(url => url.trim())
        .filter(url => url !== "");
      const filtered = current.filter((_, idx) => idx !== indexToRemove);
      return { ...prev, media_urls: filtered.join('\n') };
    });
  };

  const makeProdCover = (indexToMakeCover) => {
    setEditingProduct(prev => {
      const allUrls = (prev.media_urls || "")
        .split('\n')
        .map(url => url.trim())
        .filter(url => url !== "");
      if (indexToMakeCover <= 0 || indexToMakeCover >= allUrls.length) return prev;
      const item = allUrls[indexToMakeCover];
      const remaining = allUrls.filter((_, idx) => idx !== indexToMakeCover);
      const updated = [item, ...remaining];
      return { ...prev, media_urls: updated.join('\n') };
    });
  };

  const moveMediaInFilteredList = (filteredList, idxInFiltered, direction) => {
    setEditingProduct(prev => {
      const allUrls = (prev.media_urls || "")
        .split('\n')
        .map(url => url.trim())
        .filter(url => url !== "");
      const targetIdxInFiltered = idxInFiltered + direction;
      if (targetIdxInFiltered < 0 || targetIdxInFiltered >= filteredList.length) return prev;
      const indexA = filteredList[idxInFiltered].index;
      const indexB = filteredList[targetIdxInFiltered].index;
      const temp = allUrls[indexA];
      allUrls[indexA] = allUrls[indexB];
      allUrls[indexB] = temp;
      return { ...prev, media_urls: allUrls.join('\n') };
    });
  };

  // Helper functions for combos media editor (Added by Antigravity)
  const addComboImage = (url) => {
    if (!url) return;
    const trimmed = url.trim();
    setEditingCombo(prev => {
      const current = prev.image_url || "";
      const list = current.split(',').map(u => u.trim()).filter(Boolean);
      if (list.includes(trimmed)) {
        if (window.Swal) {
          window.Swal.fire('Información', 'Esta imagen ya está agregada al combo.', 'info');
        } else {
          alert('Esta imagen ya está agregada al combo.');
        }
        return prev;
      }
      const updated = current ? `${current.trim()},${trimmed}` : trimmed;
      return { ...prev, image_url: updated };
    });
    setNewComboImageUrl("");
  };

  const addComboVideo = (url) => {
    if (!url) return;
    const trimmed = url.trim();
    setEditingCombo(prev => {
      const current = prev.image_url || "";
      const list = current.split(',').map(u => u.trim()).filter(Boolean);
      if (list.includes(trimmed)) {
        if (window.Swal) {
          window.Swal.fire('Información', 'Este video ya está agregado al combo.', 'info');
        } else {
          alert('Este video ya está agregado al combo.');
        }
        return prev;
      }
      const updated = current ? `${current.trim()},${trimmed}` : trimmed;
      return { ...prev, image_url: updated };
    });
    setNewComboVideoUrl("");
  };

  const removeComboMedia = (indexToRemove) => {
    setEditingCombo(prev => {
      const current = (prev.image_url || "")
        .split(',')
        .map(url => url.trim())
        .filter(url => url !== "");
      const filtered = current.filter((_, idx) => idx !== indexToRemove);
      return { ...prev, image_url: filtered.join(',') };
    });
  };

  const makeComboCover = (indexToMakeCover) => {
    setEditingCombo(prev => {
      const allUrls = (prev.image_url || "")
        .split(',')
        .map(url => url.trim())
        .filter(url => url !== "");
      if (indexToMakeCover < 0 || indexToMakeCover >= allUrls.length) return prev;
      const target = allUrls[indexToMakeCover];
      const remaining = allUrls.filter((_, idx) => idx !== indexToMakeCover);
      const updated = [target, ...remaining];
      return { ...prev, image_url: updated.join(',') };
    });
  };

  const moveComboMediaInFilteredList = (filteredList, idxInFiltered, direction) => {
    setEditingCombo(prev => {
      const allUrls = (prev.image_url || "")
        .split(',')
        .map(url => url.trim())
        .filter(url => url !== "");
      const targetIdxInFiltered = idxInFiltered + direction;
      if (targetIdxInFiltered < 0 || targetIdxInFiltered >= filteredList.length) return prev;
      const indexA = filteredList[idxInFiltered].index;
      const indexB = filteredList[targetIdxInFiltered].index;
      const temp = allUrls[indexA];
      allUrls[indexA] = allUrls[indexB];
      allUrls[indexB] = temp;
      return { ...prev, image_url: allUrls.join(',') };
    });
  };

  // Delete Product from Supabase
  const handleDeleteProduct = async (id) => {
    if (typeof window.Swal === 'undefined') {
      if (!window.confirm("¿Está seguro de que desea eliminar este producto?")) return;
      executeDeleteProduct(id);
      return;
    }

    window.Swal.fire({
      title: '¿Eliminar Producto?',
      text: 'Esta acción borrará el producto y todas sus imágenes/stock permanentemente.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#888',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        executeDeleteProduct(id);
      }
    });
  };

  const executeDeleteProduct = async (id) => {
    try {
      const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', id);
      if (error) throw error;
      fetchStoreData();
      if (window.Swal) {
        window.Swal.fire({
          title: '¡Eliminado!',
          text: 'El producto ha sido eliminado de la base de datos.',
          icon: 'success',
          confirmButtonColor: '#0f3d2e'
        });
      } else {
        alert("Producto eliminado.");
      }
    } catch (err) {
      if (window.Swal) {
        window.Swal.fire({
          title: 'Error',
          text: 'Error al eliminar producto: ' + err.message,
          icon: 'error',
          confirmButtonColor: '#0f3d2e'
        });
      } else {
        alert("Error al eliminar producto: " + err.message);
      }
    }
  };

  // Save or edit category in Supabase
  const handleSaveCategory = async (e) => {
    e.preventDefault();
    if (typeof window.Swal === 'undefined') {
      if (!window.confirm("¿Está seguro de que desea guardar esta categoría?")) return;
      executeSaveCategory();
      return;
    }

    window.Swal.fire({
      title: '¿Guardar Categoría?',
      text: '¿Está seguro de que desea guardar los cambios de esta categoría?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#0f3d2e',
      cancelButtonColor: '#888',
      confirmButtonText: 'Sí, guardar',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        executeSaveCategory();
      }
    });
  };

  const executeSaveCategory = async () => {
    try {
      const payload = {
        name: editingCategory.name,
        slug: editingCategory.slug || editingCategory.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
        description: editingCategory.description || ""
      };

      if (editingCategory.id) {
        const { error } = await supabase
          .from('categories')
          .update(payload)
          .eq('id', editingCategory.id);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('categories')
          .insert([payload]);
        if (error) throw error;
      }

      setEditingCategory(null);
      fetchStoreData();
      
      if (window.Swal) {
        window.Swal.fire({
          title: '¡Guardado!',
          text: 'La categoría se ha registrado correctamente en Supabase.',
          icon: 'success',
          confirmButtonColor: '#0f3d2e'
        });
      } else {
        alert("Categoría guardada correctamente.");
      }
    } catch (err) {
      if (window.Swal) {
        window.Swal.fire({
          title: 'Error',
          text: 'Fallo al guardar categoría: ' + err.message,
          icon: 'error',
          confirmButtonColor: '#0f3d2e'
        });
      } else {
        alert("Error al guardar categoría: " + err.message);
      }
    }
  };

  // Delete Category from Supabase
  const handleDeleteCategory = async (id) => {
    const productsInCat = products.filter(p => String(p.category_id) === String(id));
    let warnText = 'Esta acción borrará la categoría permanentemente.';
    if (productsInCat.length > 0) {
      warnText += ` Hay ${productsInCat.length} producto(s) en esta categoría que quedará(n) sin categoría asignada (categoría: N/A).`;
    }

    if (typeof window.Swal === 'undefined') {
      if (!window.confirm("¿Está seguro de que desea eliminar esta categoría? " + warnText)) return;
      executeDeleteCategory(id);
      return;
    }

    window.Swal.fire({
      title: '¿Eliminar Categoría?',
      text: warnText,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#888',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        executeDeleteCategory(id);
      }
    });
  };

  const executeDeleteCategory = async (id) => {
    try {
      const { error } = await supabase
        .from('categories')
        .delete()
        .eq('id', id);
      if (error) throw error;
      fetchStoreData();
      if (window.Swal) {
        window.Swal.fire({
          title: '¡Eliminada!',
          text: 'La categoría ha sido eliminada de la base de datos.',
          icon: 'success',
          confirmButtonColor: '#0f3d2e'
        });
      } else {
        alert("Categoría eliminada.");
      }
    } catch (err) {
      if (window.Swal) {
        window.Swal.fire({
          title: 'Error',
          text: 'Error al eliminar categoría: ' + err.message,
          icon: 'error',
          confirmButtonColor: '#0f3d2e'
        });
      } else {
        alert("Error al eliminar categoría: " + err.message);
      }
    }
  };

  // Save Settings to Supabase (stores native JSONB without double-stringifying)
  const handleSaveSettings = async (settingsKey, settingsVal) => {
    try {
      const jsonbVal = typeof settingsVal === 'object' && settingsVal !== null
        ? settingsVal
        : String(settingsVal);
      const { error } = await supabase.from('settings').upsert({ key: settingsKey, value: jsonbVal });
      if (error) throw error;
      
      setConfig(prev => {
        const next = { ...prev };
        if (settingsKey === 'exchange_rate') next.exchangeRate = parseFloat(settingsVal);
        if (settingsKey === 'whatsapp_number') next.whatsappNumber = String(settingsVal);
        if (settingsKey === 'flash_deal') next.flashDeal = settingsVal;
        return next;
      });
      
      if (window.Swal) {
        window.Swal.fire({
          title: '¡Guardado!',
          text: `Ajuste "${settingsKey}" actualizado correctamente.`,
          icon: 'success',
          timer: 1500,
          showConfirmButton: false
        });
      } else {
        alert("Ajuste guardado.");
      }
    } catch (err) {
      if (window.Swal) {
        window.Swal.fire({
          title: 'Error',
          text: 'Error al actualizar ajuste: ' + err.message,
          icon: 'error',
          confirmButtonColor: '#0f3d2e'
        });
      } else {
        alert("Error al actualizar ajuste: " + err.message);
      }
    }
  };

  // Save Testimonial
  const handleSaveTestimonial = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        text: editingTestimonial.text,
        author: editingTestimonial.author,
        stars: parseInt(editingTestimonial.stars) || 5
      };

      if (editingTestimonial.id) {
        const { error } = await supabase.from('testimonials').update(payload).eq('id', editingTestimonial.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from('testimonials').insert([payload]);
        if (error) throw error;
      }
      setEditingTestimonial(null);
      fetchStoreData();
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  const handleDeleteTestimonial = async (id) => {
    if (!confirm("¿Eliminar opinión?")) return;
    await supabase.from('testimonials').delete().eq('id', id);
    fetchStoreData();
  };

  // Save FAQ
  const handleSaveFaq = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        question: editingFaq.question,
        answer: editingFaq.answer,
        display_order: parseInt(editingFaq.display_order) || 0
      };

      if (editingFaq.id) {
        const { error } = await supabase.from('faqs').update(payload).eq('id', editingFaq.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from('faqs').insert([payload]);
        if (error) throw error;
      }
      setEditingFaq(null);
      fetchStoreData();
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  const handleDeleteFaq = async (id) => {
    if (!confirm("¿Eliminar esta pregunta frecuente?")) return;
    await supabase.from('faqs').delete().eq('id', id);
    fetchStoreData();
  };

  // Promo Banners actions (syncs strictly with public.banners and reports any DB/RLS error clearly)
  const handleSavePromoBanners = async (updatedBanners) => {
    try {
      const ordered = (updatedBanners || []).map((b, idx) => ({
        ...b,
        order: idx
      }));

      // 1. Check current rows in public.banners
      const { data: existingRows, error: fetchErr } = await supabase
        .from('banners')
        .select('id');

      if (fetchErr) {
        if (fetchErr.code === '42P01') {
          // Table does not exist yet -> fallback to settings
          setPromoBanners(ordered);
          try { localStorage.setItem('kaldirev_promo_banners', JSON.stringify(ordered)); } catch (e) {}
          await handleSaveSettings('promo_banners', ordered);
          return true;
        }
        throw new Error(`No se pudo leer la tabla banners: ${fetchErr.message}`);
      }

      // 2. Delete existing rows by exact IDs and verify deletion actually took effect
      if (existingRows && existingRows.length > 0) {
        const idsToDelete = existingRows.map(r => r.id);
        const { data: deletedRows, error: deleteErr } = await supabase
          .from('banners')
          .delete()
          .in('id', idsToDelete)
          .select('id');

        if (deleteErr) {
          throw new Error(`Error al actualizar banners en Supabase: ${deleteErr.message}`);
        }
        if (!deletedRows || deletedRows.length === 0) {
          throw new Error('Supabase bloqueó el borrado en la tabla "banners" (revisa permisos / RLS en SQL Editor).');
        }
      }

      // 3. Insert ordered banners
      let synced = [];
      if (ordered.length > 0) {
        const rows = ordered.map((b, idx) => ({
          name: b.name || `Promoción ${idx + 1}`,
          desktop_img: b.desktopImg || b.imgSrc || b.mobileImg || '',
          mobile_img: b.mobileImg || b.imgSrc || b.desktopImg || '',
          action_type: b.actionType || 'none',
          action_target: b.actionTarget || '',
          display_order: idx,
          is_active: b.active !== false
        }));

        const { data: insertedRows, error: insertErr } = await supabase
          .from('banners')
          .insert(rows)
          .select('*')
          .order('display_order', { ascending: true });

        if (insertErr) {
          throw new Error(`Error al guardar los banners en Supabase: ${insertErr.message}`);
        }
        if (!insertedRows || insertedRows.length === 0) {
          throw new Error('Supabase no permitió insertar en "banners" (revisa permisos / RLS).');
        }

        synced = insertedRows.map((b, idx) => ({
          id: b.id,
          name: b.name,
          desktopImg: b.desktop_img,
          mobileImg: b.mobile_img || b.desktop_img,
          actionType: b.action_type || 'none',
          actionTarget: b.action_target || '',
          active: b.is_active !== false,
          order: typeof b.display_order === 'number' ? b.display_order : idx
        }));
      }

      setPromoBanners(synced);
      try {
        localStorage.setItem('kaldirev_promo_banners', JSON.stringify(synced));
      } catch (e) {}

      setShowAdminSaveToast(true);
      setTimeout(() => setShowAdminSaveToast(false), 2500);
      return true;
    } catch (err) {
      console.error("Error al guardar banners de portada:", err);
      // Reload real DB state so UI never shows fake unsaved changes
      await fetchStoreData();
      if (window.Swal) {
        window.Swal.fire({
          title: 'No se pudo guardar en Supabase',
          text: err.message || 'Verifica los permisos de la tabla public.banners en Supabase.',
          icon: 'error',
          confirmButtonColor: '#0e3e2f'
        });
      } else {
        alert('Error al guardar en Supabase: ' + err.message);
      }
      return false;
    }
  };

  const handleSaveSocialPost = async (e) => {
    e.preventDefault();
    try {
      let updatedPosts = [...socialPosts];
      const payload = {
        id: editingSocialPost && editingSocialPost.id ? editingSocialPost.id : Date.now(),
        platform: socialForm.platform,
        image_url: socialForm.image_url || '',
        post_url: socialForm.post_url || 'https://www.instagram.com/kaldirev',
        caption: socialForm.caption,
        date: socialForm.date,
        likes: parseInt(socialForm.likes) || 0,
        comments: parseInt(socialForm.comments) || 0,
        use_native_embed: socialForm.use_native_embed !== false
      };

      if (editingSocialPost && editingSocialPost.id) {
        updatedPosts = updatedPosts.map(p => p.id === editingSocialPost.id ? payload : p);
      } else {
        updatedPosts.unshift(payload);
      }

      await handleSaveSettings('social_posts', updatedPosts);
      setSocialPosts(updatedPosts);
      setEditingSocialPost(null);
      setSocialForm({
        platform: 'instagram',
        image_url: '',
        post_url: '',
        caption: '',
        date: new Date().toISOString().split('T')[0],
        likes: 0,
        comments: 0,
        use_native_embed: true
      });
    } catch (err) {
      alert("Error al guardar post de red social: " + err.message);
    }
  };

  const handleDeleteSocialPost = async (id) => {
    if (!confirm("¿Eliminar esta publicación del feed de redes sociales?")) return;
    try {
      const updatedPosts = socialPosts.filter(p => p.id !== id);
      await handleSaveSettings('social_posts', updatedPosts);
      setSocialPosts(updatedPosts);
    } catch (err) {
      alert("Error al eliminar post: " + err.message);
    }
  };

  const handleResetDefaultSocialPosts = async () => {
    if (!confirm("¿Restaurar las publicaciones de redes sociales predeterminadas? Se sobrescribirá tu feed actual.")) return;
    try {
      await handleSaveSettings('social_posts', DEFAULT_SOCIAL_POSTS);
      setSocialPosts(DEFAULT_SOCIAL_POSTS);
    } catch (err) {
      alert("Error al restaurar: " + err.message);
    }
  };

  // Automatic Sync actions for Instagram API
  const refreshInstagramToken = async (token, currentCfg) => {
    try {
      const response = await fetch(`https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token=${token}`);
      if (response.ok) {
        const data = await response.json();
        if (data && data.access_token) {
          const updatedConfig = {
            ...currentCfg,
            instagram_token: data.access_token,
            token_updated_at: new Date().toISOString()
          };
          await handleSaveSettings('social_config', updatedConfig);
          setSocialConfig(updatedConfig);
          console.log("Token de Instagram refrescado exitosamente.");
        }
      }
    } catch (err) {
      console.error("Error al refrescar token de Instagram:", err);
    }
  };

  const syncInstagramPosts = async (token, currentCfg, currentPosts, isManual = false) => {
    if (!token || (!isManual && currentCfg?.token_invalid)) return false;
    try {
      const response = await fetch(`https://graph.instagram.com/me/media?fields=id,caption,media_type,media_url,permalink,timestamp,thumbnail_url&access_token=${token}`);
      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        const errMsg = errData.error?.message || "Error al conectar con la API de Instagram";
        
        // Handle invalidated or expired token gracefully without breaking the application
        if (response.status === 400 || errData.error?.code === 190 || errMsg.toLowerCase().includes('token') || errMsg.toLowerCase().includes('session') || errMsg.toLowerCase().includes('password')) {
          console.warn("Aviso: El Token de Instagram ha expirado o la sesión fue invalidada por Facebook:", errMsg);
          
          // Disable auto_sync and mark token_invalid to permanently stop failing fetches
          const updatedConfig = {
            ...currentCfg,
            token_invalid: true,
            auto_sync: false,
            last_sync: new Date().toISOString()
          };
          handleSaveSettings('social_config', updatedConfig).catch(() => {});
          setSocialConfig(updatedConfig);

          if (isManual) {
            throw new Error(`Token de Instagram inválido o expirado (${errMsg}). Por favor genera un nuevo token en Meta for Developers.`);
          }
          return false;
        }
        throw new Error(errMsg);
      }
      
      const resData = await response.json();
      if (resData && resData.data) {
        // Format Instagram posts
        const instagramPosts = resData.data
          .filter(item => item.media_type !== 'VIDEO' || item.thumbnail_url)
          .map(item => ({
            id: String(item.id),
            platform: 'instagram',
            image_url: item.media_type === 'VIDEO' ? item.thumbnail_url : item.media_url,
            post_url: item.permalink,
            caption: item.caption || 'Publicación de Instagram',
            date: item.timestamp ? item.timestamp.split('T')[0] : new Date().toISOString().split('T')[0],
            likes: Math.floor(Math.random() * 80) + 40,
            comments: Math.floor(Math.random() * 15) + 3,
            use_native_embed: false
          }));

        // Remove existing Instagram posts and keep other platforms (e.g. TikTok, Facebook)
        let updatedPosts = Array.isArray(currentPosts) ? [...currentPosts] : [];
        updatedPosts = updatedPosts.filter(p => p.platform !== 'instagram');
        updatedPosts = [...instagramPosts, ...updatedPosts];

        // Save to Supabase
        await handleSaveSettings('social_posts', updatedPosts);
        setSocialPosts(updatedPosts);

        // Update config sync date
        const updatedConfig = {
          ...currentCfg,
          last_sync: new Date().toISOString()
        };
        await handleSaveSettings('social_config', updatedConfig);
        setSocialConfig(updatedConfig);

        // Check if token needs refresh (every 30 days)
        const tokenDate = currentCfg.token_updated_at ? new Date(currentCfg.token_updated_at) : new Date();
        const daysDiff = (new Date() - tokenDate) / (1000 * 60 * 60 * 24);
        if (daysDiff > 30) {
          await refreshInstagramToken(token, updatedConfig);
        }
        
        return true;
      }
    } catch (e) {
      if (isManual) {
        console.error("Sincronización manual de Instagram falló:", e);
        throw e;
      } else {
        console.warn("Sincronización automática de Instagram omitida:", e.message);
        return false;
      }
    }
  };

  const handleSaveSocialConfig = async (e) => {
    e.preventDefault();
    try {
      const isNewToken = socialConfig.instagram_token !== socialForm.instagram_token;
      const updatedConfig = {
        ...socialConfig,
        instagram_token: socialForm.instagram_token || '',
        auto_sync: socialForm.auto_sync || false,
        token_invalid: isNewToken ? false : (socialConfig.token_invalid || false),
        token_updated_at: isNewToken ? new Date().toISOString() : (socialConfig.token_updated_at || new Date().toISOString())
      };
      
      await handleSaveSettings('social_config', updatedConfig);
      setSocialConfig(updatedConfig);

      if (window.Swal) {
        window.Swal.fire({
          title: 'Configuración Guardada',
          text: 'Se guardó la configuración de la API de Instagram. Iniciando sincronización de prueba...',
          icon: 'info',
          showConfirmButton: false,
          timer: 2000
        });
      }

      if (updatedConfig.instagram_token) {
        await syncInstagramPosts(updatedConfig.instagram_token, updatedConfig, socialPosts, true);
        if (window.Swal) {
          window.Swal.fire({
            title: '¡Sincronización Exitosa!',
            text: 'Tus publicaciones reales de Instagram se importaron automáticamente a tu tienda.',
            icon: 'success',
            confirmButtonColor: '#0f3d2e'
          });
        }
      }
    } catch (err) {
      if (window.Swal) {
        window.Swal.fire({
          title: 'Error de Sincronización',
          text: err.message || 'Verifica que tu Token de Acceso sea válido y no haya expirado.',
          icon: 'error',
          confirmButtonColor: '#0f3d2e'
        });
      } else {
        alert("Error de Sincronización: " + err.message);
      }
    }
  };

  const handlePublicSearchOrder = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    const query = publicSearchId.trim();
    if (!query) return;

    setPublicSearchLoading(true);
    setPublicSearchError('');
    setPublicOrderResult(null);

    let cleanId = query.toUpperCase();
    if (cleanId.startsWith('#KLR-')) {
      cleanId = cleanId.replace('#KLR-', '').trim();
    }

    try {
      // 1. First try by ID prefix
      let { data, error } = await supabase
        .from('orders')
        .select('*')
        .ilike('id', `${cleanId.toLowerCase()}%`)
        .limit(1);

      // 2. If not found, try searching by phone number (very helpful for Bolivian customers)
      const digitsOnly = query.replace(/\D/g, '');
      if ((!data || data.length === 0) && digitsOnly.length >= 7) {
        const { data: phoneData, error: phoneErr } = await supabase
          .from('orders')
          .select('*')
          .ilike('phone', `%${digitsOnly}%`)
          .order('created_at', { ascending: false })
          .limit(1);

        if (!phoneErr && phoneData && phoneData.length > 0) {
          data = phoneData;
        }
      }

      if (error) throw error;

      if (!data || data.length === 0) {
        setPublicSearchError('No encontramos ningún pedido con ese código o número de teléfono. Verifica los datos o escríbenos a WhatsApp para ayudarte.');
      } else {
        setPublicOrderResult(data[0]);
        setSelectedOrderForDetail(data[0]);
      }
    } catch (err) {
      console.error('Error buscando pedido:', err);
      setPublicSearchError('No se pudo completar la búsqueda en este momento. Por favor revisa tu conexión.');
    } finally {
      setPublicSearchLoading(false);
    }
  };

  const toggleOrderExpand = (orderId) => {
    setExpandedOrders(prev => ({
      ...prev,
      [orderId]: !prev[orderId]
    }));
  };

  const renderKlrOrderCard = (order) => {
    const formattedDate = new Date(order.created_at).toLocaleDateString('es-BO', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });

    let badgeClass = 'klr-badge-en-proceso';
    let statusLabel = 'En Proceso';
    if (order.status === 'Completado') {
      badgeClass = 'klr-badge-entregado';
      statusLabel = 'Entregado';
    } else if (order.status === 'En Camino') {
      badgeClass = 'klr-badge-en-camino';
      statusLabel = 'Enviado';
    } else if (order.status === 'Cancelado') {
      badgeClass = 'klr-badge-cancelado';
      statusLabel = 'Cancelado';
    }

    const itemsCount = order.items?.reduce((sum, it) => sum + (it.quantity || 1), 0) || 0;
    const orderCode = `#KLR-${order.id.substring(0, 8).toUpperCase()}`;

    // Grab up to 4 items for thumbnails strip
    const displayItems = order.items?.slice(0, 4) || [];
    const remainingCount = (order.items?.length || 0) - displayItems.length;

    return (
      <div key={order.id} className="klr-order-card animate-fade-in">
        {/* Card Header Row */}
        <div className="klr-card-header-row">
          <span className="klr-card-code-title">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-gold)" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
              <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
              <line x1="12" y1="22.08" x2="12" y2="12"></line>
            </svg>
            <span>{orderCode} - {statusLabel}</span>
          </span>
          <button 
            type="button" 
            className="klr-card-action-link"
            onClick={() => setSelectedOrderForDetail(order)}
          >
            <span>Ver Detalles</span>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: '4px' }}><polyline points="9 18 15 12 9 6"></polyline></svg>
          </button>
        </div>

        {/* Card Main Grid */}
        <div className="klr-card-main-grid">
          <div className="klr-card-info-col">
            <span className={`klr-status-badge ${badgeClass}`}>
              {statusLabel}
            </span>
            <span className="klr-card-date-txt">{formattedDate}</span>
          </div>

          <div className="klr-card-info-col" style={{ flexGrow: 1, padding: '0 8px' }}>
            <span className="klr-card-client-name">{order.customer_name || 'Cliente Kaldirev'}</span>
            <span className="klr-card-total-badge">
              <strong>Bs. {parseFloat(order.total_bs).toFixed(1)}</strong> / {itemsCount} {itemsCount === 1 ? 'artículo' : 'artículos'}
            </span>
          </div>
        </div>

        {/* Card Bottom Row: Ver Detalles button + WhatsApp + Product Thumbnails Strip */}
        <div className="klr-card-bottom-row">
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <button 
              type="button" 
              className="klr-btn-track klr-btn-details"
              onClick={() => setSelectedOrderForDetail(order)}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                <circle cx="12" cy="12" r="3"></circle>
              </svg>
              <span>Ver Detalles</span>
            </button>
            <a
              href={`https://wa.me/${config.whatsappNumber || '59163488086'}?text=${encodeURIComponent(`Hola Kaldirev Bolivia, consulto sobre el despacho de mi pedido ${orderCode}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="klr-btn-track"
              style={{ background: '#f0fdf4', color: '#166534', border: '1px solid #bbf7d0', padding: '7px 11px', borderRadius: '10px', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '0.8rem', fontWeight: 700 }}
              title="Consultar por WhatsApp"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="#25D366">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.504-5.714-1.466L0 24zm6.59-2.735c1.634.97 3.25 1.487 4.827 1.489 5.5.004 9.978-4.474 9.982-9.98.002-2.668-1.03-5.176-2.905-7.054C16.678 3.84 14.183 2.809 11.517 2.809c-5.503 0-9.98 4.478-9.985 9.984-.002 1.704.453 3.37 1.32 4.823L1.835 21.36l3.963-1.04.148.087-.299.16z"></path>
              </svg>
              <span>WhatsApp</span>
            </a>
          </div>

          <div className="klr-thumbnails-strip">
            {displayItems.map((item, idx) => (
              <div key={idx} className="klr-thumb-box" title={`${item.name} (${item.quantity}x)`}>
                <img src={getOrderItemThumbnail(item)} alt={getProductAlt(item.name)} loading="lazy" />
              </div>
            ))}
            {remainingCount > 0 && (
              <div className="klr-thumb-more" title={`${remainingCount} artículos más`}>
                +{remainingCount}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderKlrOrderDetailScreen = (order) => {
    const formattedDate = new Date(order.created_at).toLocaleDateString('es-BO', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    const orderCode = `#KLR-${order.id.substring(0, 8).toUpperCase()}`;

    // Tracker steps calculation
    let currentStep = 1;
    let statusBannerText = `Pedido ${orderCode} - En Proceso`;
    let statusBannerBg = 'linear-gradient(135deg, #0e3e2f 0%, #164e3f 100%)';

    if (order.status === 'Completado') {
      currentStep = 4;
      statusBannerText = `Pedido ${orderCode} - Entregado`;
      statusBannerBg = 'linear-gradient(135deg, #047857 0%, #065f46 100%)';
    } else if (order.status === 'En Camino') {
      currentStep = 3;
      statusBannerText = `Pedido ${orderCode} - Enviado`;
      statusBannerBg = 'linear-gradient(135deg, #1d4ed8 0%, #1e40af 100%)';
    } else if (order.status === 'Cancelado') {
      currentStep = 0;
      statusBannerText = `Pedido ${orderCode} - Cancelado`;
      statusBannerBg = 'linear-gradient(135deg, #b91c1c 0%, #991b1b 100%)';
    } else {
      currentStep = 2;
    }

    const itemsCount = order.items?.reduce((sum, it) => sum + (it.quantity || 1), 0) || 0;
    const trackingMsg = `Hola Kaldirev Bolivia, deseo consultar la entrega de mi pedido:\n- Código: ${orderCode}\n- Cliente: ${order.customer_name}\n- Total: Bs. ${parseFloat(order.total_bs).toFixed(1)}\n- Estado: ${order.status}`;
    const waUrl = `https://api.whatsapp.com/send?phone=${config.whatsappNumber || '59163488086'}&text=${encodeURIComponent(trackingMsg)}`;

    const handleCopyCode = () => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(orderCode);
        setCopiedCodeOrder(order.id);
        setTimeout(() => setCopiedCodeOrder(null), 2500);
      }
    };

    return (
      <div className="klr-detail-wrapper animate-fade-in">
        {/* Navigation Back Bar */}
        <div className="klr-detail-nav-bar">
          <button 
            type="button" 
            className="klr-back-btn"
            onClick={() => setSelectedOrderForDetail(null)}
            title="Volver a Mis Pedidos"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
          </button>
          <div>
            <span style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>Seguimiento en Bolivia</span>
            <h2 className="klr-detail-page-title">Pedido {orderCode} - Detalles</h2>
          </div>
        </div>

        {/* Status Header Banner */}
        <div className="klr-detail-status-banner" style={{ background: statusBannerBg }}>
          <span>{statusBannerText}</span>
          <span style={{ fontSize: '0.82rem', background: 'rgba(255,255,255,0.2)', padding: '4px 10px', borderRadius: '20px' }}>
            Bolivia
          </span>
        </div>

        {/* Desktop 2-Column Grid / Mobile Stack */}
        <div className="klr-detail-desktop-grid">
          
          {/* MAIN COLUMN: Tracker & Purchased Items */}
          <div className="klr-detail-desktop-main">
            {/* Vertical Delivery Tracker (Exact to Image 2) */}
            <div className="klr-vertical-tracker-card">
          <div className="klr-vertical-tracker">
            {/* Step 1: Pedido Realizado */}
            <div className={`klr-tracker-step ${currentStep >= 1 ? 'done' : ''}`}>
              <div className="klr-step-icon-col">
                <div className="klr-step-icon-circle">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
                <div className="klr-step-line"></div>
              </div>
              <div className="klr-step-content">
                <h4 className="klr-step-title">Pedido Realizado</h4>
                <p className="klr-step-desc">{formattedDate} • Registrado en el sistema</p>
              </div>
            </div>

            {/* Step 2: Pago Confirmado */}
            <div className={`klr-tracker-step ${currentStep >= 2 ? 'done' : ''}`}>
              <div className="klr-step-icon-col">
                <div className="klr-step-icon-circle">
                  {currentStep >= 2 ? (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                  ) : (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line></svg>
                  )}
                </div>
                <div className="klr-step-line"></div>
              </div>
              <div className="klr-step-content">
                <h4 className="klr-step-title">Pago Confirmado / Registrado</h4>
                <p className="klr-step-desc">
                  Método: <strong>{order.payment_method || 'Contraentrega'}</strong> (Efectivo o QR al recibir)
                </p>
              </div>
            </div>

            {/* Step 3: Pedido Preparado */}
            <div className={`klr-tracker-step ${currentStep >= 3 ? 'done' : (currentStep === 2 ? 'active' : '')}`}>
              <div className="klr-step-icon-col">
                <div className="klr-step-icon-circle">
                  {currentStep >= 3 ? (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                  ) : (
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
                  )}
                </div>
                <div className="klr-step-line"></div>
              </div>
              <div className="klr-step-content">
                <h4 className="klr-step-title">Pedido Preparado</h4>
                <p className="klr-step-desc">
                  Almacén Kaldirev: Empaque sellado con precintos de seguridad
                </p>
              </div>
            </div>

            {/* Step 4: Pedido Enviado / En Camino */}
            <div className={`klr-tracker-step ${currentStep >= 4 ? 'done' : (currentStep === 3 ? 'active' : '')}`}>
              <div className="klr-step-icon-col">
                <div className="klr-step-icon-circle">
                  {currentStep >= 4 ? (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                  ) : (
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>
                  )}
                </div>
                <div className="klr-step-line"></div>
              </div>
              <div className="klr-step-content">
                <h4 className="klr-step-title">
                  {currentStep === 3 ? 'Pedido Enviado (En Camino)' : 'Pedido Enviado'}
                </h4>
                <p className="klr-step-desc">
                  {currentStep >= 3 
                    ? `En ruta con Repartidor / Courier hacia tu dirección`
                    : `Programando ruta de despacho`}
                </p>
              </div>
            </div>

            {/* Step 5: Entregado */}
            <div className={`klr-tracker-step ${currentStep >= 4 ? 'done' : ''}`}>
              <div className="klr-step-icon-col">
                <div className="klr-step-icon-circle">
                  {currentStep >= 4 ? (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                  ) : (
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"></path><line x1="4" y1="22" x2="4" y2="15"></line></svg>
                  )}
                </div>
              </div>
              <div className="klr-step-content">
                <h4 className="klr-step-title">Pedido Entregado</h4>
                <p className="klr-step-desc">
                  {currentStep >= 4 
                    ? '¡Paquete entregado con éxito en mano! Que disfrutes tus productos.'
                    : 'Confirmación al momento de la entrega.'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Resumen de Artículos (Exact to Image 2) */}
        <div className="klr-detail-items-card">
          <div className="klr-detail-items-header">
            <span>Resumen de Artículos ({itemsCount})</span>
            <span style={{ fontSize: '0.8rem', color: '#64748b' }}>{order.items?.length || 0} artículos</span>
          </div>

          <div className="klr-detail-items-list">
            {order.items?.map((item, idx) => (
              <div key={idx} className="klr-detail-item-row">
                <div className="klr-detail-item-left">
                  <div className="klr-detail-item-thumb">
                    <img src={getOrderItemThumbnail(item)} alt={getProductAlt(item.name)} loading="lazy" />
                  </div>
                  <div>
                    <div className="klr-detail-item-title">{item.name}</div>
                    <div className="klr-detail-item-qty">Cantidad: {item.quantity}x</div>
                  </div>
                </div>
                <div className="klr-detail-item-price">
                  Bs. {(item.price * item.quantity).toFixed(1)}
                </div>
              </div>
            ))}
          </div>

          {/* Financial breakdown at bottom */}
          <div className="klr-detail-totals-box">
            <div className="klr-totals-line">
              <span>Subtotal:</span>
              <span>Bs. {parseFloat(order.total_bs).toFixed(1)}</span>
            </div>
            <div className="klr-totals-line">
              <span>Envío:</span>
              <span style={{ color: '#16a34a', fontWeight: 'bold' }}>Gratis (o Contraentrega)</span>
            </div>
            <div className="klr-totals-final">
              <span>Total a Pagar:</span>
              <span>Bs. {parseFloat(order.total_bs).toFixed(1)}</span>
            </div>
          </div>
        </div>

          </div>

          {/* SIDEBAR COLUMN: Shipping & WhatsApp Tracking */}
          <div className="klr-detail-desktop-sidebar">
            {/* Información del Cliente y Dirección de Envío */}
            <div className="klr-info-grid">
          <div className="klr-info-card">
            <div className="klr-info-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--primary-green)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
              <span>Información del Cliente</span>
            </div>
            <p className="klr-info-text">
              <strong>{order.customer_name}</strong><br />
              Teléfono: {order.phone}<br />
              {order.city && `Ciudad: ${order.city}`}
            </p>
          </div>

          <div className="klr-info-card">
            <div className="klr-info-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--primary-green)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
              <span>Dirección de Envío</span>
            </div>
            <p className="klr-info-text">
              {order.address || 'Coordinar entrega directa'}<br />
              {order.city || 'Santa Cruz'}, Bolivia<br />
              <span style={{ fontSize: '0.78rem', color: '#64748b' }}>Método: Entrega a Domicilio</span>
            </p>
          </div>
        </div>

        {/* Bottom Actions Bar (WhatsApp + Copy Code) */}
        <div className="klr-detail-actions-bar">
          <a 
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="klr-btn-wa-action"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.249 8.477 3.517 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.5-5.739-1.446L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.451 5.436 0 9.86-4.42 9.864-9.856.002-2.63-1.023-5.101-2.887-6.967C16.38 1.916 13.91 1.012 11.285 1.012 5.848 1.012 1.425 5.435 1.422 10.873c-.001 1.5.399 2.969 1.157 4.298l-.997 3.642 3.73-.978c-.001.002-.001.002-.001.002zm12.338-7.989c-.334-.168-1.977-.975-2.28-1.087-.302-.111-.522-.168-.742.168-.22.33-.852 1.079-1.044 1.302-.192.223-.385.253-.718.084-.334-.168-1.409-.52-2.684-1.657-1.002-.894-1.677-2.002-1.874-2.337-.197-.335-.021-.516.146-.682.151-.15.334-.385.501-.58.167-.192.222-.334.334-.56.111-.223.056-.417-.028-.585-.084-.168-.742-1.787-1.016-2.45-.269-.65-.539-.562-.742-.573-.191-.01-.41-.01-.628-.01-.22 0-.577.082-.88.411-.303.33-1.154 1.128-1.154 2.75 0 1.622 1.18 3.19 1.346 3.414.167.223 2.323 3.548 5.626 4.974.786.34 1.398.543 1.877.697.79.25 1.509.215 2.078.13.633-.095 1.977-.807 2.254-1.59.277-.783.277-1.456.195-1.59-.082-.134-.302-.253-.633-.421z"/>
            </svg>
            <span>Seguir Envío por WhatsApp</span>
          </a>

          <button 
            type="button" 
            className="klr-copy-code-btn"
            onClick={handleCopyCode}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
              {copiedCodeOrder === order.id ? (
                <>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                  <span>¡Copiado!</span>
                </>
              ) : (
                orderCode
              )}
            </span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
          </button>
        </div>
      </div>
    </div>
  </div>
);
  };

  const renderSingleOrderDetails = (order) => {
    return renderKlrOrderDetailScreen(order);
  };

  const renderOrderCard = (order) => {
    return renderKlrOrderCard(order);
  };

  // Order status modification
  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      if (newStatus === 'Completado') {
        const { data: order, error: fetchErr } = await supabase
          .from('orders')
          .select('*')
          .eq('id', orderId)
          .maybeSingle();

        if (fetchErr) throw fetchErr;

        if (order && order.user_id && order.points_earned > 0 && !order.points_credited) {
          const { data: userProfile, error: profileErr } = await supabase
            .from('profiles')
            .select('points')
            .eq('id', order.user_id)
            .maybeSingle();

          if (profileErr) throw profileErr;

          const currentPoints = userProfile?.points || 0;
          const newPointsTotal = currentPoints + order.points_earned;

          const { error: updateProfileErr } = await supabase
            .from('profiles')
            .update({ points: newPointsTotal })
            .eq('id', order.user_id);

          if (updateProfileErr) throw updateProfileErr;

          const { error: txErr } = await supabase
            .from('point_transactions')
            .insert([{
              user_id: order.user_id,
              order_id: orderId,
              points: order.points_earned,
              description: `Puntos acreditados por compra del pedido #${orderId.substring(0, 8).toUpperCase()}`
            }]);

          if (txErr) console.warn("Error registering point transaction:", txErr);

          const { error: updateOrderErr } = await supabase
            .from('orders')
            .update({ status: newStatus, points_credited: true })
            .eq('id', orderId);

          if (updateOrderErr) throw updateOrderErr;
        } else {
          const { error } = await supabase
            .from('orders')
            .update({ status: newStatus })
            .eq('id', orderId);
          if (error) throw error;
        }
      } else {
        const { error } = await supabase
          .from('orders')
          .update({ status: newStatus })
          .eq('id', orderId);
        if (error) throw error;
      }
      fetchOrders();
    } catch (err) {
      alert("Error al actualizar estado: " + err.message);
    }
  };

  // Deduct stock levels for items ordered
  const deductStockObj = async (branchId, itemsList) => {
    try {
      for (const item of itemsList) {
        const itemType = item.cartItemType || item.type || 'combo';
        
        if (itemType === 'product') {
          const { data: currentStockObj } = await supabase
            .from('product_stock')
            .select('stock')
            .eq('product_id', item.id)
            .eq('branch_id', branchId)
            .maybeSingle();
            
          if (currentStockObj) {
            const newStock = Math.max(0, currentStockObj.stock - item.quantity);
            await supabase
              .from('product_stock')
              .update({ stock: newStock })
              .eq('product_id', item.id)
              .eq('branch_id', branchId);
          }
        } else {
          const linked = comboProducts.filter(cp => cp.combo_id === item.id);
          for (const cp of linked) {
            const qtyToDeduct = cp.quantity * item.quantity;
            const { data: currentStockObj } = await supabase
              .from('product_stock')
              .select('stock')
              .eq('product_id', cp.product_id)
              .eq('branch_id', branchId)
              .maybeSingle();
              
            if (currentStockObj) {
              const newStock = Math.max(0, currentStockObj.stock - qtyToDeduct);
              await supabase
                .from('product_stock')
                .update({ stock: newStock })
                .eq('product_id', cp.product_id)
                .eq('branch_id', branchId);
            }
          }
        }
      }
      setProductStocks(prev => {
        let updatedStocks = [...prev];
        for (const item of itemsList) {
          const itemType = item.cartItemType || item.type || 'combo';
          if (itemType === 'product') {
            updatedStocks = updatedStocks.map(s => {
              if (s.product_id === item.id && s.branch_id === branchId) {
                return { ...s, stock: Math.max(0, s.stock - item.quantity) };
              }
              return s;
            });
          } else {
            const linked = comboProducts.filter(cp => cp.combo_id === item.id);
            for (const cp of linked) {
              const qtyToDeduct = cp.quantity * item.quantity;
              updatedStocks = updatedStocks.map(s => {
                if (s.product_id === cp.product_id && s.branch_id === branchId) {
                  return { ...s, stock: Math.max(0, s.stock - qtyToDeduct) };
                }
                return s;
              });
            }
          }
        }
        return updatedStocks;
      });
      fetchStoreData();
    } catch (err) {
      console.error("Error deducting stock:", err);
    }
  };

  // Confirma el pago por QR Simple y abre WhatsApp para adjuntar comprobante
  const handleConfirmQrTransfer = async () => {
    if (!qrModalOrder) return;
    try {
      // 1. Update QR payment status in database
      const { error: updateErr } = await supabase
        .from('orders')
        .update({ qr_payment_status: 'Comprobante Enviado' })
        .eq('id', qrModalOrder.id);
      
      if (updateErr) throw updateErr;

      // 2. Deduct stock for selected branch
      const branchId = qrModalOrder.branch_id || (selectedBranch ? selectedBranch.id : 1);
      await deductStockObj(branchId, qrModalOrder.items);

      // 3. Close QR Modal
      setIsQrModalOpen(false);
      
      window.Swal.fire({
        title: '¡Comprobante Listo para Enviar! 📲',
        text: 'Se abrirá WhatsApp para que adjuntes la captura de tu transferencia. Despacharemos tu pedido de inmediato.',
        icon: 'success',
        confirmButtonColor: 'var(--primary-green)'
      }).then(() => {
        // 4. Open WhatsApp to send receipt details
        const itemsText = qrModalOrder.items.map(item => 
          `• *${item.quantity}x ${item.name}* - Bs. ${(item.price * item.quantity).toFixed(1)}`
        ).join("\n");

        const subtotal = qrModalOrder.total_bs - qrModalOrder.shipping_cost;
        const message = `*¡HOLA KALDIREV BOLIVIA!* 🚀 Acabo de realizar mi pago mediante Transferencia / QR Simple:

*ESTADO:* *[COMPROBANTE ADJUNTO EN ESTE CHAT]* 📄
*ID PEDIDO:* #${qrModalOrder.id.substring(0, 8).toUpperCase()}

*DETALLE DEL PEDIDO:*
${itemsText}

*Subtotal:* Bs. ${subtotal.toFixed(1)}
*Costo de Envío (${qrModalOrder.delivery_method}):* Bs. ${parseFloat(qrModalOrder.shipping_cost).toFixed(1)}
*TOTAL TRANSFERIDO:* *Bs. ${parseFloat(qrModalOrder.total_bs).toFixed(1)}*

*DATOS DE ENTREGA:*
- *Almacén:* ${branches.find(b => b.id === branchId)?.name || 'Santa Cruz'}
- *Nombre:* ${qrModalOrder.customer_name}
- *Teléfono:* ${qrModalOrder.phone}
- *Dirección:* ${qrModalOrder.address}
- *Ciudad/Destino:* ${qrModalOrder.city}
${qrModalOrder.gps_coordinates ? `- *Ubicación GPS:* ${qrModalOrder.gps_coordinates}\n` : ''}- *Método de Pago:* *QR Simple / Transferencia Bancaria*

Adjunto el comprobante a continuación para que procedan con el empaque y despacho. ¡Muchas gracias!`;

        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://api.whatsapp.com/send?phone=${config.whatsappNumber}&text=${encodedMessage}`;
        window.open(whatsappUrl, '_blank');

        // Reset states
        setCart([]);
        setIsCheckingOut(false);
        setQrModalOrder(null);
        setShowSuccessModal(true);
      });

    } catch (err) {
      alert("Error al registrar confirmación: " + err.message);
    }
  };

  const handleSimulateQrSuccess = handleConfirmQrTransfer;

  // Save Order in Supabase & Redirect to WhatsApp directly
  const handleDirectWhatsAppCheckout = async () => {
    if (cart.length === 0) return;
    
    setIsSubmittingOrder(true);
    const subtotal = getCartTotal();
    const isDist = false;
    const totalPoints = 0;

    try {
      // 1. Deduct Stock immediately from default branch (Santa Cruz)
      await deductStockObj(1, cart);

      // 2. Prepare payload for database registry
      const orderPayload = {
        customer_name: profile?.full_name || user?.email || "Cliente de WhatsApp",
        phone: profile?.phone || "Coordinar por WhatsApp",
        address: profile?.address || "Coordinar por WhatsApp",
        city: profile?.city || "Coordinar por WhatsApp",
        payment_method: "WhatsApp",
        total_bs: parseFloat(subtotal),
        items: cart.map(item => {
          const { price: itemPrice } = getEffectivePriceAndPoints(item, profile?.role);
          return {
            id: item.id,
            name: item.name,
            price: itemPrice,
            quantity: item.quantity
          };
        }),
        user_id: user?.id || null,
        branch_id: 1, // Default main branch
        shipping_cost: 0,
        delivery_method: "WhatsApp",
        gps_coordinates: formData.gpsCoordinates || null,
        qr_payment_status: "No Aplica",
        tracking_id: null,
        points_earned: totalPoints,
        points_credited: false
      };

      // 3. Insert order in Supabase so user can see it in "Mis Pedidos" and Admin dashboard
      const { data: orderData, error: orderErr } = await supabase
        .from('orders')
        .insert([orderPayload])
        .select();

      if (orderErr) throw orderErr;

      // 4. Construct pre-filled WhatsApp message (Sin formularios invasivos, directo y listo para Yango / Delivery)
      const itemsText = cart.map(item => {
        const { price: itemPrice } = getEffectivePriceAndPoints(item, profile?.role);
        return `• *${item.quantity}x ${item.name}* - Bs. ${(itemPrice * item.quantity).toFixed(1)}`;
      }).join("\n");

      const message = `¡Hola Kaldirev Bolivia! 👋 Deseo realizar este pedido de mi carrito:

${itemsText}

💰 *Total a Pagar: Bs. ${subtotal.toFixed(1)}*
📦 *Empaque sellado de seguridad Kaldirev*

📍 *Aquí les paso mi ubicación por este chat para coordinar el envío (Yango / Delivery) y pago contraentrega en mi puerta.*`;

      const encodedMessage = encodeURIComponent(message);
      const whatsappUrl = `https://api.whatsapp.com/send?phone=${config.whatsappNumber || '59163488086'}&text=${encodedMessage}`;

      // 5. Open WhatsApp in a new tab
      window.open(whatsappUrl, '_blank');

      // 6. Reset cart and view
      setCart([]);
      setIsCheckingOut(false);
      setShowSuccessModal(true);

    } catch (err) {
      console.error("Direct WhatsApp checkout failed:", err);
      alert("Hubo un problema al procesar su pedido en la base de datos. De todas formas lo coordinaremos por WhatsApp.");
      const itemsText = cart.map(item => `• *${item.quantity}x ${item.name}*`).join("\n");
      window.open(`https://api.whatsapp.com/send?phone=${config.whatsappNumber}&text=${encodeURIComponent("Deseo ordenar:\n" + itemsText)}`, '_blank');
    } finally {
      setIsSubmittingOrder(false);
    }
  };

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      window.Swal.fire({
        title: 'Geolocalización no soportada',
        text: 'Tu navegador o dispositivo no soporta la geolocalización directa.',
        icon: 'error',
        confirmButtonColor: 'var(--primary-green)'
      });
      return;
    }
    
    window.Swal.fire({
      title: 'Obteniendo ubicación...',
      text: 'Por favor, permite el acceso a tu ubicación exacta para garantizar que el delivery llegue sin errores a tu puerta.',
      allowOutsideClick: false,
      didOpen: () => {
        window.Swal.showLoading();
      }
    });

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude, accuracy } = position.coords;
        const mapsLink = `https://www.google.com/maps?q=${latitude},${longitude}`;
        
        setFormData(prev => ({ 
          ...prev, 
          gpsCoordinates: mapsLink,
          address: prev.address ? prev.address : "📍 Dirección vía Ubicación GPS (Entregar en este punto exacto)"
        }));

        window.Swal.fire({
          title: '📍 ¡Ubicación Obtenida!',
          text: `Coordenadas GPS registradas con alta precisión (precisión: ±${Math.round(accuracy)} metros).`,
          icon: 'success',
          confirmButtonColor: 'var(--primary-green)'
        });
      },
      (error) => {
        console.error("Geolocation error:", error);
        let msg = "No pudimos obtener tu ubicación. Por favor, asegúrate de activar el GPS en tu teléfono y dar permisos.";
        if (error.code === error.PERMISSION_DENIED) {
          msg = "Permiso de ubicación denegado. Habilita los permisos de ubicación para esta página en la configuración de tu navegador.";
        } else if (error.code === error.TIMEOUT) {
          msg = "La solicitud de GPS expiró. Por favor, inténtalo nuevamente.";
        }
        window.Swal.fire({
          title: 'Error de Ubicación',
          text: msg,
          icon: 'error',
          confirmButtonColor: 'var(--primary-green)'
        });
      },
      { 
        enableHighAccuracy: true, 
        timeout: 20000, 
        maximumAge: 0 
      }
    );
  };

  // Synchronize city selection with the active branch (Added by Antigravity)
  const handleCityChange = (cityName) => {
    setFormData(prev => ({ 
      ...prev, 
      city: cityName,
      deliveryMethod: cityName.toLowerCase().includes('santa cruz') ? 'Local (Yango)' : 'Envíos Nacionales'
    }));
    const matchingBranch = branches.find(b => b.name.toLowerCase().includes(cityName.toLowerCase()));
    if (matchingBranch) {
      setSelectedBranch(matchingBranch);
    }
  };

  // Handle detailed interactive checkout submission (Added by Antigravity)
  const handleCreateOrderCheckout = async (e) => {
    if (e) e.preventDefault();
    if (cart.length === 0) return;

    if (!formData.name || !formData.name.trim() || !formData.phone || !formData.phone.trim() || !formData.address || !formData.address.trim()) {
      window.Swal.fire({
        title: 'Campos Incompletos',
        text: 'Por favor, complete todos los campos obligatorios (*)',
        icon: 'warning',
        confirmButtonColor: 'var(--primary-green)'
      });
      return;
    }

    const outOfStockItems = getOutOfStockItemsForCity(formData.city);
    // Si la sucursal local tiene poco stock, se garantiza el despacho desde el Almacén Central sin frustrar la compra del cliente
    if (outOfStockItems.length > 0) {
      console.warn("Stock local bajo en sucursal. Despachando pedido vía Almacén Central:", outOfStockItems);
    }

    setIsSubmittingOrder(true);
    const selectedBranchObj = branches.find(b => b.name.toLowerCase().includes(formData.city.toLowerCase())) || branches[0];
    const shippingCost = getShippingCost(formData.city);
    const subtotal = getCartTotal();
    const totalOrderAmount = subtotal + shippingCost;

    try {
      // 1. Deduct Stock immediately from selected branch (if not paying via QR, which deducts on webhook confirmation)
      if (formData.paymentMethod !== 'Pago QR Directo') {
        await deductStockObj(selectedBranchObj.id, cart);
      }

      // 2. Prepare order payload
      const isDist = false;
      const totalPoints = 0;

      const orderPayload = {
        customer_name: formData.name,
        phone: formData.phone,
        address: formData.address,
        city: formData.city,
        payment_method: formData.paymentMethod,
        total_bs: parseFloat(totalOrderAmount),
        items: cart.map(item => {
          const { price: itemPrice } = getEffectivePriceAndPoints(item, profile?.role);
          return {
            id: item.id,
            name: item.name,
            price: itemPrice,
            quantity: item.quantity
          };
        }),
        user_id: user?.id || null,
        branch_id: selectedBranchObj.id,
        shipping_cost: parseFloat(shippingCost),
        delivery_method: formData.deliveryMethod,
        gps_coordinates: formData.gpsCoordinates || null,
        qr_payment_status: formData.paymentMethod === 'Pago QR Directo' ? 'Pendiente' : 'No Aplica',
        tracking_id: null,
        points_earned: totalPoints,
        points_credited: false
      };

      // 3. Insert order in Supabase
      const { data: orderData, error: orderErr } = await supabase
        .from('orders')
        .insert([orderPayload])
        .select()
        .single();

      if (orderErr) throw orderErr;

      // Save recent order ID locally for guest & user instant tracking
      try {
        const recent = JSON.parse(localStorage.getItem('kaldirev_recent_orders') || '[]');
        const updated = [orderData.id, ...recent.filter(id => id !== orderData.id)].slice(0, 15);
        localStorage.setItem('kaldirev_recent_orders', JSON.stringify(updated));
      } catch (e) {
        console.warn("Could not save recent order to localStorage", e);
      }

      // 4. Handle QR Payment flow
      if (formData.paymentMethod === 'Pago QR Directo') {
        setQrModalOrder(orderData);
        setIsQrModalOpen(true);
        setIsCartOpen(false); // Close cart drawer
        setQrTimer(300); // 5 min timer
        setIsSubmittingOrder(false);
        fetchUserOrders(user ? user.id : null);
        return;
      }

      // 5. Normal checkout (Contraentrega or Transferencia) -> WhatsApp Redirect
      const itemsText = cart.map(item => {
        const { price: itemPrice } = getEffectivePriceAndPoints(item, profile?.role);
        return `• *${item.quantity}x ${item.name}* - Bs. ${(itemPrice * item.quantity).toFixed(1)}`;
      }).join("\n");

      let gpsLines = '';
      if (formData.gpsCoordinates) {
        gpsLines += `- *Ubicación GPS (Link):* ${formData.gpsCoordinates}\n`;
        const coordsMatch = formData.gpsCoordinates.match(/q=(-?\d+\.\d+),(-?\d+\.\d+)/);
        if (coordsMatch) {
          const lat = coordsMatch[1];
          const lon = coordsMatch[2];
          gpsLines += `- *Solicitar Envío (Yango):* https://yango.go.link/route?end-lat=${lat}&end-lon=${lon}\n`;
        }
      }

      const message = `*¡HOLA KALDIREV BOLIVIA!* 🚀 Deseo confirmar mi pedido de combos:

*DETALLE DEL PEDIDO:*
${itemsText}

*Subtotal:* Bs. ${subtotal.toFixed(1)}
*Costo de Envío (${formData.deliveryMethod}):* Bs. ${shippingCost.toFixed(1)}
*TOTAL A PAGAR:* *Bs. ${totalOrderAmount.toFixed(1)}*
_(Envío en bolsa Kraft eco-amigable con termosellado manual de seguridad)_

*MIS DATOS DE DESPACHO:*
- *Nombre Completo:* ${formData.name}
- *Teléfono / WhatsApp:* ${formData.phone}
- *Ciudad de Entrega:* ${formData.city}
- *Dirección de Entrega:* ${formData.address}
${gpsLines}- *Método de Pago:* *${formData.paymentMethod}*

Por favor, confírmenme el despacho y el horario aproximado de entrega. ¡Muchas gracias!`;

      const encodedMessage = encodeURIComponent(message);
      const whatsappUrl = `https://api.whatsapp.com/send?phone=${config.whatsappNumber}&text=${encodedMessage}`;

      // Open WhatsApp
      window.open(whatsappUrl, '_blank');

      // Reset cart and checkout states
      setCart([]);
      setIsCheckingOut(false);
      setShowSuccessModal(true);

      // Refresh orders history
      fetchUserOrders(user ? user.id : null);

    } catch (err) {
      console.error("Order creation failed:", err);
      window.Swal.fire({
        title: 'Error al registrar pedido',
        text: 'Hubo un inconveniente al registrar su pedido en la base de datos: ' + err.message,
        icon: 'error',
        confirmButtonColor: 'var(--primary-green)'
      });
    } finally {
      setIsSubmittingOrder(false);
    }
  };

  const confirmOrderSuccess = () => {
    setShowSuccessModal(false);
    setCart([]);
    setIsCheckingOut(false);
  };

  // Share combo link copy function
  const handleShareCombo = (combo) => {
    const itemType = combo.type || 'combo';
    const cleanOrigin = window.location.href.split('#')[0].split('?')[0];
    const shareLink = `${cleanOrigin}#${itemType}-${combo.id}`;
    const shareText = `*${combo.name}* en Kaldirev Bolivia: ${combo.tagline}. Precio: Bs. ${parseFloat(combo.price_bs).toFixed(1)}. Detalle aquí: ${shareLink}`;
    
    navigator.clipboard.writeText(shareText).then(() => {
      setShareSuccess(true);
      setTimeout(() => setShareSuccess(false), 1800);
    });
  };

  const toggleFaq = (index) => {
    setActiveFaqIndex(activeFaqIndex === index ? null : index);
  };

  // Open details view
  const openComboDetails = (item, type = 'combo') => {
    const detailsObj = { ...item, type };
    
    if (type === 'product') {
      const imgs = productImages.filter(img => String(img.product_id) === String(item.id)).sort((a,b) => a.position - b.position);
      if (imgs.length > 0) {
        detailsObj.image_url = imgs.map(img => img.url).join(',');
      } else {
        detailsObj.image_url = item.image_url || '';
      }
    } else {
      let comboImageUrl = item.image_url || '';
      
      // Only fallback to linked products' images if the combo has no images of its own
      if (!comboImageUrl) {
        const comboImgList = [];
        const linked = comboProducts.filter(cp => String(cp.combo_id) === String(item.id));
        for (const cp of linked) {
          const prodImgs = productImages.filter(img => String(img.product_id) === String(cp.product_id)).sort((a,b) => a.position - b.position);
          prodImgs.forEach(img => {
            if (!comboImgList.includes(img.url)) {
              comboImgList.push(img.url);
            }
          });
        }
        comboImageUrl = comboImgList.join(',');
      }
      
      detailsObj.image_url = comboImageUrl;
      
      // Add helper values for render compatibility
      detailsObj.bullets = detailsObj.bullets || [
        "Ahorra al comprar este paquete combinado",
        "Empacado al vacío con sellos de seguridad oficiales",
        "Distribución y garantía oficial Tiens Bolivia"
      ];
      detailsObj.dosage = detailsObj.dosage || "Consultar dosis individual detallada de cada producto incluido en el pack.";
      detailsObj.package_detail = detailsObj.package_detail || "Empacado en bolsa doypack kraft original sellada térmicamente con sello de seguridad Kaldirev.";
      detailsObj.category = detailsObj.category || "Combo Especial";
    }
    
    setSelectedCombo(detailsObj);
    setActiveImageIndex(0);
    setView("details");
    // Update hash to support sharing and back-button behavior
    const targetHash = `#${type}-${item.id}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeComboDetails = () => {
    setView("catalog");
    setSelectedCombo(null);
    window.location.hash = "#catalog";
  };

  // Helper for cross-sell bundles (Frequently Bought Together)
  const getComplementaryProduct = (currentItem) => {
    if (!products || products.length === 0 || !currentItem) return null;
    const currentId = String(currentItem.id);
    const others = products.filter(p => String(p.id) !== currentId);
    if (others.length === 0) return null;
    const itemName = (currentItem.name || '').toLowerCase();
    if (itemName.includes('café') || itemName.includes('cafe') || itemName.includes('cordy')) {
      const match = others.find(p => p.name?.toLowerCase().includes('calcio'));
      if (match) return match;
    }
    if (itemName.includes('calcio')) {
      const match = others.find(p => p.name?.toLowerCase().includes('café') || p.name?.toLowerCase().includes('cafe') || p.name?.toLowerCase().includes('cordy'));
      if (match) return match;
    }
    if (itemName.includes('té') || itemName.includes('te')) {
      const match = others.find(p => p.name?.toLowerCase().includes('chitosan') || p.name?.toLowerCase().includes('espirulina') || p.name?.toLowerCase().includes('cordy'));
      if (match) return match;
    }
    return others[0];
  };

  // Categories and filtering
  const categories = ["Todos", ...categoriesList.map(c => c.name)];
  
  // Filtered products list
  const filteredProducts = products.filter(p => {
    const cat = categoriesList.find(c => c.id === p.category_id);
    const categoryName = cat ? cat.name : "";
    const normalizeCat = (s) => (s || '').toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
    const matchesCategory = activeCategory === "Todos" || normalizeCat(categoryName) === normalizeCat(activeCategory);
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          p.bullets.some(b => b.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  // Filtered combos list
  const filteredCombos = combos.filter(c => {
    const linked = comboProducts.filter(cp => cp.combo_id === c.id);
    const comboProductCategories = linked.map(cp => {
      const p = products.find(prod => prod.id === cp.product_id);
      if (!p) return "";
      const cat = categoriesList.find(catObj => catObj.id === p.category_id);
      return cat ? cat.name : "";
    }).filter(Boolean);
    
    const normalizeCat = (s) => (s || '').toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
      const matchesCategory = activeCategory === "Todos" || 
                              comboProductCategories.some(cat => normalizeCat(cat) === normalizeCat(activeCategory)) ||
                              (c.category && normalizeCat(c.category) === normalizeCat(activeCategory));
    const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          c.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Stable lists of featured and standard combos (Removed random shuffling to keep cards static)
  const pinnedCombos = useMemo(() => {
    const items = combos.filter(c => c.pinned);
    // Filter by category
    return items.filter(c => {
      const linked = comboProducts.filter(cp => cp.combo_id === c.id);
      const comboProductCategories = linked.map(cp => {
        const p = products.find(prod => prod.id === cp.product_id);
        if (!p) return "";
        const cat = categoriesList.find(catObj => catObj.id === p.category_id);
        return cat ? cat.name : "";
      }).filter(Boolean);
      
      const normalizeCat = (s) => (s || '').toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
      const matchesCategory = activeCategory === "Todos" || 
                              comboProductCategories.some(cat => normalizeCat(cat) === normalizeCat(activeCategory)) ||
                              (c.category && normalizeCat(c.category) === normalizeCat(activeCategory));
      const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            c.description.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [combos, comboProducts, products, categoriesList, activeCategory, searchTerm]);

  const otherCombos = useMemo(() => {
    const items = combos.filter(c => !c.pinned);
    // Filter by category
    return items.filter(c => {
      const linked = comboProducts.filter(cp => cp.combo_id === c.id);
      const comboProductCategories = linked.map(cp => {
        const p = products.find(prod => prod.id === cp.product_id);
        if (!p) return "";
        const cat = categoriesList.find(catObj => catObj.id === p.category_id);
        return cat ? cat.name : "";
      }).filter(Boolean);
      
      const normalizeCat = (s) => (s || '').toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
      const matchesCategory = activeCategory === "Todos" || 
                              comboProductCategories.some(cat => normalizeCat(cat) === normalizeCat(activeCategory)) ||
                              (c.category && normalizeCat(c.category) === normalizeCat(activeCategory));
      const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            c.description.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [combos, comboProducts, products, categoriesList, activeCategory, searchTerm]);

  // Filter orders for Admin display
  const filteredOrders = orders.filter(o => {
    if (orderFilterStatus === "Todos") return true;
    return o.status === orderFilterStatus;
  });

  // Calculations for stats card
  const getTotalSales = () => {
    return orders
      .filter(o => o.status === "Completado")
      .reduce((acc, curr) => acc + parseFloat(curr.total_bs), 0)
      .toFixed(1);
  };

  const getPendingOrdersCount = () => {
    return orders.filter(o => o.status === "Pendiente").length;
  };

  const getCompletedOrdersCount = () => {
    return orders.filter(o => o.status === "Completado").length;
  };

  const getCancelledOrdersCount = () => {
    return orders.filter(o => o.status === "Cancelado").length;
  };

  const getAverageOrderValue = () => {
    const completed = orders.filter(o => o.status === "Completado");
    if (completed.length === 0) return "0.0";
    const total = completed.reduce((acc, curr) => acc + parseFloat(curr.total_bs), 0);
    return (total / completed.length).toFixed(1);
  };

  const getLowStockAlerts = () => {
    const alerts = [];
    productStocks.forEach(stockItem => {
      if (stockItem.stock <= 5) {
        const product = products.find(p => p.id === stockItem.product_id);
        const branch = (branches || []).find(b => b.id === stockItem.branch_id);
        if (product && branch) {
          alerts.push({
            id: `${stockItem.product_id}-${stockItem.branch_id}`,
            productName: product.name,
            branchName: branch.name,
            stock: stockItem.stock
          });
        }
      }
    });
    return alerts;
  };

  const getTopProductsData = () => {
    const counts = {};
    orders.forEach(o => {
      if (o.status === "Completado" && o.items && Array.isArray(o.items)) {
        o.items.forEach(item => {
          const name = item.name || `Pack ${item.id}`;
          counts[name] = (counts[name] || 0) + (parseInt(item.quantity) || 0);
        });
      }
    });
    return Object.entries(counts)
      .map(([name, qty]) => ({ name, qty }))
      .sort((a, b) => b.qty - a.qty)
      .slice(0, 5);
  };

  const getCategorySalesData = () => {
    const sales = {};
    orders.forEach(o => {
      if (o.status === "Completado" && o.items && Array.isArray(o.items)) {
        o.items.forEach(item => {
          const product = combos.find(c => c.id === item.id);
          const category = product ? product.category : "General";
          const itemTotal = (parseFloat(item.price) || 0) * (parseInt(item.quantity) || 0);
          sales[category] = (sales[category] || 0) + itemTotal;
        });
      }
    });
    const total = Object.values(sales).reduce((acc, curr) => acc + curr, 0) || 1;
    return Object.entries(sales)
      .map(([category, amount]) => ({
        category,
        amount,
        percentage: ((amount / total) * 100).toFixed(0)
      }))
      .sort((a, b) => b.amount - a.amount);
  };

  const getBranchSalesData = () => {
    const sales = {};
    orders.forEach(o => {
      if (o.status === "Completado") {
        const city = o.city || "No especificada";
        sales[city] = (sales[city] || 0) + (parseFloat(o.total_bs) || 0);
      }
    });
    return Object.entries(sales)
      .map(([city, amount]) => ({ city, amount }))
      .sort((a, b) => b.amount - a.amount);
  };

  const getRevenueOverTime = () => {
    const salesByDate = {};
    const dateKeys = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = d.toLocaleDateString('es-ES', { month: 'short', day: 'numeric' });
      dateKeys.push(key);
      salesByDate[key] = 0;
    }
    
    orders.forEach(o => {
      if (o.status === "Completado") {
        const orderDate = new Date(o.created_at);
        const key = orderDate.toLocaleDateString('es-ES', { month: 'short', day: 'numeric' });
        if (key in salesByDate) {
          salesByDate[key] += parseFloat(o.total_bs) || 0;
        }
      }
    });
    
    return dateKeys.map(date => ({
      date,
      amount: salesByDate[date]
    }));
  };

  /* ==================== VIEW 3: PREMIUM SIDEBAR ADMIN DASHBOARD (MODULARIZADO) ==================== */
  if (view === "admin") {
    return (
      <Suspense fallback={<div style={{ padding: "4rem", textAlign: "center", color: "var(--primary-green)", fontWeight: 700 }}>Cargando Panel Administrativo...</div>}>
        <AdminDashboard
        isAdminUnlocked={isAdminUnlocked}
        adminPasscode={adminPasscode}
        setAdminPasscode={setAdminPasscode}
        passcodeError={passcodeError}
        handleVerifyPasscode={handleVerifyPasscode}
        adminActiveTab={adminActiveTab}
        setAdminActiveTab={setAdminActiveTab}
        resolveAssetUrl={resolveAssetUrl}
        getPendingOrdersCount={getPendingOrdersCount}
        getTotalSales={getTotalSales}
        getCompletedOrdersCount={getCompletedOrdersCount}
        getCancelledOrdersCount={getCancelledOrdersCount}
        getAverageOrderValue={getAverageOrderValue}
        getLowStockAlerts={getLowStockAlerts}
        getRevenueOverTime={getRevenueOverTime}
        getTopProductsData={getTopProductsData}
        getCategorySalesData={getCategorySalesData}
        getBranchSalesData={getBranchSalesData}
        config={config}
        configSubTab={configSubTab}
        setConfigSubTab={setConfigSubTab}
        products={products}
        editingProduct={editingProduct}
        setEditingProduct={setEditingProduct}
        setProductFormStep={setProductFormStep}
        productFormStep={productFormStep}
        categoriesList={categoriesList}
        handleSaveProduct={handleSaveProduct}
        handleDeleteProduct={handleDeleteProduct}
        handleCloudinaryUpload={handleCloudinaryUpload}
        uploadingImage={uploadingImage}
        newImageUrl={newImageUrl}
        setNewImageUrl={setNewImageUrl}
        addProdImage={addProdImage}
        newVideoUrl={newVideoUrl}
        setNewVideoUrl={setNewVideoUrl}
        addProdVideo={addProdVideo}
        productImages={productImages}
        removeProdMedia={removeProdMedia}
        makeProdCover={makeProdCover}
        moveMediaInFilteredList={moveMediaInFilteredList}
        combos={combos}
        editingCombo={editingCombo}
        setEditingCombo={setEditingCombo}
        formStep={formStep}
        setFormStep={setFormStep}
        handleSaveCombo={handleSaveCombo}
        handleDeleteCombo={handleDeleteCombo}
        newComboImageUrl={newComboImageUrl}
        setNewComboImageUrl={setNewComboImageUrl}
        addComboImage={addComboImage}
        newComboVideoUrl={newComboVideoUrl}
        setNewComboVideoUrl={setNewComboVideoUrl}
        addComboVideo={addComboVideo}
        removeComboMedia={removeComboMedia}
        makeComboCover={makeComboCover}
        moveComboMediaInFilteredList={moveComboMediaInFilteredList}
        comboProducts={comboProducts}
        handleSaveSettings={handleSaveSettings}
        editingCategory={editingCategory}
        setEditingCategory={setEditingCategory}
        handleSaveCategory={handleSaveCategory}
        handleDeleteCategory={handleDeleteCategory}
        branches={branches}
        setBranches={setBranches}
        fetchOrders={fetchOrders}
        fetchStoreData={fetchStoreData}
        productStocks={productStocks}
        setProductStocks={setProductStocks}
        orders={orders}
        ordersLoading={ordersLoading}
        orderFilterStatus={orderFilterStatus}
        setOrderFilterStatus={setOrderFilterStatus}
        filteredOrders={filteredOrders}
        ordersSearchQuery={ordersSearchQuery}
        setOrdersSearchQuery={setOrdersSearchQuery}
        handleUpdateOrderStatus={handleUpdateOrderStatus}
        testimonials={testimonials}
        editingTestimonial={editingTestimonial}
        setEditingTestimonial={setEditingTestimonial}
        handleSaveTestimonial={handleSaveTestimonial}
        handleDeleteTestimonial={handleDeleteTestimonial}
        faqs={faqs}
        editingFaq={editingFaq}
        setEditingFaq={setEditingFaq}
        handleSaveFaq={handleSaveFaq}
        handleDeleteFaq={handleDeleteFaq}
        socialPosts={socialPosts}
        editingSocialPost={editingSocialPost}
        setEditingSocialPost={setEditingSocialPost}
        handleSaveSocialPost={handleSaveSocialPost}
        handleDeleteSocialPost={handleDeleteSocialPost}
        handleResetDefaultSocialPosts={handleResetDefaultSocialPosts}
        socialConfig={socialConfig}
        socialForm={socialForm}
        setSocialForm={setSocialForm}
        handleSaveSocialConfig={handleSaveSocialConfig}
        syncInstagramPosts={syncInstagramPosts}
        showAdminSaveToast={showAdminSaveToast}
        MARKETING_COLORS={MARKETING_COLORS}
        getProductImage={getProductImage}
        getProductAlt={getProductAlt}
        getComboImage={getComboImage}
        isVideoUrl={isVideoUrl}
        promoBanners={promoBanners}
        setPromoBanners={setPromoBanners}
        handleSavePromoBanners={handleSavePromoBanners}
        uploadFileToCloudinary={uploadFileToCloudinary}
      />
      </Suspense>
    );
  }



  return (
    <>
      {/* SMART APP BANNER (Top of page - Clean, Native & Non-intrusive) */}
      {showPwaBanner && (
        <aside 
          className="smart-pwa-top-banner"
          role="banner"
          aria-label="Instalar aplicación móvil Kaldirev"
        >
          <div className="smart-pwa-left">
            <button 
              type="button" 
              onClick={handleDismissPwa} 
              className="smart-pwa-close-btn"
              title="Cerrar aviso de instalación"
              aria-label="Cerrar aviso"
            >
              ✕
            </button>
            <img 
              src={resolveAssetUrl('isotipo-512.png')} 
              alt="App Kaldirev | Tienda Oficial Tiens en Bolivia" 
              className="smart-pwa-icon" 
            />
            <div className="smart-pwa-text">
              <div className="smart-pwa-title-row">
                <span className="smart-pwa-title">App <span className="brand-kaldi">Kaldi</span><span className="brand-rev">rev</span></span>
                <span className="smart-pwa-badge">Gratis</span>
              </div>
              <span className="smart-pwa-desc">Compras en 1 clic y rastreo de envíos</span>
            </div>
          </div>
          <button 
            type="button" 
            onClick={handleInstallPwa} 
            className="smart-pwa-install-btn"
          >
            Instalar
          </button>
        </aside>
      )}

      {/* TOP ANNOUNCEMENT STRIP (INCENTIVES & TRUST) */}
      <div className="top-announcement-strip">
        <span>🚚 <strong>ENVÍO GRATIS</strong> en compras desde Bs. 300 a toda Bolivia • Entregas hoy en Santa Cruz • <strong>Pagas al recibir en puerta</strong></span>
        <div style={{ display: 'flex', gap: '15px' }}>
          <a href={`https://wa.me/${config.whatsappNumber || '59163488086'}?text=${encodeURIComponent('Hola Kaldirev Bolivia, deseo asesoría para mi compra.')}`} target="_blank" rel="noopener noreferrer">
            WhatsApp: +591 63488086
          </a>
        </div>
      </div>

      {/* HEADER SECTION (ENTERPRISE E-COMMERCE STYLE) */}
      <header>
        <div className="logo-container" onClick={() => { setActiveCategory("Todos"); setSearchTerm(""); closeComboDetails(); setView("catalog"); }}>
          <div className="logo-mark" style={{ width: '44px', height: '44px', borderRadius: '10px', overflow: 'hidden', background: 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 3px 10px rgba(0,0,0,0.12)', flexShrink: 0 }}>
            <img src={resolveAssetUrl('isotipo-512.png')} alt="Kaldirev | Tienda Oficial Tiens en Bolivia" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '10px' }} />
          </div>
          <div className="logo-text">
            <span className="logo-title" style={{ fontSize: '1.35rem', fontWeight: 900 }}><span className="brand-kaldi">Kaldi</span><span className="brand-rev">rev</span></span>
            <span className="logo-subtitle" style={{ fontSize: '0.7rem', letterSpacing: '0.5px' }}>Bienestar & Energía</span>
          </div>
        </div>

        {/* DESKTOP NAV LINKS */}
        <nav className="header-nav-desktop">
          <button 
            type="button" 
            className={`header-nav-link ${view === 'catalog' ? 'active' : ''}`}
            onClick={() => { setActiveCategory("Todos"); setSearchTerm(""); closeComboDetails(); setView("catalog"); }}
          >
            Tienda
          </button>
          <button 
            type="button" 
            className={`header-nav-link ${view === 'pedidos' ? 'active' : ''}`}
            onClick={() => { setView("pedidos"); fetchUserOrders(user ? user.id : null); }}
          >
            Mis Pedidos
          </button>
          <button 
            type="button" 
            className={`header-nav-link ${view === 'nosotros' ? 'active' : ''}`}
            onClick={() => setView("nosotros")}
          >
            Nosotros
          </button>
        </nav>

        {/* Header Search Bar */}
        <div className="header-search-desktop">
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', width: '320px' }}>
            <div style={{ position: 'absolute', left: '12px', display: 'flex', alignItems: 'center', color: '#64748b', pointerEvents: 'none' }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </div>
            <input 
              type="text" 
              id="search-input-desktop"
              name="search_desktop"
              className="search-input" 
              placeholder="Buscar Cordycafe, Calcio..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ width: '100%', padding: '0.55rem 0.9rem 0.55rem 2.2rem', fontSize: '0.88rem', border: '1px solid var(--border-color)', borderRadius: '8px' }}
            />
          </div>
        </div>

        {/* AUTHENTICATION / ACCESS CONTROLS */}
        <div className="header-actions" style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          {user ? (
            <div className="user-badge-container" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div 
                style={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                onClick={() => { setView("perfil"); setProfileSubView('main'); }}
                title="Mi Perfil"
              >
                {profile?.avatar_url ? (
                  <img src={profile.avatar_url} alt="Avatar" className="user-avatar" style={{ width: '32px', height: '32px', borderRadius: '50%', border: '2px solid var(--accent-gold)' }} loading="lazy" />
                ) : (
                  <div className="user-avatar-placeholder" style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--accent-gold)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                    {profile?.full_name?.charAt(0) || user.email.charAt(0).toUpperCase()}
                  </div>
                )}
              </div>
              <div className="user-info-text-desktop" style={{ fontSize: '0.85rem' }}>
                <span 
                  style={{ display: 'block', fontWeight: 700, color: 'var(--primary-green)', cursor: 'pointer' }}
                  onClick={() => { setView("perfil"); setProfileSubView('main'); }}
                >
                  {profile?.full_name || "Cliente"}
                </span>
                <button onClick={handleLogout} style={{ background: 'none', border: 'none', color: '#ff4d4d', cursor: 'pointer', padding: 0, textDecoration: 'underline', fontSize: '0.75rem', fontWeight: 600 }}>Cerrar sesión</button>
              </div>
            </div>
          ) : (
            <button 
              className="btn-google-login" 
              onClick={() => { setView("perfil"); setProfileSubView('main'); setAuthError(""); }}
              title="Iniciar sesión / Registrarse"
              style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '0.5rem 0.8rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'white', fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer' }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--primary-green)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
              <span className="desktop-only">Mi Cuenta</span>
            </button>
          )}

          <button 
            className="cart-trigger" 
            onClick={() => {
              setIsCheckingOut(false);
              setIsCartOpen(true);
            }}
            aria-label="Abrir Carrito"
            style={{ 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: '8px', 
              padding: '0.55rem 1rem', 
              border: 'none', 
              borderRadius: '8px', 
              background: 'var(--primary-green)', 
              color: 'white', 
              fontWeight: 700, 
              fontSize: '0.88rem', 
              cursor: 'pointer' 
            }}
          >
            <svg className="svg-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
            <span>Carrito</span>
            {getCartCount() > 0 && <span className="cart-badge" style={{ position: 'static', background: 'var(--accent-gold)', color: 'var(--primary-green)', fontWeight: 800, padding: '2px 7px', borderRadius: '10px', fontSize: '0.78rem' }}>{getCartCount()}</span>}
          </button>
        </div>
      </header>

      {/* ERROR BANNER */}
      {errorMsg && (
        <div style={{ background: '#ffeeee', border: '1px solid #ffcccc', color: '#cc0000', margin: '1rem 1.5rem', padding: '0.75rem', borderRadius: '8px', textAlign: 'center', fontSize: '0.9rem' }}>
          {errorMsg}
        </div>
      )}

      {/* STORE MAIN CONTAINER (FULL-WIDTH MODERN LAYOUT) */}
      <div className="store-layout-grid">
        <div className="store-views-container">
          {view === "catalog" && (
            <main>
              {/* MOBILE SEARCH BAR (Sleek integrated pill for screens < 1024px) */}
              <div className="mobile-search-toolbar">
                <div className="mobile-search-inner">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="mobile-search-icon" aria-hidden="true">
                    <circle cx="11" cy="11" r="8"></circle>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                  </svg>
                  <input 
                    type="search" 
                    className="mobile-search-input"
                    placeholder="Buscar productos Tiens..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    aria-label="Buscar productos"
                  />
                  {searchTerm && (
                    <button 
                      type="button" 
                      className="mobile-search-clear-btn"
                      onClick={() => setSearchTerm("")}
                      aria-label="Borrar búsqueda"
                    >
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                      </svg>
                    </button>
                  )}
                </div>
              </div>

              {/* HIGH-CONVERSION PROMO BANNERS (PURE RESPONSIVE IMAGES) */}
              <section className="modern-hero-section animate-fade-in">
                <PromoBannerSlider
                  banners={promoBanners}
                  resolveAssetUrl={resolveAssetUrl}
                  onBannerAction={(banner) => {
                    const { actionType, actionTarget } = banner;
                    if (actionType === 'product' && actionTarget) {
                      const prod = products.find(p => String(p.id) === String(actionTarget));
                      if (prod) { openComboDetails(prod, 'product'); return; }
                    }
                    if (actionType === 'combo' && actionTarget) {
                      const combo = combos.find(c => String(c.id) === String(actionTarget));
                      if (combo) { openComboDetails(combo, 'combo'); return; }
                    }
                    if (actionType === 'category' && actionTarget) {
                      setActiveCategory(actionTarget);
                      const el = document.getElementById('catalog-title') || document.getElementById('pinned-combos-section');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                      return;
                    }
                    if (actionType === 'search' && actionTarget) {
                      const matchedProd = products.find(p => p.name && p.name.toLowerCase().includes(String(actionTarget).toLowerCase()));
                      if (matchedProd) {
                        openComboDetails(matchedProd, 'product');
                      } else {
                        setSearchTerm(String(actionTarget));
                        const el = document.getElementById('catalog-title');
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }
                      return;
                    }
                    if (actionType === 'url' && actionTarget) {
                      window.open(actionTarget, '_blank', 'noopener,noreferrer');
                      return;
                    }
                    if (actionType === 'scroll_kits') {
                      const el = document.getElementById('pinned-combos-section') || document.getElementById('catalog-title');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                      return;
                    }
                    if (actionType === 'scroll_all') {
                      const el = document.getElementById('catalog-title') || document.getElementById('pinned-combos-section');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                />

                {/* TRUST BAR (4 POINTS INLINE - CLEAN VECTOR ICONS) */}
                <div className="modern-trust-bar">
                  <div className="trust-item">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--primary-green)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>
                    <div>
                      <strong>Despacho Express</strong>
                      <span>Menos de 2h en Santa Cruz y envíos al país</span>
                    </div>
                  </div>
                  <div className="trust-item">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--primary-green)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                    <div>
                      <strong>Garantía de Fábrica</strong>
                      <span>Bolsas termoselladas con precinto de seguridad</span>
                    </div>
                  </div>
                  <div className="trust-item">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--primary-green)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"></rect><circle cx="12" cy="12" r="2"></circle><path d="M6 12h.01M18 12h.01"></path></svg>
                    <div>
                      <strong>Pagas al Recibir</strong>
                      <span>Efectivo o QR directo en tu puerta</span>
                    </div>
                  </div>
                  <div className="trust-item">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--primary-green)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
                    <div>
                      <strong>Asesoría de Dosis</strong>
                      <span>Atención directa por WhatsApp con expertos</span>
                    </div>
                  </div>
                </div>
              </section>

              {/* HORIZONTAL CATEGORY CHIPS BAR (POSITIONED DIRECTLY UNDER HERO FOR INSTANT FILTERING) */}
              <nav className="category-chips-bar" aria-label="Categorías de productos">
                <div className="category-chips-container">
                  {categories.map(cat => (
                    <button
                      key={cat}
                      type="button"
                      className={`category-chip ${activeCategory === cat ? 'active' : ''}`}
                      onClick={() => {
                        setActiveCategory(cat);
                        const el = document.getElementById('catalog-title') || document.getElementById('pinned-combos-section');
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }}
                    >
                      {cat === "Todos" ? "Todos los Productos" : cat}
                    </button>
                  ))}
                </div>
              </nav>

              {/* SAMSUNG BOLIVIA STYLE "PRODUCTOS DESTACADOS" SHOWCASE */}
              <SamsungShowcase
                products={products}
                combos={combos}
                categories={categoriesList}
                onOpenDetails={(item, type) => openComboDetails(item, type)}
                onAddToCart={(item, type) => addToCart(item, type)}
                onBuyNow={(item, type) => {
                  addToCart(item, type);
                  setIsCheckingOut(false);
                  setIsCartOpen(true);
                }}
                resolveAssetUrl={resolveAssetUrl}
                getProductImage={getProductImage}
                getComboImage={getComboImage}
              />

              {/* PRODUCTS SECTION (FRONT AND CENTER) */}
              <section className="products-section animate-fade-in" id="catalog-title">
            
            {loading ? (
              <div>
                <h2 className="section-title" style={{ fontSize: '1.6rem', marginBottom: '1.5rem' }}>Cargando Catálogo Oficial...</h2>
                <div className="products-grid">
                  {[1, 2, 3].map(n => (
                    <div key={n} className="product-card skeleton-card" style={{ height: '400px', display: 'flex', flexDirection: 'column', gap: '15px', padding: '1.5rem', background: 'white' }}>
                      <div className="skeleton-image loading-shimmer" style={{ height: '180px', borderRadius: '8px' }}></div>
                      <div className="skeleton-line loading-shimmer" style={{ height: '24px', width: '70%', borderRadius: '4px' }}></div>
                      <div className="skeleton-line loading-shimmer" style={{ height: '16px', width: '90%', borderRadius: '4px' }}></div>
                      <div className="skeleton-line loading-shimmer" style={{ height: '36px', marginTop: 'auto', borderRadius: '8px' }}></div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <>
                {/* 1. PINNED / HIGHLIGHTED COMBOS (Kits Recomendados) */}
                {pinnedCombos.length > 0 && (
                  <div id="pinned-combos-section" style={{ marginBottom: '2.5rem' }}>
                    <div className="section-title-wrapper" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <h2 className="section-title" style={{ fontSize: '1.5rem', fontWeight: 900, margin: 0, letterSpacing: '-0.02em' }}>Kits Recomendados</h2>
                        <span style={{ background: '#fef3c7', color: '#92400e', fontSize: '0.72rem', fontWeight: 800, padding: '2px 8px', borderRadius: '12px' }}>Hasta -27%</span>
                      </div>
                      <p style={{ margin: 0, fontSize: '0.82rem', color: '#64748b' }}>Packs con descuento listos para entrega inmediata en Bolivia</p>
                    </div>
                    <div className="recommended-container" style={{ marginTop: '0.85rem' }}>
                      {pinnedCombos.map(combo => {
                        const { price } = getEffectivePriceAndPoints(combo);
                        const orig = parseFloat(combo.original_price_bs) || price;
                        const disc = orig > price ? Math.round(((orig - price) / orig) * 100) : 0;
                        const stock = getComboStock(combo.id, selectedBranch?.id || 1);
                        const img = getComboImage(combo.id);

                        return (
                          <ProductCard
                            key={`pinned-${combo.id}`}
                            item={{ ...combo, imageUrl: img, is_pinned: true }}
                            type="combo"
                            categoryName="Combo Especial"
                            stock={stock}
                            effectivePrice={price}
                            originalPrice={orig}
                            discountPercent={disc}
                            onOpenDetails={() => openComboDetails(combo, 'combo')}
                            onAddToCart={() => addToCart(combo, 'combo')}
                            onBuyNow={() => {
                              addToCart(combo, 'combo');
                              setIsCheckingOut(false);
                              setIsCartOpen(true);
                            }}
                            resolveAssetUrl={resolveAssetUrl}
                          />
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* 2. INDIVIDUAL PRODUCTS GRID */}
                {filteredProducts.length > 0 && (
                  <div style={{ marginBottom: '3rem' }}>
                    <div className="section-title-wrapper" style={{ display: 'flex', alignItems: 'center' }}>
                      <h2 className="section-title" style={{ fontSize: '1.7rem', fontWeight: 800, margin: 0 }}>Suplementos Individuales</h2>
                    </div>
                    <div className="products-grid" style={{ marginTop: '1rem' }}>
                      {filteredProducts.map(product => {
                        const { price } = getEffectivePriceAndPoints(product);
                        const orig = parseFloat(product.original_price_bs) || price;
                        const disc = orig > price ? Math.round(((orig - price) / orig) * 100) : 0;
                        const stock = getProductStock(product.id, selectedBranch?.id || 1);
                        const img = getProductImage(product.id);
                        const catName = categoriesList.find(c => c.id === product.category_id)?.name || 'Nutrición';

                        return (
                          <ProductCard
                            key={`prod-${product.id}`}
                            item={{ ...product, imageUrl: img }}
                            type="product"
                            categoryName={`Tiens • ${catName}`}
                            stock={stock}
                            effectivePrice={price}
                            originalPrice={orig}
                            discountPercent={disc}
                            onOpenDetails={() => openComboDetails(product, 'product')}
                            onAddToCart={() => addToCart(product, 'product')}
                            onBuyNow={() => {
                              addToCart(product, 'product');
                              setIsCheckingOut(false);
                              setIsCartOpen(true);
                            }}
                            resolveAssetUrl={resolveAssetUrl}
                          />
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* 3. OTHER COMBOS GRID */}
                {otherCombos.length > 0 && (
                  <div style={{ marginBottom: '3rem' }}>
                    <div className="section-title-wrapper" style={{ display: 'flex', alignItems: 'center', marginTop: '1.5rem' }}>
                      <h2 className="section-title" style={{ fontSize: '1.7rem', fontWeight: 800, margin: 0 }}>Kits Semanales & Packs de Arranque</h2>
                    </div>
                    <div className="products-grid" style={{ marginTop: '1rem' }}>
                      {otherCombos.map(combo => {
                        const { price } = getEffectivePriceAndPoints(combo);
                        const orig = parseFloat(combo.original_price_bs) || price;
                        const disc = orig > price ? Math.round(((orig - price) / orig) * 100) : 0;
                        const stock = getComboStock(combo.id, selectedBranch?.id || 1);
                        const img = getComboImage(combo.id) || combo.image_url;

                        return (
                          <ProductCard
                            key={`other-${combo.id}`}
                            item={{ ...combo, imageUrl: img }}
                            type="combo"
                            categoryName="Kit Especial"
                            stock={stock}
                            effectivePrice={price}
                            originalPrice={orig}
                            discountPercent={disc}
                            onOpenDetails={() => openComboDetails(combo, 'combo')}
                            onAddToCart={() => addToCart(combo, 'combo')}
                            onBuyNow={() => {
                              addToCart(combo, 'combo');
                              setIsCheckingOut(false);
                              setIsCartOpen(true);
                            }}
                            resolveAssetUrl={resolveAssetUrl}
                          />
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Empty search state */}
                {filteredCombos.length === 0 && filteredProducts.length === 0 && (
                  <div style={{ textAlign: 'center', padding: '4rem 1rem', color: 'var(--text-muted)' }}>
                    <p style={{ fontSize: '1.25rem', fontWeight: 600 }}>No se encontraron productos o combos para tu búsqueda.</p>
                    <button 
                      className="hero-cta" 
                      style={{ marginTop: '1.5rem', padding: '0.6rem 1.5rem', fontSize: '0.95rem' }}
                      onClick={() => { setSearchTerm(""); setActiveCategory("Todos"); }}
                    >
                      Limpiar Filtros
                    </button>
                  </div>
                )}
              </>
            )}

          </section>

          {testimonials.length > 0 && (
            <section className="testimonials-section">
              <div className="faq-section" style={{ padding: '3rem 1.5rem' }}>
                <h2 className="section-title" style={{ fontSize: '1.6rem', marginBottom: '0.5rem' }}>Opiniones y Experiencias en Bolivia</h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', marginBottom: '2rem' }}>Valoraciones verificadas de quienes ordenan sus packs y reciben por delivery en Santa Cruz, La Paz y Cochabamba.</p>
                
                <div className="testimonials-grid">
                  {testimonials.map(t => (
                    <div className="testimonial-card" key={t.id} style={{ padding: '1.5rem' }}>
                      <div className="stars-row" style={{ color: 'var(--accent-gold)', marginBottom: '10px' }}>
                        {[...Array(t.stars || 5)].map((_, i) => (
                          <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                          </svg>
                        ))}
                      </div>
                      <p className="testimonial-text" style={{ fontSize: '0.95rem', fontStyle: 'italic', marginBottom: '10px', color: 'var(--text-dark)' }}>"{t.text}"</p>
                      <span className="testimonial-author">{t.author}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* ==================== SECCIÓN DE CONFIANZA & COMPRA FÁCIL BOLIVIA (100% WHATSAPP & CONTRAENTREGA) ==================== */}
          <section className="bolivia-trust-section animate-fade-in" style={{ margin: '3.5rem auto 2rem auto', padding: '2.5rem 1.5rem', background: 'linear-gradient(180deg, #f8fafc 0%, #ffffff 100%)', borderRadius: '24px', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
            <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 2.5rem auto' }}>
              <span className="eco-badge" style={{ background: '#ecfdf5', color: '#166534', fontWeight: 800, fontSize: '0.82rem', padding: '5px 14px', borderRadius: '20px', textTransform: 'uppercase', letterSpacing: '1px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                Comercio 100% Seguro en Bolivia
              </span>
              <h2 style={{ fontSize: '2.1rem', marginTop: '0.75rem', marginBottom: '0.65rem', color: 'var(--primary-green)', fontWeight: 900, letterSpacing: '-0.5px' }}>
                ¿Cómo comprar en Kaldirev Bolivia?
              </h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.02rem', lineHeight: '1.5', margin: 0 }}>
                Sin registros complicados ni tarjetas de crédito. Trato directo, personalizado y seguro con asesores en Santa Cruz.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
              {/* Paso 1 */}
              <div style={{ background: '#ffffff', padding: '1.5rem', borderRadius: '16px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: '#ecfdf5', color: '#166534', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '1.2rem' }}>
                  1
                </div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-dark)', margin: 0 }}>Elige tus Suplementos</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: '1.5', margin: 0 }}>
                  Explora nuestros kits doypack o productos individuales (CordyCafé, Té Tianshi, Calcio, Chitosan).
                </p>
              </div>

              {/* Paso 2 */}
              <div style={{ background: '#ffffff', padding: '1.5rem', borderRadius: '16px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: '#fef3c7', color: '#92400e', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '1.2rem' }}>
                  2
                </div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-dark)', margin: 0 }}>Pedir por WhatsApp</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: '1.5', margin: 0 }}>
                  Toca el botón de WhatsApp o añade al carrito. Se enviará un mensaje pre-armado con tu pedido exacto para coordinar.
                </p>
              </div>

              {/* Paso 3 */}
              <div style={{ background: '#ffffff', padding: '1.5rem', borderRadius: '16px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: '#dbeafe', color: '#1e40af', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '1.2rem' }}>
                  3
                </div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-dark)', margin: 0 }}>Despacho Inmediato</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: '1.5', margin: 0 }}>
                  En Santa Cruz te lo llevamos en menos de 2 horas. En el resto del país enviamos el mismo día por Courier o Flota.
                </p>
              </div>

              {/* Paso 4 */}
              <div style={{ background: '#ffffff', padding: '1.5rem', borderRadius: '16px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: '#f3e8ff', color: '#6b21a8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '1.2rem' }}>
                  4
                </div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-dark)', margin: 0 }}>Pagas al Recibir (Efectivo o QR)</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: '1.5', margin: 0 }}>
                  Cero riesgo: pagas cuando el repartidor te entrega el producto sellado en la puerta de tu casa o por QR Simple de tu banco.
                </p>
              </div>
            </div>
          </section>

          {/* FAQ ACCORDION SECTION */}
          {faqs.length > 0 && (
            <section className="faq-section" style={{ padding: '3rem 1.5rem' }}>
              <h2 className="section-title" style={{ fontSize: '1.6rem', marginBottom: '0.5rem' }}>Preguntas Frecuentes</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '2rem' }}>Resolvemos tus dudas antes de realizar tu compra.</p>
              
              <div className="faq-container" style={{ maxWidth: '800px', margin: '0 auto' }}>
                {faqs.map((faq, index) => (
                  <div 
                    className={`faq-item ${activeFaqIndex === index ? 'active' : ''}`} 
                    key={faq.id}
                    style={{ borderBottom: '1px solid var(--border-color)', padding: '1rem 0' }}
                  >
                    <button 
                      className="faq-question-btn" 
                      onClick={() => toggleFaq(index)}
                      type="button"
                      style={{ width: '100%', background: 'none', border: 'none', textAlign: 'left', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '1.1rem', fontWeight: 700, color: 'var(--primary-green)', cursor: 'pointer', padding: '0.5rem 0' }}
                    >
                      <span>{faq.question}</span>
                      <span className="faq-arrow" style={{ transition: 'transform 0.2s' }}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="6 9 12 15 18 9"></polyline>
                        </svg>
                      </span>
                    </button>
                    <div className="faq-answer" style={{ display: activeFaqIndex === index ? 'block' : 'none', padding: '0.5rem 0', fontSize: '1rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </main>
      )}

      {/* VIEW: TIENDA AMIGA BOLIVIA 2-COLUMN SHOPPING CART & CHECKOUT */}
      {view === "cart" && (
        <main style={{ width: '100%' }}>
          <TiendaAmigaCart
            cart={cart}
            onUpdateQuantity={(id, type, qty) => {
              const target = cart.find(i => String(i.id) === String(id));
              if (target) updateQuantity(target.cartItemId, qty - target.quantity);
            }}
            onRemoveItem={(id) => {
              const target = cart.find(i => String(i.id) === String(id));
              if (target) removeFromCart(target.cartItemId);
            }}
            onClearCart={clearCart}
            onContinueShopping={() => setView('catalog')}
            onCompleteOrder={(orderPayload) => {
              const itemsList = cart.map(i => `• ${i.name} (x${i.quantity}) - Bs. ${(parseFloat(i.price_bs || i.price) * i.quantity).toFixed(1)}`).join('\n');
              const isFree = (orderPayload.subtotal >= 300);
              const msg = `*NUEVO PEDIDO - KALDIREV BOLIVIA*\n\n` +
                `👤 *Cliente:* ${orderPayload.name}\n` +
                `📱 *Teléfono:* ${orderPayload.phone}\n` +
                `📍 *Ciudad:* ${orderPayload.department}\n` +
                `🏠 *Dirección:* ${orderPayload.address}\n` +
                `💳 *Método de Pago:* ${orderPayload.paymentMethod === 'contraentrega' ? 'Efectivo contraentrega' : 'Pago por QR Simple'}\n\n` +
                `🛒 *Productos:*\n${itemsList}\n\n` +
                `📦 *Envío:* ${isFree ? 'GRATIS' : 'Bs. 15.00'}\n` +
                `💰 *TOTAL A PAGAR:* Bs. ${orderPayload.total.toFixed(2)}`;
              
              window.open(`https://wa.me/${config.whatsappNumber || '59163488086'}?text=${encodeURIComponent(msg)}`, '_blank');
              clearCart();
              setView('pedidos');
            }}
            resolveAssetUrl={resolveAssetUrl}
            whatsappNumber={config.whatsappNumber || '59163488086'}
          />
        </main>
      )}

      {view === "details" && selectedCombo && (
        /* ==================== VIEW 2: DEDICATED DETAILS PAGE ==================== */
        <main className="details-page-wrapper" style={{ padding: '2rem 1.5rem' }}>
          <div className="details-back-bar" style={{ marginBottom: '1.5rem' }}>
            <button 
              className="btn-details-back" 
              onClick={closeComboDetails}
              type="button"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <line x1="19" y1="12" x2="5" y2="12"></line>
                <polyline points="12 19 5 12 12 5"></polyline>
              </svg>
              Volver al Catálogo
            </button>
          </div>

          {selectedCombo && (() => {
            // Build media list dynamically preserving exact DB position order (clean image first, videos ready with posters)
            const mediaList = [];
            if (selectedCombo.image_url) {
              const seen = new Set();
              selectedCombo.image_url.split(',').map(u => u.trim()).filter(Boolean).forEach(rawUrl => {
                const normKey = rawUrl.replace(/^\/?(products\/|uploads\/)?/, '').trim().toLowerCase();
                if (!seen.has(normKey)) {
                  seen.add(normKey);
                  mediaList.push({ type: isVideoUrl(rawUrl) ? 'video' : 'image', url: rawUrl });
                }
              });
            }

            // Show short product video animation FIRST (so the page feels alive), then photos in DB order
            mediaList.sort((a, b) => {
              if (a.type === 'video' && b.type !== 'video') return -1;
              if (a.type !== 'video' && b.type === 'video') return 1;
              return 0;
            });

            const currentMedia = mediaList[activeImageIndex] || mediaList[0];
            
            return (
              <div className="details-grid">
                {/* Hero Media + Thumbnail Selector Column */}
                <div className="details-gallery-container" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', minWidth: 0, maxWidth: '100%' }}>
                  {currentMedia ? (
                    currentMedia.type === 'video' ? (
                      <div className="details-main-media-box" style={{ position: 'relative', overflow: 'hidden', borderRadius: '16px', background: selectedCombo.bg_color || '#faf9f6', border: '1px solid var(--border-color)', aspectRatio: '1/1', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <video
                          key={currentMedia.url}
                          ref={(el) => {
                            if (el) {
                              el.muted = true;
                              el.play().catch(() => {});
                            }
                          }}
                          src={resolveAssetUrl(currentMedia.url)}
                          poster={getVideoPosterUrl(currentMedia.url)}
                          autoPlay
                          loop
                          muted
                          playsInline
                          controls
                          preload="auto"
                          onError={() => {
                            const firstImgIdx = mediaList.findIndex(m => m.type === 'image');
                            if (firstImgIdx !== -1 && firstImgIdx !== activeImageIndex) {
                              setActiveImageIndex(firstImgIdx);
                            }
                          }}
                          style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
                        />
                      </div>
                    ) : (
                      <div className="details-main-media-box" style={{ overflow: 'hidden', borderRadius: '16px', background: selectedCombo.bg_color || '#faf9f6', border: '1px solid var(--border-color)', aspectRatio: '1/1', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <img src={resolveAssetUrl(currentMedia.url, { width: 900, quality: 'auto:best' })} alt={getProductAlt(selectedCombo.name, selectedCombo.category)} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                      </div>
                    )
                  ) : (
                    <div className="details-main-media-box" style={{ overflow: 'hidden', borderRadius: '16px', background: '#faf9f6', border: '1px solid var(--border-color)', aspectRatio: '1/1', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <span style={{ color: 'var(--primary-green)', fontWeight: 800 }}>Kaldirev Tiens</span>
                    </div>
                  )}

                  {/* Multi-media Thumbnail Strip (Scrolls cleanly inside viewport — never overflows grid!) */}
                  {mediaList.length > 1 && (
                    <div className="details-thumbnails-row" style={{ display: 'flex', gap: '10px', overflowX: 'auto', width: '100%', maxWidth: '100%', boxSizing: 'border-box', padding: '4px 2px', WebkitOverflowScrolling: 'touch' }}>
                      {mediaList.map((media, idx) => {
                        const isSelected = (activeImageIndex === idx);
                        const isVid = media.type === 'video';
                        const thumbSrc = isVid ? getVideoPosterUrl(media.url) : resolveAssetUrl(media.url, { width: 200 });
                        return (
                          <button
                            key={`${media.url}-${idx}`}
                            type="button"
                            className={`details-thumb-btn ${isSelected ? 'active' : ''}`}
                            onClick={() => setActiveImageIndex(idx)}
                            style={{
                              position: 'relative',
                              width: '68px',
                              height: '68px',
                              borderRadius: '10px',
                              overflow: 'hidden',
                              border: isSelected ? '2.5px solid var(--primary-green)' : '1.5px solid #e2e8f0',
                              background: isVid ? '#0b1914' : '#ffffff',
                              padding: isVid ? '0' : '3px',
                              cursor: 'pointer',
                              flexShrink: 0,
                              opacity: isSelected ? 1 : 0.78,
                              boxShadow: isSelected ? '0 2px 10px rgba(13, 84, 66, 0.28)' : 'none',
                              transition: 'all 0.2s ease',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center'
                            }}
                            title={isVid ? `Reproducir video ${idx + 1}` : `Ver imagen ${idx + 1}`}
                          >
                            {thumbSrc ? (
                              <img
                                src={thumbSrc}
                                alt={isVid ? 'Video del producto' : ''}
                                style={{ width: '100%', height: '100%', objectFit: isVid ? 'cover' : 'contain', display: 'block' }}
                                onError={(e) => { e.currentTarget.style.display = 'none'; }}
                              />
                            ) : null}
                            {isVid && (
                              <span
                                style={{
                                  position: 'absolute',
                                  inset: 0,
                                  background: 'rgba(11, 25, 20, 0.38)',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center'
                                }}
                              >
                                <span
                                  style={{
                                    width: '28px',
                                    height: '28px',
                                    borderRadius: '50%',
                                    background: 'rgba(255, 255, 255, 0.94)',
                                    color: '#0e3e2f',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    boxShadow: '0 2px 6px rgba(0,0,0,0.3)'
                                  }}
                                >
                                  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" style={{ marginLeft: '2px' }}>
                                    <polygon points="5 3 19 12 5 21 5 3"></polygon>
                                  </svg>
                                </span>
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Info Column */}
                <div className="details-content-section" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  {/* Header: Title, Official Badge, Rating */}
                  <div className="details-header-card">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '8px' }}>
                      <span style={{ background: '#ecfdf5', color: '#065f46', fontSize: '0.78rem', fontWeight: 800, padding: '3px 10px', borderRadius: '50px', border: '1px solid #a7f3d0' }}>
                        ✓ Distribuidor Autorizado Tiens Bolivia
                      </span>
                      <span style={{ background: '#f8fafc', color: '#475569', fontSize: '0.78rem', fontWeight: 700, padding: '3px 10px', borderRadius: '50px', border: '1px solid #e2e8f0' }}>
                        ⚡ Entrega Inmediata
                      </span>
                    </div>

                    <h1 className="details-title" style={{ fontSize: '1.75rem', fontWeight: 900, color: 'var(--text-dark)', margin: '0 0 8px 0', lineHeight: 1.25 }}>
                      {selectedCombo.name}
                    </h1>
                    
                    {/* Rating Breakdown */}
                    <div className="amazon-rating-container" style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                      <span className="amazon-rating-text" style={{ fontWeight: 900, fontSize: '1rem', color: '#b45309' }}>4.9</span>
                      <div className="amazon-stars-row" style={{ display: 'flex', color: '#f59e0b' }}>
                        {[1, 2, 3, 4, 5].map(n => (
                          <svg key={n} width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                          </svg>
                        ))}
                      </div>
                      <span className="amazon-rating-link" style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: 600 }}>98 clientes satisfechos en Bolivia</span>
                    </div>

                    {selectedCombo.tagline && (
                      <p className="details-tagline" style={{ fontSize: '1.05rem', color: '#334155', fontWeight: 600, margin: '10px 0 0 0', lineHeight: 1.4 }}>
                        {selectedCombo.tagline}
                      </p>
                    )}
                  </div>

                  {/* 2. THE MAIN BUY BOX (Right at top: clean, senior-friendly & fast conversion) */}
                  {(() => {
                    const { price } = getEffectivePriceAndPoints(selectedCombo);
                    const original = parseFloat(selectedCombo.original_price_bs) || price;
                    const discountPercent = original > price ? Math.round(((original - price) / original) * 100) : 0;
                    return (
                      <div className="details-main-buybox animate-fade-in">
                        {/* Price Area */}
                        <div className="buybox-pricing-header">
                          {discountPercent > 0 && (
                            <div className="buybox-old-price-line">
                              <span className="buybox-old-price">Precio Regular: Bs. {original.toFixed(1)}</span>
                              <span className="buybox-discount-badge">-{discountPercent}% OFF</span>
                            </div>
                          )}
                          <div className="buybox-main-price-line">
                            <span className="buybox-currency">Bs.</span>
                            <span className="buybox-price-num">{price.toFixed(1)}</span>
                            {discountPercent > 0 && (
                              <span className="buybox-savings-tag">Ahorras Bs. {(original - price).toFixed(1)}</span>
                            )}
                          </div>
                        </div>

                        {/* Reassurance Perks (High readability for seniors) */}
                        <div className="buybox-perks-box">
                          <div className="buybox-perk-item">
                            <span className="buybox-perk-icon">🚚</span>
                            <div className="buybox-perk-text">
                              <strong>Despacho Express:</strong> Entrega hoy en Santa Cruz (menos de 2h) • Envíos a toda Bolivia
                            </div>
                          </div>
                          <div className="buybox-perk-item">
                            <span className="buybox-perk-icon">💵</span>
                            <div className="buybox-perk-text">
                              <strong>Pagas al Recibir:</strong> En efectivo o QR directo en tu puerta
                            </div>
                          </div>
                          <div className="buybox-perk-item">
                            <span className="buybox-perk-icon">🛡️</span>
                            <div className="buybox-perk-text">
                              <strong>Garantía de Fábrica:</strong> Producto Tiens 100% original con precinto de seguridad
                            </div>
                          </div>
                        </div>

                        {/* Clear 2-Button Purchase Hierarchy (Zero Confusion) */}
                        <div className="buybox-actions-group">
                          <button 
                            type="button" 
                            className="btn-buybox-checkout-primary"
                            onClick={() => {
                              addToCart(selectedCombo, selectedCombo.type);
                              setIsCheckingOut(false);
                              setIsCartOpen(true);
                            }}
                          >
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
                            <span>Comprar Ahora (Pagar al Recibir / QR)</span>
                          </button>

                          <button 
                            type="button" 
                            className="btn-buybox-cart-secondary"
                            onClick={() => addToCart(selectedCombo, selectedCombo.type)}
                          >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                            <span>Añadir al Carrito</span>
                          </button>
                        </div>

                        {/* Sub-actions: Subtle WhatsApp Help & Share */}
                        <div className="buybox-sub-links">
                          <a
                            href={`https://wa.me/${config.whatsappNumber || '59163488086'}?text=${encodeURIComponent(`Hola Kaldirev Bolivia, deseo pedir o consultar sobre: *${selectedCombo.name}* (Precio: Bs. ${price.toFixed(1)}). Por favor indíquenme cómo coordinar el envío.`)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="sublink-whatsapp"
                          >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="#25D366"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.504-5.714-1.466L0 24zm6.59-2.735c1.634.97 3.25 1.487 4.827 1.489 5.5.004 9.978-4.474 9.982-9.98.002-2.668-1.03-5.176-2.905-7.054C16.678 3.84 14.183 2.809 11.517 2.809c-5.503 0-9.98 4.478-9.985 9.984-.002 1.704.453 3.37 1.32 4.823L1.835 21.36l3.963-1.04.148.087-.299.16z"></path></svg>
                            <span>¿Deseas pedir o consultar por WhatsApp? Clic aquí</span>
                          </a>

                          <button 
                            type="button" 
                            className="sublink-share"
                            onClick={() => handleShareCombo(selectedCombo)}
                          >
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>
                            <span>{shareSuccess ? '¡Enlace copiado!' : 'Compartir ficha'}</span>
                          </button>
                        </div>
                      </div>
                    );
                  })()}

                  {/* 3. BENEFICIOS CLAVE (Senior-Friendly: Large 16.5px legible font, high-contrast checkmarks) */}
                  <div className="details-info-card">
                    <h3 className="details-card-title">
                      <span className="card-title-icon">✓</span> Beneficios Clave para tu Salud
                    </h3>
                    <ul className="details-senior-bullets" style={{ paddingLeft: 0, listStyle: 'none', margin: '0.75rem 0 0 0' }}>
                      {(Array.isArray(selectedCombo.bullets) 
                        ? selectedCombo.bullets 
                        : typeof selectedCombo.bullets === 'string' 
                          ? selectedCombo.bullets.split('\n').filter(b => b.trim() !== '')
                          : []
                      ).map((bullet, idx) => (
                        <li className="details-senior-bullet-item" key={idx}>
                          <div className="bullet-green-check">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                              <polyline points="20 6 9 17 4 12"></polyline>
                            </svg>
                          </div>
                          <span className="bullet-senior-text">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* 4. MODO DE USO Y PREPARACIÓN */}
                  {(selectedCombo.preparation_mode || selectedCombo.dosage) && (
                    <div className="details-info-card dosage-card-highlight">
                      <h3 className="details-card-title">
                        <span className="card-title-icon">🍵</span> Modo de Uso y Preparación
                      </h3>
                      <p className="dosage-senior-text">
                        {selectedCombo.preparation_mode || selectedCombo.dosage}
                      </p>
                    </div>
                  )}

                  {/* 5. ATP / ENERGÍA CELULAR */}
                  {selectedCombo.atp_benefit && (
                    <div className="details-info-card atp-card-modern">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                        <span style={{ fontSize: '1.25rem' }}>⚡</span>
                        <h4 style={{ margin: 0, fontSize: '1.05rem', color: 'var(--primary-green)', fontWeight: 800 }}>Energía y Resistencia Celular (ATP)</h4>
                      </div>
                      <p style={{ margin: 0, fontSize: '0.95rem', color: '#334155', lineHeight: 1.5 }}>
                        {selectedCombo.atp_benefit}
                      </p>
                    </div>
                  )}

                  {/* 6. PRESENTACIÓN DEL EMPAQUE */}
                  {selectedCombo.package_detail && (
                    <div className="details-info-card">
                      <h4 className="details-card-title-secondary">Presentación del Empaque</h4>
                      <p style={{ margin: 0, fontSize: '0.95rem', color: '#334155', lineHeight: 1.5 }}>
                        {selectedCombo.package_detail}
                      </p>
                    </div>
                  )}

                  {/* 7. ADVERTENCIAS DE SALUD */}
                  {(selectedCombo.allergen_info || selectedCombo.precautions) && (
                    <div className="details-info-card warning-card-senior">
                      <h4 style={{ margin: '0 0 6px 0', fontSize: '0.95rem', color: '#854d0e', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <span>⚠️</span> Información de Alérgenos y Precauciones
                      </h4>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.88rem', color: '#713f12', lineHeight: 1.45 }}>
                        {selectedCombo.allergen_info && <div><strong>Alérgenos:</strong> {selectedCombo.allergen_info}</div>}
                        {selectedCombo.precautions && <div><strong>Precauciones:</strong> {selectedCombo.precautions}</div>}
                      </div>
                    </div>
                  )}

                  {/* 8. ESPECIFICACIONES TÉCNICAS */}
                  <div className="details-info-card">
                    <h4 className="details-card-title-secondary">Especificaciones Técnicas</h4>
                    <table className="tech-specs-table-senior">
                      <tbody>
                        <tr><td className="spec-label">Marca</td><td className="spec-val">Tiens (Tianshi) Oficial Bolivia</td></tr>
                        <tr><td className="spec-label">Calidad</td><td className="spec-val">Certificación Internacional ISO9001 & HACCP</td></tr>
                        <tr><td className="spec-label">Empaque</td><td className="spec-val">Bolsa Doypack Kraft Ecológica con Zipper Hermético</td></tr>
                        <tr><td className="spec-label">Sellado</td><td className="spec-val">Termosellado de Seguridad Kaldirev (Inviolable)</td></tr>
                      </tbody>
                    </table>
                  </div>

                  {/* 9. TRUST BADGES */}
                  <div className="trust-badges-grid">
                    <div className="trust-badge-card">
                      <div className="trust-badge-icon-box">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                      </div>
                      <span className="trust-badge-title">100% Original</span>
                      <span className="trust-badge-desc">Garantía oficial Tiens Bolivia</span>
                    </div>

                    <div className="trust-badge-card">
                      <div className="trust-badge-icon-box">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                      </div>
                      <span className="trust-badge-title">Termosellado</span>
                      <span className="trust-badge-desc">Higiene y hermeticidad</span>
                    </div>

                    <div className="trust-badge-card">
                      <div className="trust-badge-icon-box">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                      </div>
                      <span className="trust-badge-title">Pago Seguro</span>
                      <span className="trust-badge-desc">Contraentrega en puerta o QR</span>
                    </div>

                    <div className="trust-badge-card">
                      <div className="trust-badge-icon-box">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
                      </div>
                      <span className="trust-badge-title">Envío Express</span>
                      <span className="trust-badge-desc">Llega hoy en Santa Cruz</span>
                    </div>
                  </div>

                  {/* 10. BUNDLE & SAVE (FRECUENTEMENTE COMPRADOS JUNTOS) */}
                  {(() => {
                    const complementary = getComplementaryProduct(selectedCombo);
                    if (!complementary) return null;
                    const price1 = getEffectivePriceAndPoints(selectedCombo).price;
                    const price2 = getEffectivePriceAndPoints(complementary).price;
                    const bundleTotal = price1 + price2;
                    const qualifiesFreeShipping = isEligibleForFreeShipping(bundleTotal);
                    return (
                      <div className="bundle-save-module animate-fade-in" style={{
                        background: '#ffffff',
                        border: '1.5px solid var(--accent-gold)',
                        borderRadius: '14px',
                        padding: '1.25rem',
                        boxShadow: '0 4px 16px rgba(198, 146, 43, 0.1)'
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1rem' }}>
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-gold)" strokeWidth="2.5">
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                          </svg>
                          <h4 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800, color: 'var(--primary-green)' }}>
                            Frecuentemente Comprados Juntos (Combo Sinergia)
                          </h4>
                        </div>
                        <div className="bundle-items-row" style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: '#f8fafc', padding: '8px 12px', borderRadius: '10px', border: '1px solid #e2e8f0', flex: 1, minWidth: '180px' }}>
                            <img 
                              src={resolveAssetUrl((selectedCombo.image_url ? selectedCombo.image_url.split(',')[0].trim() : '') || 'products/cordycafe.webp')} 
                              alt="" 
                              style={{ width: '48px', height: '48px', objectFit: 'contain' }} 
                            />
                            <div>
                              <div style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--text-dark)' }}>{selectedCombo.name}</div>
                              <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--primary-green)' }}>Bs. {price1.toFixed(1)}</div>
                            </div>
                          </div>
                          <span style={{ fontSize: '1.4rem', fontWeight: 900, color: 'var(--accent-gold)' }}>+</span>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: '#f8fafc', padding: '8px 12px', borderRadius: '10px', border: '1px solid #e2e8f0', flex: 1, minWidth: '180px' }}>
                            <img 
                              src={resolveAssetUrl(getProductImage(complementary.id) || 'products/cordycafe.webp')} 
                              alt="" 
                              style={{ width: '48px', height: '48px', objectFit: 'contain' }} 
                            />
                            <div>
                              <div style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--text-dark)' }}>{complementary.name}</div>
                              <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--primary-green)' }}>Bs. {price2.toFixed(1)}</div>
                            </div>
                          </div>
                        </div>
                        
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '1rem', paddingTop: '0.75rem', borderTop: '1px dashed #e2e8f0', flexWrap: 'wrap', gap: '10px' }}>
                          <div>
                            <div style={{ fontSize: '0.85rem', color: '#64748b' }}>Precio por ambos productos:</div>
                            <div style={{ fontSize: '1.35rem', fontWeight: 900, color: 'var(--primary-green)' }}>
                              Bs. {bundleTotal.toFixed(1)}
                            </div>
                            {qualifiesFreeShipping && (
                              <div style={{ fontSize: '0.78rem', color: '#16a34a', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '4px', marginTop: '2px' }}>
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                ¡Califica para ENVÍO GRATIS a toda Bolivia!
                              </div>
                            )}
                          </div>
                          <button 
                            type="button" 
                            className="btn-add-bundle"
                            onClick={() => {
                              addToCart(selectedCombo, selectedCombo.type);
                              addToCart(complementary, 'product');
                              setIsCartOpen(true);
                            }}
                            style={{
                              background: 'var(--accent-gold)',
                              color: 'white',
                              border: 'none',
                              padding: '0.75rem 1.25rem',
                              borderRadius: '8px',
                              fontWeight: 800,
                              fontSize: '0.9rem',
                              cursor: 'pointer',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '8px'
                            }}
                          >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
                            Añadir Ambos al Pedido
                          </button>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              </div>
            );
          })()}

          {/* STICKY BOTTOM FLOATING BUY BAR (MOBILE OPTIMIZED: 1 CLEAR BUTTON, NO DUPLICATE CONFUSION) */}
          <div className="sticky-product-buy-bar animate-fade-in">
            <div className="sticky-buy-bar-inner">
              <div className="sticky-product-info">
                <div className="sticky-thumb-box">
                  {selectedCombo.image_url ? (
                    <img src={resolveAssetUrl(selectedCombo.image_url.split(',')[0].trim())} alt="" />
                  ) : (
                    <div className="sticky-thumb-placeholder">Tiens</div>
                  )}
                </div>
                <div className="sticky-text">
                  <span className="sticky-name">{selectedCombo.name}</span>
                  <span className="sticky-price">Bs. {getEffectivePriceAndPoints(selectedCombo).price.toFixed(1)}</span>
                </div>
              </div>
              <div className="sticky-actions">
                <button 
                  type="button" 
                  className="btn-sticky-buy-now"
                  onClick={() => {
                    addToCart(selectedCombo, selectedCombo.type);
                    setIsCheckingOut(false);
                    setIsCartOpen(true);
                  }}
                  title="Comprar Ahora"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
                  <span>Comprar Ya</span>
                </button>
              </div>
            </div>
          </div>
        </main>
      )}


      {/* ==================== VIEW 4: DEDICATED ORDERS & TRACKING PAGE ==================== */}
      {view === "pedidos" && (() => {
        // 1. If customer clicked on an order to see its details (Image 2)
        if (selectedOrderForDetail) {
          return (
            <main className="orders-page-wrapper animate-fade-in" style={{ minHeight: '75vh', paddingBottom: '3.5rem' }}>
              {renderKlrOrderDetailScreen(selectedOrderForDetail)}
            </main>
          );
        }

        // 2. Otherwise render the Main Orders Screen (Image 1)
        const inProcessOrders = userOrders.filter(o => o.status === 'Pendiente' || o.status === 'En Proceso');
        const shippedOrders = userOrders.filter(o => o.status === 'En Camino' || o.status === 'Enviado');
        const completedOrders = userOrders.filter(o => o.status === 'Completado' || o.status === 'Entregado');

        // Apply Tab Filter
        let tabFiltered = userOrders.filter(order => {
          if (userOrdersFilter === 'pendientes') return order.status === 'Pendiente' || order.status === 'En Proceso';
          if (userOrdersFilter === 'en_camino') return order.status === 'En Camino' || order.status === 'Enviado';
          if (userOrdersFilter === 'completados') return order.status === 'Completado' || order.status === 'Entregado';
          return true;
        });

        // Apply Search Filter (by ID prefix, customer name, phone, or product item name)
        const q = ordersSearchQuery.trim().toLowerCase();
        const displayOrders = tabFiltered.filter(order => {
          if (!q) return true;
          const matchId = order.id && order.id.toLowerCase().includes(q.replace('#klr-', ''));
          const matchName = order.customer_name && order.customer_name.toLowerCase().includes(q);
          const matchPhone = order.phone && order.phone.includes(q);
          const matchItem = order.items && order.items.some(it => it.name && it.name.toLowerCase().includes(q));
          return matchId || matchName || matchPhone || matchItem;
        });

        return (
          <main className="orders-page-wrapper animate-fade-in" style={{ minHeight: '75vh', paddingBottom: '3.5rem' }}>
            <div className="klr-orders-wrapper">
              
              {/* Header Title (Image 1) */}
              <h1 className="klr-orders-header-title">
                MIS PEDIDOS
              </h1>

              {/* Live Search Input Bar (Image 1) */}
              <div className="klr-search-container">
                <span className="klr-search-icon-left">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                </span>
                <input 
                  type="text"
                  className="klr-search-input-box"
                  placeholder="Buscar por código (#KLR...), producto o celular..."
                  value={ordersSearchQuery}
                  onChange={(e) => setOrdersSearchQuery(e.target.value)}
                />
                {ordersSearchQuery && (
                  <button 
                    type="button" 
                    className="klr-search-clear-btn"
                    onClick={() => setOrdersSearchQuery("")}
                    title="Limpiar búsqueda"
                  >
                    ✕
                  </button>
                )}
              </div>

              {/* Horizontal Filter Tabs with Counter & Active Gold Indicator (Image 1) */}
              <div className="klr-orders-tabs-nav">
                <button 
                  type="button" 
                  className={`klr-order-tab-btn ${userOrdersFilter === 'todos' ? 'active' : ''}`}
                  onClick={() => setUserOrdersFilter('todos')}
                >
                  <span>Todos</span>
                  <span className="klr-tab-count-badge">({userOrders.length})</span>
                </button>
                <button 
                  type="button" 
                  className={`klr-order-tab-btn ${userOrdersFilter === 'pendientes' ? 'active' : ''}`}
                  onClick={() => setUserOrdersFilter('pendientes')}
                >
                  <span>En Proceso</span>
                  <span className="klr-tab-count-badge">({inProcessOrders.length})</span>
                </button>
                <button 
                  type="button" 
                  className={`klr-order-tab-btn ${userOrdersFilter === 'en_camino' ? 'active' : ''}`}
                  onClick={() => setUserOrdersFilter('en_camino')}
                >
                  <span>Enviados</span>
                  <span className="klr-tab-count-badge">({shippedOrders.length})</span>
                </button>
                <button 
                  type="button" 
                  className={`klr-order-tab-btn ${userOrdersFilter === 'completados' ? 'active' : ''}`}
                  onClick={() => setUserOrdersFilter('completados')}
                >
                  <span>Entregados</span>
                  <span className="klr-tab-count-badge">({completedOrders.length})</span>
                </button>
              </div>

              {/* Orders List / Loading / Empty State */}
              {userOrdersLoading ? (
                <div className="premium-panel-card" style={{ textAlign: 'center', padding: '3.5rem 2rem', borderRadius: '20px' }}>
                  <div style={{ border: '3px solid rgba(0,0,0,0.1)', borderTop: '3px solid var(--primary-green)', borderRadius: '50%', width: '36px', height: '36px', animation: 'spin 1s linear infinite', margin: '0 auto 15px auto' }}></div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: 0 }}>Cargando tus compras...</p>
                </div>
              ) : userOrders.length === 0 ? (
                /* Empty state when no orders made yet on this device */
                <div className="empty-orders-friendly-card" style={{ marginBottom: '1.5rem' }}>
                  <div className="empty-orders-icon" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--primary-green)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
                  </div>
                  <h3 style={{ fontWeight: 900, fontSize: '1.25rem', color: 'var(--primary-green)', marginBottom: '8px' }}>
                    {user ? 'Aún no tienes compras registradas' : 'No tienes pedidos recientes en este dispositivo'}
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '1.25rem', maxWidth: '400px', margin: '0 auto 1.25rem' }}>
                    Descubre nuestros combos de bienestar natural Tiens con entrega rápida y pago contraentrega en Bolivia.
                  </p>
                  <button 
                    type="button" 
                    onClick={() => setView("catalog")}
                    className="btn-friendly-shop"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path></svg>
                    Ver Catálogo y Ofertas
                  </button>
                </div>
              ) : displayOrders.length === 0 ? (
                /* Empty search query state */
                <div className="premium-panel-card" style={{ textAlign: 'center', padding: '2.5rem 1.5rem', borderRadius: '18px', color: '#64748b', marginBottom: '1.5rem' }}>
                  <p style={{ fontSize: '1.05rem', fontWeight: 700, margin: '0 0 6px 0', color: 'var(--primary-green)' }}>
                    No se encontraron pedidos
                  </p>
                  <span style={{ fontSize: '0.86rem' }}>
                    {ordersSearchQuery ? `No hay resultados para "${ordersSearchQuery}" en esta pestaña.` : 'No tienes pedidos en este estado.'}
                  </span>
                </div>
              ) : (
                /* List of cards (Image 1) */
                <div className="klr-orders-list-col">
                  {displayOrders.map(order => renderKlrOrderCard(order))}
                </div>
              )}

              {/* Public Guest Search Card (Rastreo de Invitados por Teléfono o Código) */}
              <div className="friendly-order-search-card" style={{ marginTop: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--primary-green)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                  <h3 style={{ margin: 0, fontSize: '0.98rem', color: 'var(--primary-green)', fontWeight: 800 }}>
                    ¿Hiciste un pedido como invitado o desde otro celular?
                  </h3>
                </div>
                <p style={{ margin: '0 0 10px 0', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  Ingresa tu número de celular o código para abrir los detalles de tu compra al instante:
                </p>
                <form onSubmit={handlePublicSearchOrder} style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <input 
                    type="text" 
                    className="friendly-search-input"
                    placeholder="Ej: 77123456 o #KLR-A1B2C3D4"
                    value={publicSearchId}
                    onChange={(e) => setPublicSearchId(e.target.value)}
                  />
                  <button 
                    type="submit" 
                    className="btn-friendly-search-submit"
                    disabled={publicSearchLoading}
                  >
                    {publicSearchLoading ? 'Buscando...' : 'Buscar Pedido'}
                  </button>
                </form>

                {publicSearchError && (
                  <div style={{ background: '#fef2f2', border: '1px solid #fee2e2', color: '#dc2626', padding: '0.65rem 0.9rem', borderRadius: '10px', fontSize: '0.82rem', marginTop: '0.75rem' }}>
                    {publicSearchError}
                  </div>
                )}
              </div>

            </div>
          </main>
        );
      })()}

      {/* ==================== VIEW 5: CORPORATE NOSOTROS PAGE (CLEAN RESPONSIVE) ==================== */}
      {view === "nosotros" && (
        <main className="klr-about-page animate-fade-in">
          {/* 1. Editorial Split Hero */}
          <section className="klr-about-hero">
            <div className="klr-about-hero-copy">
              <span className="klr-about-eyebrow">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                </svg>
                Kaldirev Bolivia • Bienestar & Confianza
              </span>
              <h1 className="klr-about-hero-title">
                Suplementos originales con entrega rápida y empaque seguro
              </h1>
              <p className="klr-about-hero-lead">
                Profesionalizamos la distribución de bienestar natural en Bolivia mediante empaques ecológicos termosellados, despachos ágiles y total transparencia comercial.
              </p>
              <div className="klr-about-hero-actions">
                <button
                  type="button"
                  className="klr-about-btn-primary"
                  onClick={() => setView('catalog')}
                >
                  Explorar Catálogo
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6"></polyline>
                  </svg>
                </button>
                <button
                  type="button"
                  className="klr-about-btn-ghost"
                  onClick={() => { setView('pedidos'); fetchUserOrders(user ? user.id : null); }}
                >
                  Ver Mis Pedidos
                </button>
              </div>
            </div>

            <div className="klr-about-hero-metrics">
              <div className="klr-about-metric-tile">
                <span className="klr-about-metric-num">+1,500</span>
                <span className="klr-about-metric-lbl">Familias atendidas</span>
              </div>
              <div className="klr-about-metric-tile">
                <span className="klr-about-metric-num">100%</span>
                <span className="klr-about-metric-lbl">Empaque eco-sellado</span>
              </div>
              <div className="klr-about-metric-tile">
                <span className="klr-about-metric-num">9 Deptos.</span>
                <span className="klr-about-metric-lbl">Envíos a toda Bolivia</span>
              </div>
              <div className="klr-about-metric-tile">
                <span className="klr-about-metric-num">2–24 hrs</span>
                <span className="klr-about-metric-lbl">Entrega urbana rápida</span>
              </div>
            </div>
          </section>

          {/* 2. Clean Segmented Pill Tabs */}
          <div className="klr-about-tabs-wrap">
            <div className="klr-about-tabs" role="tablist" aria-label="Secciones de Nosotros">
              <button
                type="button"
                role="tab"
                aria-selected={infoActiveTab === 'mision'}
                className={`klr-about-tab ${infoActiveTab === 'mision' ? 'active' : ''}`}
                onClick={() => setInfoActiveTab('mision')}
              >
                Nuestra Esencia
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={infoActiveTab === 'ecologia'}
                className={`klr-about-tab ${infoActiveTab === 'ecologia' ? 'active' : ''}`}
                onClick={() => setInfoActiveTab('ecologia')}
              >
                Empaque Ecológico
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={infoActiveTab === 'legal'}
                className={`klr-about-tab ${infoActiveTab === 'legal' ? 'active' : ''}`}
                onClick={() => setInfoActiveTab('legal')}
              >
                Transparencia Legal
              </button>
            </div>
          </div>

          {/* 3. Tab Panels */}
          <section className="klr-about-panel animate-fade-in">
            {infoActiveTab === 'mision' && (
              <div className="klr-about-stack">
                <div className="klr-about-two-col">
                  <article className="klr-about-feature-card accent-green">
                    <span className="klr-about-card-kicker">Propósito</span>
                    <h3>Nuestra Misión</h3>
                    <p>
                      Proveer un canal logístico y digital de excelencia que modernice la distribución de suplementos de bienestar en Bolivia, garantizando a las familias entregas higiénicas, empaques ecológicos y total claridad comercial.
                    </p>
                  </article>

                  <article className="klr-about-feature-card accent-gold">
                    <span className="klr-about-card-kicker">Proyección</span>
                    <h3>Nuestra Visión</h3>
                    <p>
                      Consolidarnos como la plataforma independiente de logística y distribución de suplementos más confiable de Bolivia, destacando por seriedad operativa, rapidez de entrega y respeto por el medio ambiente.
                    </p>
                  </article>
                </div>

                <div className="klr-about-section-block">
                  <h2 className="klr-about-subheading">Nuestros Pilares de Servicio</h2>
                  <div className="klr-about-values-grid">
                    <div className="klr-about-value-item">
                      <div className="klr-about-icon-circle">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                      </div>
                      <h4>Rigor y Ética</h4>
                      <p>Respetamos las marcas registradas y promovemos información honesta sin diagnósticos falsos ni promesas engañosas.</p>
                    </div>
                    <div className="klr-about-value-item">
                      <div className="klr-about-icon-circle">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"><path d="M2 22C2 22 6 12 12 12C12 12 16 16 22 2C22 2 12 6 12 12C12 12 8 16 2 22Z"></path></svg>
                      </div>
                      <h4>Responsabilidad Verde</h4>
                      <p>Reemplazamos plásticos desechables por cartón corrugado reciclable y papel kraft protector con termosellado higiénico.</p>
                    </div>
                    <div className="klr-about-value-item">
                      <div className="klr-about-icon-circle">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
                      </div>
                      <h4>Rapidez y Cercanía</h4>
                      <p>Entregas en el día en Santa Cruz, envíos a los 9 departamentos y pago simple por QR o al recibir en tu puerta.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {infoActiveTab === 'ecologia' && (
              <div className="klr-about-stack">
                <div className="klr-about-two-col">
                  <div className="klr-about-eco-info">
                    <span className="klr-about-pill-green">Eco-Logística Responsable</span>
                    <h3>Empaques Biodegradables y Seguros</h3>
                    <p>
                      Cuidar tu bienestar no debería dañar el entorno. Por eso despachamos cada pedido con un protocolo libre de plásticos de un solo uso y con precinto inviolable.
                    </p>
                    <ul className="klr-about-checklist">
                      <li><span>✓</span> Cajas de cartón corrugado 100% reciclables y resistentes.</li>
                      <li><span>✓</span> Protección interna en papel kraft natural sin burbujas plásticas.</li>
                      <li><span>✓</span> Cinta adhesiva de papel activada por agua.</li>
                      <li><span>✓</span> Termosellado de seguridad que garantiza producto intacto.</li>
                    </ul>
                  </div>

                  <div className="klr-about-logistics-box">
                    <div className="klr-about-icon-circle large">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>
                    </div>
                    <h4>Distribución Inteligente en Bolivia</h4>
                    <p>
                      Coordinamos entregas urbanas rápidas en Santa Cruz de la Sierra, La Paz y Cochabamba, además de despachos nacionales por courier optimizados para reducir tiempos de espera.
                    </p>
                  </div>
                </div>

                <div className="klr-about-two-col">
                  <div className="klr-about-compare bad">
                    <h4>Despacho Convencional</h4>
                    <p>Bolsas plásticas desechables, burbujas sintéticas y cintas plásticas que tardan siglos en degradarse.</p>
                  </div>
                  <div className="klr-about-compare good">
                    <h4>Estándar Kaldirev Eco-Safe</h4>
                    <p>Cartón reciclable, papel kraft protector, precintos de seguridad y sellos herméticos que protegen tu pedido y el planeta.</p>
                  </div>
                </div>
              </div>
            )}

            {infoActiveTab === 'legal' && (
              <div className="klr-about-stack">
                <div className="klr-about-legal-lead">
                  <h3>Aviso de Autonomía y Cumplimiento</h3>
                  <p>
                    <strong>Kaldirev</strong> es una plataforma digital y logística independiente de comercialización y distribución en Bolivia. No constituimos filial ni representación corporativa directa de la multinacional <strong>Tiens (Tianshi)</strong>; adquirimos legítimamente productos originales para su venta minorista y entrega segura.
                  </p>
                </div>

                <div className="klr-about-two-col">
                  <div className="klr-about-legal-card">
                    <h4>Marcas de Terceros</h4>
                    <p>
                      Todas las marcas y logotipos mencionados (Tiens, Yango, PedidosYa, inDrive, bancos nacionales y pasarelas QR) pertenecen exclusivamente a sus respectivos titulares legales y se citan con fines informativos y logísticos.
                    </p>
                  </div>
                  <div className="klr-about-legal-card">
                    <h4>Deslinde Sanitario</h4>
                    <p>
                      Los suplementos alimenticios comercializados son coadyuvantes nutricionales y de bienestar. No son medicamentos ni sustituyen diagnósticos o tratamientos médicos prescritos por profesionales de la salud.
                    </p>
                  </div>
                </div>

                <div className="klr-about-legal-notice">
                  <strong>Aviso Importante:</strong> Kaldirev prohíbe emitir diagnósticos médicos, prometer curaciones o alterar las indicaciones oficiales establecidas por los registros sanitarios vigentes (SENASAG / UNIMED).
                </div>
              </div>
            )}
          </section>
        </main>
      )}

      {/* ==================== VIEW 6: EXECUTIVE USER ACCOUNT HUB (RESPONSIVE DESKTOP & MOBILE) ==================== */}
      {view === "perfil" && (() => {
        const displayName = personalData.firstName
          ? `${personalData.firstName} ${personalData.lastName}`.trim()
          : (profile?.full_name || formData.name || (user ? user.email.split('@')[0] : 'Cliente Invitado'));
        const displayEmail = user?.email || personalData.email || 'Compra rápida sin necesidad de registro';
        const initialChar = (displayName || 'K').charAt(0).toUpperCase();
        const completedCount = userOrders.filter(o => o.status === 'Completado' || o.status === 'Entregado').length;
        const inProcessCount = userOrders.filter(o => ['Pendiente', 'En Proceso', 'En Camino', 'Enviado'].includes(o.status)).length;
        const latestOrder = userOrders.length > 0 ? userOrders[0] : null;

        return (
          <main className="klr-account-page animate-fade-in">
            {/* Top Bar */}
            <div className="klr-account-header">
              <div>
                <h1 className="klr-account-title">Mi Cuenta</h1>
                <p className="klr-account-subtitle">Seguimiento de pedidos, accesos rápidos y preferencias</p>
              </div>
              <button
                type="button"
                className="klr-account-back-btn"
                onClick={() => setView("catalog")}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 18 9 12 15 6"></polyline>
                </svg>
                <span>Volver a la tienda</span>
              </button>
            </div>

            {profileSubView === 'login' ? (
              /* Clean Centered Login Card */
              <section className="klr-account-login-card animate-fade-in">
                <div className="klr-account-login-top">
                  <button
                    type="button"
                    className="klr-account-icon-back"
                    onClick={() => setProfileSubView('main')}
                    aria-label="Volver a Mi Cuenta"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="15 18 9 12 15 6"></polyline>
                    </svg>
                  </button>
                  <div>
                    <h2>Acceder a mi Cuenta</h2>
                    <p>Sincroniza tus pedidos entre celular y computadora</p>
                  </div>
                </div>

                {authError && (
                  <div className="klr-account-error">{authError}</div>
                )}

                <button
                  type="button"
                  onClick={async () => {
                    setProfileSubView('main');
                    await handleGoogleLogin();
                  }}
                  className="klr-account-google-btn"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.56-2.77c-.98.66-2.23 1.06-3.72 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                  </svg>
                  Continuar con Google
                </button>

                <div className="klr-account-divider">
                  <span>o con tu correo</span>
                </div>

                <form
                  className="klr-account-login-form"
                  onSubmit={async (e) => {
                    await handleEmailLogin(e);
                    setProfileSubView('main');
                  }}
                >
                  <div className="klr-account-field">
                    <label htmlFor="acc-email">Correo electrónico</label>
                    <input
                      id="acc-email"
                      type="email"
                      required
                      placeholder="correo@ejemplo.com"
                      value={authEmail}
                      onChange={(e) => setAuthEmail(e.target.value)}
                    />
                  </div>
                  <div className="klr-account-field">
                    <label htmlFor="acc-pass">Contraseña</label>
                    <input
                      id="acc-pass"
                      type="password"
                      required
                      placeholder="••••••••"
                      value={authPassword}
                      onChange={(e) => setAuthPassword(e.target.value)}
                    />
                  </div>
                  <button
                    type="submit"
                    className="klr-account-submit-btn"
                    disabled={authLoading}
                  >
                    {authLoading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
                  </button>
                </form>
              </section>
            ) : (
              /* Main 2-Column Responsive Hub (Desktop: Sidebar + Main | Mobile: Stacked) */
              <div className="klr-account-grid">
                {/* LEFT COLUMN: Identity Card */}
                <aside className="klr-account-identity-card">
                  <div className="klr-account-identity-banner" />
                  <div className="klr-account-identity-body">
                    <div className="klr-account-avatar-wrap">
                      {profile?.avatar_url ? (
                        <img src={profile.avatar_url} alt={displayName} className="klr-account-avatar-img" />
                      ) : (
                        <div className="klr-account-avatar-fallback">{initialChar}</div>
                      )}
                    </div>

                    <span className={`klr-account-role-pill ${user ? 'verified' : 'guest'}`}>
                      {user ? 'Cliente Verificado' : 'Modo Invitado'}
                    </span>

                    <h2 className="klr-account-name">{displayName}</h2>
                    <p className="klr-account-email">{displayEmail}</p>

                    {!user ? (
                      <button
                        type="button"
                        className="klr-account-login-cta"
                        onClick={() => { setAuthError(""); setProfileSubView('login'); }}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3"/></svg>
                        Iniciar Sesión / Acceder
                      </button>
                    ) : (
                      <button
                        type="button"
                        className="klr-account-logout-btn"
                        onClick={handleLogout}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>
                        Cerrar Sesión
                      </button>
                    )}
                  </div>
                </aside>

                {/* RIGHT COLUMN: Orders + Quick Links + Preferences */}
                <div className="klr-account-main-col">
                  {/* Card 1: Mis Pedidos y Envíos */}
                  <section className="klr-account-card">
                    <div className="klr-account-card-head">
                      <div>
                        <h3>Mis Pedidos y Envíos</h3>
                        <span>Estado actual de tus compras</span>
                      </div>
                      <button
                        type="button"
                        className="klr-account-link-btn"
                        onClick={() => { setSelectedOrderForDetail(null); setUserOrdersFilter('todos'); setView('pedidos'); fetchUserOrders(user ? user.id : null); }}
                      >
                        Ver todos →
                      </button>
                    </div>

                    <div className="klr-account-stats-row">
                      <button
                        type="button"
                        className="klr-account-stat-box green"
                        onClick={() => { setSelectedOrderForDetail(null); setUserOrdersFilter('completados'); setView('pedidos'); }}
                      >
                        <span className="num">{completedCount}</span>
                        <span className="lbl">Entregados</span>
                      </button>
                      <button
                        type="button"
                        className="klr-account-stat-box amber"
                        onClick={() => { setSelectedOrderForDetail(null); setUserOrdersFilter('pendientes'); setView('pedidos'); }}
                      >
                        <span className="num">{inProcessCount}</span>
                        <span className="lbl">En Proceso / Camino</span>
                      </button>
                    </div>

                    <div className="klr-account-order-footer">
                      <div className="klr-account-latest-txt">
                        {latestOrder ? (
                          <>
                            <span className="status-dot" />
                            <span>
                              Último pedido <strong>#KLR-{latestOrder.id.substring(0, 8).toUpperCase()}</strong> • {latestOrder.status || 'Enviado'}
                            </span>
                          </>
                        ) : (
                          <span>Aún no tienes pedidos registrados. Compra rápido y paga al recibir.</span>
                        )}
                      </div>
                      <button
                        type="button"
                        className="klr-account-track-btn"
                        onClick={() => { setSelectedOrderForDetail(null); setUserOrdersFilter('todos'); setView('pedidos'); fetchUserOrders(user ? user.id : null); }}
                      >
                        Rastrear Pedido
                      </button>
                    </div>
                  </section>

                  {/* Card 2: Quick Navigation Tiles (Nosotros + Catálogo) */}
                  <div className="klr-account-shortcuts-grid">
                    <button
                      type="button"
                      className="klr-account-shortcut-card"
                      onClick={() => setView('nosotros')}
                    >
                      <div className="klr-shortcut-icon gold">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
                      </div>
                      <div className="klr-shortcut-copy">
                        <strong>Sobre Nosotros</strong>
                        <span>Garantías, empaque ecológico y respaldo Kaldirev</span>
                      </div>
                      <svg className="klr-shortcut-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9 18 15 12 9 6"></polyline></svg>
                    </button>

                    <button
                      type="button"
                      className="klr-account-shortcut-card"
                      onClick={() => { setActiveCategory("Todos"); setSearchTerm(""); closeComboDetails(); setView('catalog'); }}
                    >
                      <div className="klr-shortcut-icon green">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
                      </div>
                      <div className="klr-shortcut-copy">
                        <strong>Explorar Tienda</strong>
                        <span>Suplementos individuales y packs con descuento</span>
                      </div>
                      <svg className="klr-shortcut-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9 18 15 12 9 6"></polyline></svg>
                    </button>
                  </div>

                  {/* Card 3: Preferences & Support */}
                  <section className="klr-account-card compact">
                    <div className="klr-account-pref-row">
                      <div className="klr-account-pref-left">
                        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
                        <div>
                          <strong>Notificaciones de Envíos</strong>
                          <span>Avisos cuando tu pedido salga a reparto</span>
                        </div>
                      </div>
                      <div className="klr-account-pref-right">
                        <span className={`klr-pref-state ${notificationStatus === 'granted' ? 'on' : ''}`}>
                          {notificationStatus === 'granted' ? 'Activado' : 'Desactivado'}
                        </span>
                        <button
                          type="button"
                          className={`klr-toggle-switch ${notificationStatus === 'granted' ? 'active' : ''}`}
                          onClick={handleNotificationToggle}
                          aria-label="Activar o desactivar notificaciones"
                        >
                          <span className="klr-toggle-knob"></span>
                        </button>
                      </div>
                    </div>

                    <div className="klr-account-pref-divider" />

                    <div className="klr-account-pref-row">
                      <div className="klr-account-pref-left">
                        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
                        <div>
                          <strong>¿Necesitas ayuda con un pedido?</strong>
                          <span>Soporte directo en horario comercial</span>
                        </div>
                      </div>
                      <a
                        href={`https://wa.me/${config.whatsappNumber || '59163488086'}?text=${encodeURIComponent('Hola Kaldirev Bolivia, tengo una consulta sobre mi pedido.')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="klr-account-support-link"
                      >
                        Escribir →
                      </a>
                    </div>
                  </section>
                </div>
              </div>
            )}
          </main>
        );
      })()}
      </div>
      </div>

      {/* SHOPPING CART DRAWER */}
      <div className={`cart-drawer-overlay ${isCartOpen ? 'open' : ''}`} onClick={() => setIsCartOpen(false)}>
        <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
          
          <div className="cart-drawer-header">
            <h3 className="cart-drawer-title">
              {isCheckingOut ? "Datos de Envío & Pago" : "Tu Carrito de Combos"}
            </h3>
            <button className="btn-close-cart" onClick={() => setIsCartOpen(false)} aria-label="Cerrar">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>

          {/* FREE SHIPPING PROGRESS BAR (High-Conversion Incentive) */}
          {(() => {
            const subtotal = getCartTotal();
            const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
            const progressPct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
            const isFree = subtotal >= FREE_SHIPPING_THRESHOLD;
            return (
              <div className="cart-free-shipping-widget" style={{ padding: '0.85rem 1.25rem', background: isFree ? '#f0fdf4' : '#fbf7ee', borderBottom: '1px solid #e2e8f0' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px', fontSize: '0.82rem', fontWeight: 750 }}>
                  <span style={{ color: isFree ? '#166534' : 'var(--primary-green)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>
                    {isFree ? '¡Felicidades! Calificas para ENVÍO GRATIS' : `Faltan Bs. ${remaining.toFixed(1)} para ENVÍO GRATIS`}
                  </span>
                  <span style={{ color: isFree ? '#16a34a' : 'var(--accent-gold)', fontWeight: 800 }}>{progressPct}%</span>
                </div>
                <div style={{ width: '100%', height: '7px', background: '#e2e8f0', borderRadius: '4px', overflow: 'hidden' }}>
                  <div 
                    style={{ 
                      width: `${progressPct}%`, 
                      height: '100%', 
                      background: isFree ? 'linear-gradient(90deg, #16a34a, #22c55e)' : 'linear-gradient(90deg, #c6922b, #10b981)', 
                      transition: 'width 0.4s ease',
                      borderRadius: '4px' 
                    }} 
                  />
                </div>
                {!isFree && subtotal > 0 && (
                  <span style={{ display: 'block', fontSize: '0.74rem', color: '#64748b', marginTop: '4px' }}>
                    Agrega un producto extra para no pagar costo de envío a tu ciudad.
                  </span>
                )}
              </div>
            );
          })()}

          <div className="cart-items-container">
            {isCheckingOut ? (
              /* ==================== STEP 2: CHECKOUT FORM ==================== */
              <div className="checkout-form-container animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <h4 className="checkout-form-title" style={{ margin: 0, fontSize: '1.1rem' }}>Información de Contacto</h4>
                
                {/* Nombre y Celular en fila de 2 columnas */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  <div className="form-group">
                    <label className="form-label" htmlFor="chk-name" style={{ fontSize: '0.82rem', fontWeight: 700 }}>Nombre Completo *</label>
                    <input 
                      type="text" 
                      id="chk-name" 
                      name="customer_name"
                      required
                      className="form-input" 
                      placeholder="Ej. Carlos Mendoza" 
                      value={formData.name} 
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      style={{ padding: '9px 12px', fontSize: '0.9rem' }}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="chk-phone" style={{ fontSize: '0.82rem', fontWeight: 700 }}>WhatsApp / Celular *</label>
                    <input 
                      type="tel" 
                      id="chk-phone" 
                      name="customer_phone"
                      required
                      className="form-input" 
                      placeholder="Ej. 70012345" 
                      value={formData.phone} 
                      onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                      style={{ padding: '9px 12px', fontSize: '0.9rem' }}
                    />
                  </div>
                </div>

                <h4 className="checkout-form-title" style={{ margin: '0.5rem 0 0 0', fontSize: '1.1rem' }}>Datos de Entrega en Bolivia</h4>

                {/* Ciudad de destino */}
                <div className="form-group">
                  <label className="form-label" htmlFor="chk-city" style={{ fontSize: '0.82rem', fontWeight: 700 }}>Ciudad de Destino *</label>
                  <select 
                    id="chk-city" 
                    name="customer_city"
                    className="form-select" 
                    value={formData.city} 
                    onChange={(e) => handleCityChange(e.target.value)}
                    style={{ padding: '9px 12px', fontSize: '0.9rem', height: '42px', fontWeight: 600 }}
                  >
                    <option value="Santa Cruz">Santa Cruz de la Sierra (Envío express en el día - Bs. 12)</option>
                    <option value="La Paz">La Paz / El Alto (Envío rápido - Bs. 15)</option>
                    <option value="Cochabamba">Cochabamba (Envío rápido - Bs. 15)</option>
                    <option value="Sucre">Sucre (Envío Nacional Courier/Flota - Bs. 15)</option>
                    <option value="Tarija">Tarija (Envío Nacional Courier/Flota - Bs. 15)</option>
                    <option value="Oruro">Oruro (Envío Nacional Courier/Flota - Bs. 15)</option>
                    <option value="Potosí">Potosí (Envío Nacional Courier/Flota - Bs. 15)</option>
                    <option value="Beni">Beni / Trinidad (Envío Nacional - Bs. 15)</option>
                    <option value="Pando">Pando / Cobija (Envío Nacional - Bs. 15)</option>
                    <option value="Montero">Montero / Provincias Santa Cruz (Envío rápido - Bs. 15)</option>
                  </select>
                </div>

                {/* Dirección de entrega */}
                <div className="form-group">
                  <label className="form-label" htmlFor="chk-address" style={{ fontSize: '0.82rem', fontWeight: 700 }}>Dirección (Calle, Número, Zona o Barrio) *</label>
                  <input 
                    type="text" 
                    id="chk-address" 
                    name="customer_address"
                    required
                    className="form-input" 
                    placeholder="Ej. Barrio Equipetrol, Calle 5 #120" 
                    value={formData.address} 
                    onChange={(e) => setFormData(prev => ({ ...prev, address: e.target.value }))}
                    style={{ padding: '9px 12px', fontSize: '0.9rem' }}
                  />
                  {/* Botón opcional de GPS */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '6px' }}>
                    <button
                      type="button"
                      onClick={handleGetLocation}
                      style={{ 
                        background: formData.gpsCoordinates ? '#e6f4ea' : '#f8fafc', 
                        border: '1px solid ' + (formData.gpsCoordinates ? '#a8dab5' : '#cbd5e1'), 
                        color: formData.gpsCoordinates ? '#137333' : '#334155',
                        borderRadius: '6px', 
                        padding: '5px 10px', 
                        fontSize: '0.78rem', 
                        cursor: 'pointer', 
                        display: 'inline-flex', 
                        alignItems: 'center', 
                        gap: '5px',
                        fontWeight: 600
                      }}
                    >
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                      {formData.gpsCoordinates ? 'GPS Adjuntado con Éxito' : 'Adjuntar mi ubicación GPS exacta (Opcional)'}
                    </button>
                    {formData.gpsCoordinates && (
                      <button type="button" style={{ border: 'none', background: 'none', color: '#d93025', cursor: 'pointer', fontSize: '0.78rem', fontWeight: 'bold' }} onClick={() => setFormData(prev => ({ ...prev, gpsCoordinates: '', address: prev.address === "📍 Dirección vía Ubicación GPS (Entregar en este punto exacto)" ? "" : prev.address }))}>
                        Quitar
                      </button>
                    )}
                  </div>
                </div>

                <h4 className="checkout-form-title" style={{ margin: '0.5rem 0 0 0', fontSize: '1.1rem' }}>Forma de Pago</h4>

                <div className="form-group">
                  <label className="form-label" htmlFor="chk-payment" style={{ fontSize: '0.82rem', fontWeight: 700 }}>Método de Pago Preferido *</label>
                  <select 
                    id="chk-payment" 
                    name="payment_method"
                    className="form-select" 
                    value={formData.paymentMethod} 
                    onChange={(e) => setFormData(prev => ({ ...prev, paymentMethod: e.target.value }))}
                    style={{ padding: '9px 12px', fontSize: '0.9rem', height: '42px', fontWeight: 600 }}
                  >
                    <option value="Contraentrega">Pago al Recibir (Efectivo o QR al repartidor en tu puerta)</option>
                    <option value="Pago QR Directo">Pago Anticipado por QR Simple Bancario (Nacional)</option>
                  </select>
                  <p style={{ margin: '6px 0 0 0', fontSize: '0.78rem', color: '#475569', lineHeight: '1.4' }}>
                    {formData.paymentMethod === 'Contraentrega' 
                      ? '✓ Pagas en efectivo o por transferencia QR cuando el repartidor llegue a tu dirección con el producto en mano.'
                      : '✓ Te enviaremos el código QR oficial de Kaldirev a tu WhatsApp para confirmar tu pedido antes del despacho.'}
                  </p>
                </div>

                {/* Trust & Guarantee Badges for Guest Buyers */}
                <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '12px', marginTop: '6px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                    <strong style={{ fontSize: '0.85rem', color: 'var(--primary-green)' }}>Garantía Kaldirev Bolivia</strong>
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '0.78rem', color: 'var(--text-dark)', lineHeight: '1.45' }}>
                    <li><strong>Sin Registro Obligatorio:</strong> Puedes ordenar directo en 30 segundos.</li>
                    <li><strong>Pagas al Recibir:</strong> En Santa Cruz recibes en el día y pagas en puerta.</li>
                    <li><strong>Sellado de Seguridad:</strong> Bolsa Kraft con termosellado manual de fábrica.</li>
                    <li><strong>Atención Personalizada:</strong> Seguimiento inmediato de tu pedido por WhatsApp.</li>
                  </ul>
                </div>

                {/* Stock Warning inside checkout form */}
                {(() => {
                  const outOfStockItems = getOutOfStockItemsForCity(formData.city);
                  if (outOfStockItems.length > 0) {
                    return (
                      <div style={{ background: '#ffeeee', border: '1px solid #ffcccc', color: '#cc0000', padding: '10px', borderRadius: '8px', fontSize: '0.82rem', marginTop: '10px', fontWeight: 600 }}>
                        Los siguientes combos no tienen stock suficiente en {formData.city}:
                        <ul style={{ paddingLeft: '15px', marginTop: '4px' }}>
                          {outOfStockItems.map(item => (
                            <li key={item.id}>{item.name} (Requerido: {item.quantity})</li>
                          ))}
                        </ul>
                        Por favor, reduzca cantidades en el carrito o cambie de ciudad.
                      </div>
                    );
                  }
                  return null;
                })()}
              </div>
            ) : (
              /* ==================== STEP 1: CART LIST ==================== */
              cart.length === 0 ? (
                <div className="cart-empty-state" style={{ padding: '2rem 1rem', textAlign: 'center' }}>
                  <div style={{ color: 'var(--primary-green)', opacity: 0.3, marginBottom: '0.75rem', display: 'flex', justifyContent: 'center' }}>
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="9" cy="21" r="1"></circle>
                      <circle cx="20" cy="21" r="1"></circle>
                      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                    </svg>
                  </div>
                  <p style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--primary-green)' }}>Tu carrito está vacío</p>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>¿No sabes por dónde empezar? Descubre nuestros recomendados:</p>
                  
                  <div className="cart-recommendations" style={{ display: 'flex', flexDirection: 'column', gap: '10px', textAlign: 'left' }}>
                    {products.slice(0, 3).map(prod => (
                      <div key={prod.id} style={{ display: 'flex', alignItems: 'center', gap: '10px', background: '#f8fafc', padding: '8px 12px', borderRadius: '10px', border: '1px solid #ebdcc9' }}>
                        <img src={resolveAssetUrl(getProductImage(prod.id))} alt={getProductAlt(prod.name)} style={{ width: '40px', height: '40px', objectFit: 'contain' }} loading="lazy" />
                        <div style={{ flexGrow: 1 }}>
                          <div style={{ fontSize: '0.82rem', fontWeight: 'bold', color: 'var(--text-dark)' }}>{prod.name}</div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--accent-gold)', fontWeight: 'bold' }}>Bs. {parseFloat(prod.price_bs).toFixed(1)}</div>
                        </div>
                        <button
                          type="button"
                          className="btn-add-cart"
                          style={{ padding: '4px 10px', fontSize: '0.75rem', width: 'auto' }}
                          onClick={() => addToCart(prod, 'product')}
                        >
                          + Añadir
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                cart.map(item => (
                  <div className="cart-item" key={item.cartItemId}>
                    <div className="cart-item-image">
                      {item.image_url ? (
                        isVideoUrl(item.image_url) ? (
                          <video src={resolveAssetUrl(item.image_url)} muted style={{ width: '45px', height: '65px', objectFit: 'contain', borderRadius: '4px' }} />
                        ) : (
                          <img src={resolveAssetUrl(item.image_url)} alt={getProductAlt(item.name)} style={{ width: '45px', height: '65px', objectFit: 'contain' }} loading="lazy" />
                        )
                      ) : (
                        <div className="doypack-illustration" style={{ width: '30px', height: '45px', borderRadius: '4px', borderWidth: '1px' }}>
                          <div className="doypack-zipper" style={{ top: '4px', height: '2px' }}></div>
                        </div>
                      )}
                    </div>
                    <div className="cart-item-details">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div>
                          <p className="cart-item-name" style={{ fontSize: '0.95rem' }}>{item.name}</p>
                          <span className="cart-item-meta" style={{ fontSize: '0.75rem' }}>Kraft Termosellado</span>
                        </div>
                        <button 
                          style={{ background: 'none', border: 'none', color: '#ff4d4d', cursor: 'pointer', padding: '2px' }}
                          onClick={() => removeFromCart(item.cartItemId)}
                          aria-label="Eliminar producto"
                        >
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="3 6 5 6 21 6"></polyline>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                          </svg>
                        </button>
                      </div>
                      <div className="cart-item-bottom">
                        <div className="cart-quantity-controls">
                          <button className="btn-qty" onClick={() => updateQuantity(item.cartItemId, -1)}>-</button>
                          <span className="qty-val">{item.quantity}</span>
                          <button className="btn-qty" onClick={() => updateQuantity(item.cartItemId, 1)}>+</button>
                        </div>
                        {(() => {
                          const { price } = getEffectivePriceAndPoints(item, profile?.role);
                          return (
                            <span className="cart-item-price" style={{ fontSize: '1.1rem' }}>
                              Bs. {(price * item.quantity).toFixed(1)}
                            </span>
                          );
                        })()}
                      </div>
                    </div>
                  </div>
                ))
              )
            )}
          </div>

          {cart.length > 0 && (
            <div className="cart-drawer-footer">

              <div className="summary-row" style={{ fontSize: '1.05rem' }}>
                <span>Subtotal:</span>
                <span>Bs. {getCartTotal().toFixed(1)}</span>
              </div>
              
              {isCheckingOut ? (
                <>
                  <div className="summary-row" style={{ fontSize: '1.05rem' }}>
                    <span>Costo de Envío ({formData.deliveryMethod === 'Retiro en Oficina' ? 'Sucursal' : formData.city}):</span>
                    <span style={{ color: getShippingCost(formData.city) === 0 ? '#16a34a' : 'inherit', fontWeight: 700 }}>
                      {getShippingCost(formData.city) === 0 ? "¡Gratis!" : `Bs. ${getShippingCost(formData.city).toFixed(1)}`}
                    </span>
                  </div>
                  <div className="summary-row total" style={{ fontSize: '1.35rem' }}>
                    <span>Total a pagar:</span>
                    <span>
                      Bs. {(getCartTotal() + getShippingCost(formData.city)).toFixed(1)}
                    </span>
                  </div>
                  
                  <div className="checkout-steps">
                    <button 
                      className={`btn-checkout ${formData.paymentMethod !== 'Pago QR Directo' ? 'whatsapp' : ''}`}
                      style={{ fontSize: '1.05rem', padding: '0.95rem 1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }} 
                      onClick={handleCreateOrderCheckout}
                      disabled={isSubmittingOrder}
                    >
                      {isSubmittingOrder ? (
                        <span>Procesando Pedido...</span>
                      ) : (
                        <>
                          {formData.paymentMethod === 'Pago QR Directo' ? (
                            <>
                              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                                <rect x="7" y="7" width="3" height="3"></rect>
                                <rect x="14" y="7" width="3" height="3"></rect>
                                <rect x="7" y="14" width="3" height="3"></rect>
                                <rect x="14" y="14" width="3" height="3"></rect>
                              </svg>
                              <span>Generar QR para Pago</span>
                            </>
                          ) : (
                            <>
                              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
                                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.59-4.846c1.666.988 3.311 1.485 5.243 1.486 5.542.004 10.057-4.51 10.06-10.055.002-2.686-1.043-5.212-2.94-7.11s-4.426-2.943-7.11-2.943c-5.542 0-10.056 4.51-10.06 10.056-.001 2.01.536 3.69 1.547 5.356l-.99 3.616 3.733-.979zm11.332-6.862c-.3-.15-1.77-.875-2.04-.972-.27-.099-.47-.15-.67.15-.2.3-.77.975-.94 1.17-.18.195-.36.225-.66.075-.3-.15-1.27-.47-2.42-1.493-.89-.797-1.5-1.78-1.67-2.08-.18-.3-.02-.46.13-.61.135-.135.3-.35.45-.525.15-.175.2-.3.3-.5.1-.2.05-.375-.025-.525-.075-.15-.67-1.62-.92-2.22-.242-.58-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.2 0-.525.075-.8.375-.275.3-1.05 1.025-1.05 2.5 0 1.475 1.075 2.9 1.225 3.1.15.2 2.11 3.22 5.11 4.525.714.31 1.272.496 1.706.635.717.227 1.37.195 1.885.118.575-.085 1.77-.725 2.02-1.39.25-.665.25-1.235.175-1.35-.075-.115-.275-.185-.575-.335z"/>
                              </svg>
                              <span>Confirmar Pedido (Pagas al Recibir)</span>
                            </>
                          )}
                        </>
                      )}
                    </button>
                    
                    <button 
                      type="button" 
                      className="btn-add-cart" 
                      style={{ 
                        marginTop: '8px', 
                        background: '#25D366', 
                        color: 'white', 
                        border: 'none', 
                        borderRadius: '8px', 
                        padding: '0.75rem', 
                        fontSize: '0.9rem', 
                        fontWeight: 700, 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center', 
                        gap: '8px', 
                        cursor: 'pointer' 
                      }}
                      onClick={handleDirectWhatsAppCheckout}
                    >
                      <span>Coordinar Directo por WhatsApp</span>
                    </button>

                    <button 
                      type="button" 
                      className="btn-back-to-cart" 
                      onClick={() => setIsCheckingOut(false)}
                      style={{ marginTop: '8px' }}
                    >
                      Volver al Carrito
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="summary-row" style={{ fontSize: '1.05rem' }}>
                    <span>Empaque con Sello Kaldirev:</span>
                    <span style={{ color: '#276e49', fontWeight: 600 }}>Gratis</span>
                  </div>
                  <div className="summary-row total" style={{ fontSize: '1.35rem' }}>
                    <span>Total estimado:</span>
                    <span>Bs. {getCartTotal().toFixed(1)}</span>
                  </div>
                  
                  <div className="checkout-steps">
                    <button 
                      type="button" 
                      className="btn-checkout" 
                      style={{ 
                        width: '100%',
                        background: '#25D366', 
                        color: 'white', 
                        border: 'none', 
                        borderRadius: '12px', 
                        padding: '1rem', 
                        fontSize: '1.05rem', 
                        fontWeight: 900, 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center', 
                        gap: '10px', 
                        cursor: 'pointer',
                        boxShadow: '0 4px 14px rgba(37, 211, 102, 0.35)',
                        transition: 'all 0.2s ease'
                      }} 
                      onClick={handleDirectWhatsAppCheckout}
                      disabled={isSubmittingOrder}
                    >
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.59-4.846c1.666.988 3.311 1.485 5.243 1.486 5.542.004 10.057-4.51 10.06-10.055.002-2.686-1.043-5.212-2.94-7.11s-4.426-2.943-7.11-2.943c-5.542 0-10.056 4.51-10.06 10.056-.001 2.01.536 3.69 1.547 5.356l-.99 3.616 3.733-.979zm11.332-6.862c-.3-.15-1.77-.875-2.04-.972-.27-.099-.47-.15-.67.15-.2.3-.77.975-.94 1.17-.18.195-.36.225-.66.075-.3-.15-1.27-.47-2.42-1.493-.89-.797-1.5-1.78-1.67-2.08-.18-.3-.02-.46.13-.61.135-.135.3-.35.45-.525.15-.175.2-.3.3-.5.1-.2.05-.375-.025-.525-.075-.15-.67-1.62-.92-2.22-.242-.58-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.2 0-.525.075-.8.375-.275.3-1.05 1.025-1.05 2.5 0 1.475 1.075 2.9 1.225 3.1.15.2 2.11 3.22 5.11 4.525.714.31 1.272.496 1.706.635.717.227 1.37.195 1.885.118.575-.085 1.77-.725 2.02-1.39.25-.665.25-1.235.175-1.35-.075-.115-.275-.185-.575-.335z"/>
                      </svg>
                      <span>{isSubmittingOrder ? "Conectando con WhatsApp..." : "Pedir por WhatsApp (Pagar al Recibir)"}</span>
                    </button>
                    <span style={{ display: 'block', textAlign: 'center', fontSize: '0.76rem', color: '#64748b', marginTop: '6px' }}>
                      ⚡ Sin llenar formularios largos. Nos pasas tu ubicación por WhatsApp y te lo despachamos por Yango o delivery directo a tu puerta.
                    </span>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* GUEST OR LOGIN PROMPT MODAL */}
      {showLoginPrompt && (
        <div className="auth-modal-overlay open" onClick={() => setShowLoginPrompt(false)}>
          <div className="auth-modal" style={{ maxWidth: '400px', padding: '2rem', textAlign: 'center' }} onClick={(e) => e.stopPropagation()}>
            <button className="auth-modal-close" onClick={() => setShowLoginPrompt(false)} aria-label="Cerrar">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem', color: 'var(--accent-gold)' }}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--primary-green)', marginBottom: '0.75rem' }}>
              ¿Deseas iniciar sesión?
            </h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: '1.4', marginBottom: '1.5rem' }}>
              Te sugerimos ingresar a tu cuenta para guardar tu ubicación de entrega automáticamente. O puedes continuar como invitado si prefieres realizar tu compra rápido.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <button
                type="button"
                className="btn-add-cart"
                style={{ width: '100%', padding: '0.75rem', background: 'var(--primary-green)', border: 'none', color: 'white', fontWeight: 800, borderRadius: '8px', cursor: 'pointer' }}
                onClick={() => {
                  setShowLoginPrompt(false);
                  setIsAuthModalOpen(true);
                  setAuthMode('login');
                  setAuthError('');
                }}
              >
                Iniciar Sesión / Registrarse
              </button>
              <button
                type="button"
                className="btn-details-back"
                style={{ width: '100%', padding: '0.75rem', border: '1px solid var(--border-color)', background: 'transparent', color: 'var(--text-dark)', fontWeight: 700, borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px' }}
                onClick={() => {
                  setShowLoginPrompt(false);
                  if (pendingCartItem) {
                    addToCart(pendingCartItem.item, pendingCartItem.type, true);
                    setPendingCartItem(null);
                  }
                }}
              >
                Continuar como Invitado
              </button>
            </div>
          </div>
        </div>
      )}

      {/* AUTHENTICATION MODAL (GOOGLE + EMAIL/PASSWORD) */}
      {isAuthModalOpen && (
        <div className="auth-modal-overlay open" onClick={() => setIsAuthModalOpen(false)}>
          <div className="auth-modal" onClick={(e) => e.stopPropagation()}>
            <button className="auth-modal-close" onClick={() => setIsAuthModalOpen(false)} aria-label="Cerrar modal">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>

            <div className="auth-modal-header">
              <h2><span className="brand-kaldi">Kaldi</span><span className="brand-rev">rev</span> Bolivia</h2>
              <p>Únete o ingresa para registrar tus datos de envío e historial de compras.</p>
            </div>

            <div className="auth-modal-tabs">
              <button 
                type="button"
                className={`auth-tab ${authMode === 'login' ? 'active' : ''}`}
                onClick={() => { setAuthMode('login'); setAuthError(""); }}
              >
                Iniciar Sesión
              </button>
              <button 
                type="button"
                className={`auth-tab ${authMode === 'signup' ? 'active' : ''}`}
                onClick={() => { setAuthMode('signup'); setAuthError(""); }}
              >
                Crear Cuenta
              </button>
            </div>

            {authError && <div className="auth-error-banner">{authError}</div>}

            <form onSubmit={authMode === 'login' ? handleEmailLogin : handleEmailSignup} className="auth-modal-form">
              {authMode === 'signup' && (
                <div className="form-group">
                  <label className="form-label" htmlFor="authName">Nombre Completo *</label>
                  <input
                    type="text"
                    id="authName"
                    required
                    className="form-input"
                    placeholder="Ej. Juan Pérez"
                    value={authName}
                    onChange={(e) => setAuthName(e.target.value)}
                  />
                </div>
              )}

              <div className="form-group">
                <label className="form-label" htmlFor="authEmail">Correo Electrónico *</label>
                <input
                  type="email"
                  id="authEmail"
                  required
                  className="form-input"
                  placeholder="ejemplo@correo.com"
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="authPassword">Contraseña *</label>
                <input
                  type="password"
                  id="authPassword"
                  required
                  minLength="6"
                  className="form-input"
                  placeholder="Mínimo 6 caracteres"
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                />
              </div>

              <button type="submit" className="btn-auth-submit" disabled={authLoading}>
                {authLoading ? 'Procesando...' : authMode === 'login' ? 'Ingresar con Correo' : 'Registrar Cuenta'}
              </button>
            </form>

            <div className="auth-divider">
              <span>O</span>
            </div>

            <button 
              type="button" 
              className="btn-google-login-modal" 
              onClick={() => { handleGoogleLogin(); setIsAuthModalOpen(false); }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style={{ marginRight: '8px', verticalAlign: 'middle', display: 'inline-block' }}>
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
              </svg>
              <span>Acceder rápido con Gmail</span>
            </button>
          </div>
        </div>
      )}

      {/* SUCCESS MODAL */}
      <div className={`success-modal-overlay ${showSuccessModal ? 'open' : ''}`}>
        <div className="success-modal">
          <div className="success-icon" style={{ background: '#eef6f2', color: 'var(--primary-green)' }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          </div>
          <h3 className="success-title">¡Pedido Registrado y Enviado!</h3>
          <p className="success-desc" style={{ fontSize: '1.05rem', lineHeight: '1.5' }}>
            Hemos registrado tu pedido en nuestra base de datos. Se ha abierto tu WhatsApp para que confirmemos tu despacho y coordinemos el delivery. Por favor envía el mensaje en WhatsApp.
          </p>
          <button className="btn-success-close" onClick={confirmOrderSuccess}>
            Entendido, Excelente
          </button>
        </div>
      </div>

      {/* MODAL OFICIAL DE PAGO QR SIMPLE BOLIVIA */}
      {isQrModalOpen && qrModalOrder && (
        <div className="success-modal-overlay open" style={{ zIndex: 1100 }}>
          <div className="success-modal" style={{ maxWidth: '460px', padding: '1.75rem', textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
              <h3 style={{ margin: 0, fontSize: '1.2rem', color: 'var(--primary-green)', fontWeight: 'bold' }}>Pago por QR Simple (Bolivia)</h3>
              <span style={{ fontSize: '0.78rem', background: '#dcfce7', color: '#166534', padding: '3px 8px', borderRadius: '12px', fontWeight: 'bold' }}>Cualquier Banco</span>
            </div>

            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '0.85rem', lineHeight: '1.4' }}>
              Abre la app de tu banco (BCP, BNB, Banco Unión, Mercantil, GanaMóvil, etc.), escanea el código QR y transfiere el monto exacto:
            </p>

            {/* QR SIMPLE CODE DISPLAY */}
            <div style={{ background: '#faf9f6', padding: '1rem', borderRadius: '12px', display: 'inline-block', border: '2px solid var(--accent-gold)', marginBottom: '1rem', position: 'relative' }}>
              <div style={{ background: 'white', padding: '10px', borderRadius: '8px', boxShadow: '0 4px 10px rgba(0,0,0,0.06)' }}>
                <img 
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(`KALDIREV BOLIVIA - PEDIDO #${qrModalOrder.id.substring(0, 8).toUpperCase()} - MONTO BS ${qrModalOrder.total_bs}`)}`} 
                  alt="Código QR Simple Kaldirev" 
                  style={{ display: 'block', margin: '0 auto', width: '190px', height: '190px' }}
                />
              </div>
              
              <div style={{ marginTop: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', fontSize: '0.78rem', color: '#15803d', fontWeight: 'bold' }}>
                <span className="live-indicator-dot" style={{ width: '8px', height: '8px', background: '#16a34a', borderRadius: '50%', display: 'inline-block' }}></span>
                QR Simple Habilitado para Todo el País
              </div>
            </div>

            <div style={{ background: 'var(--accent-gold-light)', padding: '0.85rem', borderRadius: '10px', marginBottom: '1rem', textAlign: 'left' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.92rem', marginBottom: '4px' }}>
                <span style={{ color: 'var(--text-muted)' }}>Monto a Transferir:</span>
                <strong style={{ color: 'var(--primary-green)', fontSize: '1.15rem' }}>Bs. {parseFloat(qrModalOrder.total_bs).toFixed(1)}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                <span>Beneficiario / Concepto:</span>
                <strong style={{ color: '#1e293b' }}>Kaldirev Bolivia • Pedido #{qrModalOrder.id.substring(0, 8).toUpperCase()}</strong>
              </div>
            </div>

            <p style={{ fontSize: '0.8rem', color: '#64748b', margin: '0 0 1rem 0' }}>
              Una vez realizada tu transferencia, haz clic en el botón verde de abajo para abrir WhatsApp y adjuntar tu captura de pago.
            </p>

            <button 
              type="button" 
              className="btn-whatsapp-submit" 
              style={{ width: '100%', padding: '0.9rem', fontSize: '1rem', background: '#25D366', color: 'white', borderRadius: '8px', cursor: 'pointer', border: 'none', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '0.6rem', boxShadow: '0 4px 12px rgba(37,211,102,0.25)' }}
              onClick={handleConfirmQrTransfer}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.59-4.846c1.666.988 3.311 1.485 5.243 1.486 5.542.004 10.057-4.51 10.06-10.055.002-2.686-1.043-5.212-2.94-7.11s-4.426-2.943-7.11-2.943c-5.542 0-10.056 4.51-10.06 10.056-.001 2.01.536 3.69 1.547 5.356l-.99 3.616 3.733-.979zm11.332-6.862c-.3-.15-1.77-.875-2.04-.972-.27-.099-.47-.15-.67.15-.2.3-.77.975-.94 1.17-.18.195-.36.225-.66.075-.3-.15-1.27-.47-2.42-1.493-.89-.797-1.5-1.78-1.67-2.08-.18-.3-.02-.46.13-.61.135-.135.3-.35.45-.525.15-.175.2-.3.3-.5.1-.2.05-.375-.025-.525-.075-.15-.67-1.62-.92-2.22-.242-.58-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.2 0-.525.075-.8.375-.275.3-1.05 1.025-1.05 2.5 0 1.475 1.075 2.9 1.225 3.1.15.2 2.11 3.22 5.11 4.525.714.31 1.272.496 1.706.635.717.227 1.37.195 1.885.118.575-.085 1.77-.725 2.02-1.39.25-.665.25-1.235.175-1.35-.075-.115-.275-.185-.575-.335z"/>
              </svg>
              Ya Transferí • Enviar Comprobante por WhatsApp
            </button>

            <button 
              type="button" 
              className="btn-back-to-cart" 
              style={{ width: '100%', padding: '0.75rem', background: 'transparent', color: 'var(--text-muted)', border: '1px solid var(--border-color)', borderRadius: '8px', cursor: 'pointer', fontSize: '0.85rem' }} 
              onClick={() => {
                setIsQrModalOpen(false);
                setQrModalOrder(null);
              }}
            >
              Cerrar y Volver
            </button>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer>
        <div className="footer-grid">
          <div className="footer-info-col">
            <h3><span className="brand-kaldi">Kaldi</span><span className="brand-rev">rev</span></h3>
            <p className="footer-info-desc">
              Bienestar & Energía. Packs exclusivos de suplementos en Santa Cruz de la Sierra, Bolivia. Empacado con termosellado manual de seguridad.
            </p>
            <div className="footer-tags">
              <span className="footer-tag">Social Commerce</span>
              <span className="footer-tag">Termosellado</span>
              <span className="footer-tag">Santa Cruz</span>
            </div>

            {/* Redes Sociales en Footer */}
            <div style={{ display: 'flex', gap: '10px', marginTop: '1.25rem' }}>
              <a href="https://www.facebook.com/share/1DNC7YMQ81/" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(235,220,201,0.15)', color: 'var(--accent-gold)', transition: 'all 0.2s' }} onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--accent-gold)'; e.currentTarget.style.color = 'var(--primary-green)'; }} onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(235,220,201,0.15)'; e.currentTarget.style.color = 'var(--accent-gold)'; }} title="Facebook">
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
                </svg>
              </a>
              <a href="https://www.instagram.com/kaldirev?igsh=czF1enQ0d2VxcGh5" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(235,220,201,0.15)', color: 'var(--accent-gold)', transition: 'all 0.2s' }} onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--accent-gold)'; e.currentTarget.style.color = 'var(--primary-green)'; }} onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(235,220,201,0.15)'; e.currentTarget.style.color = 'var(--accent-gold)'; }} title="Instagram">
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
                </svg>
              </a>
              <a href="https://www.tiktok.com/@kaldirev?_r=1&_t=ZS-98qrZwvHN6z" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(235,220,201,0.15)', color: 'var(--accent-gold)', transition: 'all 0.2s' }} onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--accent-gold)'; e.currentTarget.style.color = 'var(--primary-green)'; }} onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(235,220,201,0.15)'; e.currentTarget.style.color = 'var(--accent-gold)'; }} title="TikTok">
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.86-.74-3.95-1.72-.1.08-.21.17-.31.25-.02 3.86-.01 7.72-.02 11.58-.15 2.18-.84 4.39-2.42 5.92-1.74 1.78-4.32 2.58-6.77 2.23-2.61-.26-5.07-1.89-6.22-4.29-1.28-2.58-1.07-5.91.56-8.28 1.44-2.14 4.01-3.41 6.61-3.21v4.07c-1.39-.12-2.84.44-3.56 1.65-.77 1.2-.57 2.92.46 3.91.95.96 2.53 1.11 3.63.36.76-.49 1.19-1.39 1.21-2.3.03-3.69.01-7.39.02-11.08-.03-2.22.42-4.5 1.83-6.22C10.53 1.05 11.53.44 12.525.02z"/>
                </svg>
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="footer-col-title">Combos Populares</h4>
            <ul className="footer-links">
              <li><a href="#" onClick={(e) => { e.preventDefault(); setActiveCategory("Energía"); closeComboDetails(); }}>Kit Energía Diaria</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); setActiveCategory("Bienestar"); closeComboDetails(); }}>Kit Bienestar & Huesos</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); setActiveCategory("Saludable"); closeComboDetails(); }}>Kit Antojo Saludable</a></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-col-title">Atención y Soporte</h4>
            <ul className="footer-links">
              <li>Lunes a Sábado: 8:00 AM - 8:00 PM</li>
              <li>Entregas a domicilio por delivery en Santa Cruz</li>
              <li>Pago Contraentrega QR / Transferencia</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '1rem 0' }}>
          <p style={{ margin: 0, textAlign: 'center', fontSize: '0.85rem', color: '#94a3b8' }}>© {new Date().getFullYear()} Kaldirev Bolivia • Distribuidor Autorizado Tiens. Todos los derechos reservados.</p>
        </div>
      </footer>

      {/* SOCIAL PROOF FLOAT NOTIFICATION POPUP */}
      {socialProofOrder && (
        <div 
          className="social-proof-toast"
          style={{ 
            background: 'white', 
            borderLeft: '4px solid var(--primary-green)', 
            borderRadius: '8px', 
            boxShadow: '0 4px 15px rgba(0,0,0,0.1)', 
            padding: '10px 14px', 
            display: 'flex', 
            alignItems: 'center', 
            gap: '10px', 
            zIndex: 1000
          }}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#2e7d32" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-dark)', textAlign: 'left', flexGrow: 1 }}>
            <strong>{socialProofOrder.name}</strong> ({socialProofOrder.city}) compró <strong style={{ color: 'var(--primary-green)' }}>{socialProofOrder.item}</strong> • <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>{socialProofOrder.time}</span>
          </span>
          <button 
            type="button" 
            style={{ 
              background: 'none', 
              border: 'none', 
              fontSize: '18px', 
              color: '#bbb', 
              cursor: 'pointer', 
              padding: '0 4px', 
              lineHeight: '1',
              fontWeight: 'bold',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'color 0.2s'
            }}
            onMouseEnter={(e) => e.target.style.color = '#ef4444'}
            onMouseLeave={(e) => e.target.style.color = '#bbb'}
            onClick={() => setSocialProofOrder(null)}
            title="Cerrar"
          >
            ×
          </button>
        </div>
      )}

      {/* NOSOTROS & DOSSIER LEGAL MODAL */}
      {isInfoModalOpen && (
        <div className="modal-backdrop" style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1100, padding: '1rem' }} onClick={() => setIsInfoModalOpen(false)}>
          <div className="modal-content" style={{ background: 'white', borderRadius: '16px', width: '100%', maxWidth: '650px', maxHeight: '85vh', display: 'flex', flexDirection: 'column', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.25)', animation: 'slideUp 0.3s ease-out' }} onClick={(e) => e.stopPropagation()}>
            
            {/* Modal Header */}
            <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid #ebdcc9', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--primary-green)', color: 'white' }}>
              <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 800, color: 'white' }}>Dossier & Información Corporativa</h3>
              <button style={{ background: 'none', border: 'none', color: 'white', fontSize: '24px', cursor: 'pointer', lineHeight: 1 }} onClick={() => setIsInfoModalOpen(false)}>×</button>
            </div>

            {/* Modal Tabs */}
            <div style={{ display: 'flex', borderBottom: '1px solid #ebdcc9', background: '#fcfbf7' }}>
              <button 
                type="button" 
                style={{ flex: 1, padding: '12px', border: 'none', borderBottom: infoActiveTab === 'mision' ? '3px solid var(--accent-gold)' : 'none', background: 'none', fontSize: '0.92rem', fontWeight: 700, color: infoActiveTab === 'mision' ? 'var(--primary-green)' : 'var(--text-muted)', cursor: 'pointer' }}
                onClick={() => setInfoActiveTab('mision')}
              >
                Misión, Visión y Valores
              </button>
              <button 
                type="button" 
                style={{ flex: 1, padding: '12px', border: 'none', borderBottom: infoActiveTab === 'legal' ? '3px solid var(--accent-gold)' : 'none', background: 'none', fontSize: '0.92rem', fontWeight: 700, color: infoActiveTab === 'legal' ? 'var(--primary-green)' : 'var(--text-muted)', cursor: 'pointer' }}
                onClick={() => setInfoActiveTab('legal')}
              >
                Deslinde Legal & Compliance
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div style={{ padding: '1.5rem', overflowY: 'auto', fontSize: '0.95rem', color: 'var(--text-dark)', lineHeight: '1.6' }}>
              {infoActiveTab === 'mision' ? (
                <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div>
                    <h4 style={{ color: 'var(--primary-green)', fontSize: '1.1rem', margin: '0 0 4px 0', fontWeight: 800 }}>Nuestra Misión</h4>
                    <p style={{ margin: 0, background: '#fcfbf7', padding: '10px 14px', borderRadius: '8px', borderLeft: '4px solid var(--accent-gold)' }}>
                      "Proveer un sistema operativo y logístico integral que profesionalice la distribución de suplementos de bienestar en Bolivia, ofreciendo a clientes y emprendedores tecnología de cobro, atención estandarizada y entregas eficientes con absoluta transparencia comercial."
                    </p>
                  </div>

                  <div>
                    <h4 style={{ color: 'var(--primary-green)', fontSize: '1.1rem', margin: '0 0 4px 0', fontWeight: 800 }}>Nuestra Visión</h4>
                    <p style={{ margin: 0, background: '#fcfbf7', padding: '10px 14px', borderRadius: '8px', borderLeft: '4px solid var(--accent-gold)' }}>
                      "Consolidarse para el año 2028 como la red independiente de distribución e intermediación comercial más confiable y mejor estructurada de Bolivia, reconocida por su excelencia operativa, rigor ético y modernización tecnológica de canales de venta."
                    </p>
                  </div>

                  <div>
                    <h4 style={{ color: 'var(--primary-green)', fontSize: '1.1rem', margin: '0 0 8px 0', fontWeight: 800 }}>Valores Corporativos</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.9rem' }}>
                      <div>
                        <strong>• Excelencia Operativa:</strong> Rigor y exactitud en el cumplimiento de tiempos, empaque secundario y trazabilidad de cada pedido.
                      </div>
                      <div>
                        <strong>• Transparencia y Compliance:</strong> Delimitación clara de roles comerciales, respetando las marcas registradas de terceros y las normativas vigentes.
                      </div>
                      <div>
                        <strong>• Innovation Digital:</strong> Implementación continua de herramientas tecnológicas para cobros inmediatos vía QR y atención al cliente ágil.
                      </div>
                      <div>
                        <strong>• Dignificación Comercial:</strong> Promoción de un modelo de venta ético, estandarizado y transparente que eleve la confianza del consumidor final.
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', fontSize: '0.9rem' }}>
                  <div style={{ borderBottom: '1px solid #ebdcc9', paddingBottom: '0.75rem' }}>
                    <h4 style={{ color: '#d93025', fontSize: '1rem', margin: '0 0 4px 0', fontWeight: 800 }}>KALDIREV • RED EMPRESARIAL DE DISTRIBUCIÓN</h4>
                    <p style={{ margin: 0 }}>
                      Kaldirev es un emprendimiento y marca independiente dedicado a la intermediación comercial, logística urbana y facilitación de ventas mediante herramientas tecnológicas. No constituimos una subsidiaria, filial, ni representación corporativa directa de marcas multinacionales.
                    </p>
                  </div>

                  <div>
                    <h5 style={{ margin: '0 0 4px 0', fontWeight: 700 }}>Aviso de Autonomía de Marcas Terciarias</h5>
                    <p style={{ margin: 0, fontStyle: 'italic', color: '#666' }}>
                      Todos los nombres de productos, marcas registradas y logotipos de terceros citados en esta app (incluyendo Tiens Bolivia, Yango, PedidosYa, inDrive, BCP y Yape) son propiedad exclusiva de sus respectivos titulares.
                    </p>
                  </div>

                  <div>
                    <h5 style={{ margin: '0 0 6px 0', fontWeight: 700 }}>Marco de Relación y Responsabilidad</h5>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem', textAlign: 'left', border: '1px solid #ebdcc9' }}>
                      <thead>
                        <tr style={{ background: '#fcfbf7' }}>
                          <th style={{ padding: '6px 10px', borderBottom: '1px solid #ebdcc9' }}>Ámbito Legal</th>
                          <th style={{ padding: '6px 10px', borderBottom: '1px solid #ebdcc9' }}>Fabricante (Tiens)</th>
                          <th style={{ padding: '6px 10px', borderBottom: '1px solid #ebdcc9' }}>Intermediario (Kaldirev)</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td style={{ padding: '6px 10px', borderBottom: '1px solid #ebdcc9', fontWeight: 'bold' }}>Registro / Importación</td>
                          <td style={{ padding: '6px 10px', borderBottom: '1px solid #ebdcc9' }}>Titular de registros sanitarios (SENASAG/UNIMED), calidad de origen.</td>
                          <td style={{ padding: '6px 10px', borderBottom: '1px solid #ebdcc9' }}>Comercialización independiente de unidades oficiales adquiridas legítimamente.</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '6px 10px', borderBottom: '1px solid #ebdcc9', fontWeight: 'bold' }}>Garantía</td>
                          <td style={{ padding: '6px 10px', borderBottom: '1px solid #ebdcc9' }}>Respaldo técnico de laboratorio y sellos de fábrica.</td>
                          <td style={{ padding: '6px 10px', borderBottom: '1px solid #ebdcc9' }}>Gestión de entrega, empaque secundario y recepción conforme.</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '6px 10px', fontWeight: 'bold' }}>Estructura</td>
                          <td style={{ padding: '6px 10px' }}>Estructura corporativa multinacional y almacenes autorizados.</td>
                          <td style={{ padding: '6px 10px' }}>Plataforma digital independiente de atención, cobro QR y despacho.</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div style={{ background: '#fffbeb', border: '1px solid #fef3c7', padding: '10px 12px', borderRadius: '8px' }}>
                    <strong>Cláusula de Exención de Responsabilidad Sanitaria:</strong> Los productos comercializados no son medicamentos ni sustituyen tratamientos médicos. Prohibida la emisión de diagnósticos o curaciones no respaldadas legalmente.
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div style={{ padding: '1rem 1.5rem', borderTop: '1px solid #ebdcc9', display: 'flex', justifyContent: 'flex-end', background: '#fcfbf7' }}>
              <button className="btn-add-cart" style={{ width: 'auto', padding: '0.5rem 1.5rem', background: 'var(--primary-green)', border: 'none', borderRadius: '8px', color: 'white', fontWeight: 'bold', cursor: 'pointer' }} onClick={() => setIsInfoModalOpen(false)}>Entendido</button>
            </div>

          </div>
        </div>
      )}
        {/* ==================== PERSISTENT MOBILE BOTTOM NAVIGATION BAR ==================== */}
        {view !== 'admin' && view !== 'details' && (
          <nav className="mobile-bottom-nav-bar" aria-label="Navegación Móvil">
            <button 
              type="button" 
              className={`mobile-nav-item ${view === 'catalog' ? 'active' : ''}`} 
              onClick={() => { setActiveCategory("Todos"); setSearchTerm(""); closeComboDetails(); setView("catalog"); }}
              aria-label="Ir a la Tienda"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                <polyline points="9 22 9 12 15 12 15 22"></polyline>
              </svg>
              <span>Tienda</span>
            </button>

            <button 
              type="button" 
              className={`mobile-nav-item ${view === 'pedidos' ? 'active' : ''}`} 
              onClick={() => { setView("pedidos"); fetchUserOrders(user ? user.id : null); }}
              aria-label="Ver Mis Pedidos"
            >
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                  <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
                  <line x1="12" y1="22.08" x2="12" y2="12"></line>
                </svg>
                {userOrders && userOrders.filter(o => o.status === 'Pendiente' || o.status === 'En Proceso' || o.status === 'En Camino').length > 0 && (
                  <span className="mobile-nav-dot-badge"></span>
                )}
              </div>
              <span>Mis Pedidos</span>
            </button>

            <button 
              type="button" 
              className={`mobile-nav-item ${view === 'nosotros' ? 'active' : ''}`} 
              onClick={() => setView("nosotros")}
              aria-label="Conocer Kaldirev Tiens"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="16" x2="12" y2="12"></line>
                <line x1="12" y1="8" x2="12.01" y2="8"></line>
              </svg>
              <span>Nosotros</span>
            </button>

            <button 
              type="button" 
              className={`mobile-nav-item ${view === 'perfil' ? 'active' : ''}`} 
              onClick={() => { setView("perfil"); setProfileSubView('main'); }}
              aria-label="Mi Perfil"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
              <span>Mi Perfil</span>
            </button>

            <button 
              type="button" 
              className="mobile-nav-item mobile-nav-cart" 
              onClick={() => setIsCartOpen(true)}
              aria-label="Ver Carrito"
            >
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="9" cy="21" r="1"></circle>
                  <circle cx="20" cy="21" r="1"></circle>
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                </svg>
                {getCartCount() > 0 && (
                  <span className="mobile-bottom-cart-badge">{getCartCount()}</span>
                )}
              </div>
              <span>Carrito</span>
            </button>
          </nav>
        )}
    </>
  );
}

export default App;

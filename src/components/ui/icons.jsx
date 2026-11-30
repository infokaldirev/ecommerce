import React from 'react';

const ICON_SVGS = {
  cart: (
    <>
      <circle cx="9" cy="21" r="1"></circle>
      <circle cx="20" cy="21" r="1"></circle>
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
    </>
  ),
  zap: (
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
  ),
  truck: (
    <>
      <rect x="1" y="3" width="15" height="13"></rect>
      <polygon points="16 8 20 8 23 11 23 16 16 16 8"></polygon>
      <circle cx="5.5" cy="18.5" r="2.5"></circle>
      <circle cx="18.5" cy="18.5" r="2.5"></circle>
    </>
  ),
  shield: (
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
  ),
  shieldCheck: (
    <>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
      <path d="m9 12 2 2 4-4"></path>
    </>
  ),
  check: (
    <polyline points="20 6 9 17 4 12"></polyline>
  ),
  checkCircle: (
    <>
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
      <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </>
  ),
  star: (
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
  ),
  whatsapp: (
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.504-5.714-1.466L0 24zm6.59-2.735c1.634.97 3.25 1.487 4.827 1.489 5.5.004 9.978-4.474 9.982-9.98.002-2.668-1.03-5.176-2.905-7.054C16.678 3.84 14.183 2.809 11.517 2.809c-5.503 0-9.98 4.478-9.985 9.984-.002 1.704.453 3.37 1.32 4.823L1.835 21.36l3.963-1.04.148.087-.299.16z"></path>
  ),
  phone: (
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
  ),
  mapPin: (
    <>
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
      <circle cx="12" cy="10" r="3"></circle>
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="8"></circle>
      <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
    </>
  ),
  user: (
    <>
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
      <circle cx="12" cy="7" r="4"></circle>
    </>
  ),
  lock: (
    <>
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
      <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
    </>
  ),
  package: (
    <>
      <line x1="16.5" y1="9.4" x2="7.5" y2="4.21"></line>
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
      <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
      <line x1="12" y1="22.08" x2="12" y2="12"></line>
    </>
  ),
  share: (
    <>
      <circle cx="18" cy="5" r="3"></circle>
      <circle cx="6" cy="12" r="3"></circle>
      <circle cx="18" cy="19" r="3"></circle>
      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
      <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
    </>
  ),
  send: (
    <>
      <line x1="22" y1="2" x2="11" y2="13"></line>
      <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
    </>
  ),
  arrowLeft: (
    <>
      <line x1="19" y1="12" x2="5" y2="12"></line>
      <polyline points="12 19 5 12 12 5"></polyline>
    </>
  ),
  arrowRight: (
    <>
      <line x1="5" y1="12" x2="19" y2="12"></line>
      <polyline points="12 5 19 12 12 19"></polyline>
    </>
  ),
  chevronLeft: (
    <polyline points="15 18 9 12 15 6"></polyline>
  ),
  chevronRight: (
    <polyline points="9 18 15 12 9 6"></polyline>
  ),
  chevronDown: (
    <polyline points="6 9 12 15 18 9"></polyline>
  ),
  plus: (
    <>
      <line x1="12" y1="5" x2="12" y2="19"></line>
      <line x1="5" y1="12" x2="19" y2="12"></line>
    </>
  ),
  minus: (
    <line x1="5" y1="12" x2="19" y2="12"></line>
  ),
  trash: (
    <>
      <polyline points="3 6 5 6 21 6"></polyline>
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
    </>
  ),
  close: (
    <>
      <line x1="18" y1="6" x2="6" y2="18"></line>
      <line x1="6" y1="6" x2="18" y2="18"></line>
    </>
  ),
  messageCircle: (
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="10"></circle>
      <line x1="12" y1="16" x2="12" y2="12"></line>
      <line x1="12" y1="8" x2="12.01" y2="8"></line>
    </>
  )
};

export const Icon = ({ name, size = 20, className = '', color = 'currentColor', strokeWidth = 2, ...props }) => {
  const isFilled = name === 'whatsapp' || name === 'star';
  const content = ICON_SVGS[name] || ICON_SVGS.info;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={isFilled ? color : 'none'}
      stroke={isFilled ? 'none' : color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      {content}
    </svg>
  );
};

// Component helper bindings for Lucide-style syntax <Icon.Zap /> or <Icon.ShoppingCart />
Icon.Zap = (props) => <Icon name="zap" {...props} />;
Icon.ShoppingCart = (props) => <Icon name="cart" {...props} />;
Icon.Truck = (props) => <Icon name="truck" {...props} />;
Icon.Shield = (props) => <Icon name="shield" {...props} />;
Icon.ShieldCheck = (props) => <Icon name="shieldCheck" {...props} />;
Icon.Check = (props) => <Icon name="check" {...props} />;
Icon.CheckCircle = (props) => <Icon name="checkCircle" {...props} />;
Icon.Star = (props) => <Icon name="star" {...props} />;
Icon.Phone = (props) => <Icon name="phone" {...props} />;
Icon.WhatsApp = (props) => <Icon name="whatsapp" {...props} />;
Icon.MapPin = (props) => <Icon name="mapPin" {...props} />;
Icon.Search = (props) => <Icon name="search" {...props} />;
Icon.User = (props) => <Icon name="user" {...props} />;
Icon.Lock = (props) => <Icon name="lock" {...props} />;
Icon.Package = (props) => <Icon name="package" {...props} />;
Icon.Share = (props) => <Icon name="share" {...props} />;
Icon.Send = (props) => <Icon name="send" {...props} />;
Icon.ChevronLeft = (props) => <Icon name="chevronLeft" {...props} />;
Icon.ChevronRight = (props) => <Icon name="chevronRight" {...props} />;
Icon.ChevronDown = (props) => <Icon name="chevronDown" {...props} />;
Icon.Plus = (props) => <Icon name="plus" {...props} />;
Icon.Minus = (props) => <Icon name="minus" {...props} />;
Icon.Trash2 = (props) => <Icon name="trash" {...props} />;
Icon.Close = (props) => <Icon name="close" {...props} />;
Icon.MessageCircle = (props) => <Icon name="messageCircle" {...props} />;
Icon.Info = (props) => <Icon name="info" {...props} />;

export default Icon;

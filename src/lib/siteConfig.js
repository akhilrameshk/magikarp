// Central place for brand + contact defaults. Admin > Settings can override contact values.
export const siteDefaults = {
  name: 'Magikarp',
  tagline: 'Future Fabrication',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://[YOUR-DOMAIN].in',
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '91XXXXXXXXXX',
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || '[YOUR EMAIL]',
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || '[YOUR PHONE]',
  address: '[YOUR ADDRESS], Kerala, India',
  heroTitle: 'Repeatability becomes the product.',
  heroSub:
    'Magikarp turns digital designs into real objects through a connected, repeatable 3D-printing workflow - from a simple stencil to a working part.',
  chatbotEnabled: true,
};

export const navLinks = [
  { label: 'About Us', href: '/about' },
  { label: 'Vision', href: '/vision' },
  { label: 'Services', href: '/services' },
  { label: 'Contact Us', href: '/contact' },
];

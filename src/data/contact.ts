export type Region = 'PE' | 'ES';

export interface RegionContact {
  lang: string;
  ogLocale: string;
  whatsappUrl: string;
  directWhatsappUrl: string;
  primaryPhoneLabel: string;
  contactName?: string;
  footerPhones: Array<{ href: string; label: string }>;
}

const CONTACTS: Record<Region, RegionContact> = {
  PE: {
    lang: 'es-PE',
    ogLocale: 'es_PE',
    whatsappUrl:
      'https://wa.me/51936479891?text=Hola%2C%20quiero%20agendar%20una%20llamada%20de%2030%20minutos%20con%20Hive%20Soluciones.',
    directWhatsappUrl: 'https://wa.me/51936479891',
    primaryPhoneLabel: '+51 936 479 891',
    footerPhones: [
      { href: 'https://wa.me/51936479891', label: '+51 936 479 891' },
      { href: 'https://wa.me/51989492411', label: '+51 989 492 411' },
    ],
  },
  ES: {
    lang: 'es-ES',
    ogLocale: 'es_ES',
    whatsappUrl:
      'https://wa.me/34692585032?text=Hola%20Josue%2C%20quiero%20agendar%20una%20llamada%20de%2030%20minutos%20con%20Hive%20Soluciones.',
    directWhatsappUrl: 'https://wa.me/34692585032',
    primaryPhoneLabel: '+34 692 58 50 32',
    contactName: 'Josue',
    footerPhones: [
      { href: 'https://wa.me/34692585032', label: 'Josue · +34 692 58 50 32' },
    ],
  },
};

export function getContact(region: Region = 'PE'): RegionContact {
  return CONTACTS[region];
}

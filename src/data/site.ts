export const SITE = {
  name: 'Pondok Pesantren Darut Thalib',
  shortName: 'Darut Thalib',
  tagline:
    "Mencetak generasi Qur'ani yang berakhlak mulia, berilmu luas, dan siap menjadi pemimpin umat.",
  phone: '0822-8719-6964',
  phoneHref: 'tel:082287196964',
  whatsapp: '+62 822-8719-6964',
  whatsappHref: 'https://wa.me/6282287196964',
  email: 'info@darutthalib.sch.id',
  emailHref: 'mailto:info@darutthalib.sch.id',
  address:
    'Jl. Kapten Bahar Hamid RT 01 RW 02, Laing, Kec. Tanjung Harapan, Kota Solok, Sumatera Barat',
  city: 'Kota Solok, Sumatera Barat',
  mapUrl: 'https://maps.google.com/?q=Pondok+Pesantren+Darut+Thalib+Solok',
};

export const CONTACT_INFO = [
  {label: 'Alamat', value: SITE.address, icon: '📍'},
  {label: 'Telepon', value: SITE.phone, icon: '📞', href: SITE.phoneHref},
  {label: 'Email', value: SITE.email, icon: '✉️', href: SITE.emailHref},
  {
    label: 'WhatsApp',
    value: SITE.whatsapp,
    icon: '💬',
    href: SITE.whatsappHref,
  },
  {label: 'Jam Operasional', value: 'Senin - Sabtu: 07.00 - 17.00 WIB', icon: '🕒'},
];

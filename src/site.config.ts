/*
 * Form ayarları — yalnızca bu dosyayı düzenleyin.
 *
 * İletişim formu:
 *   provider: 'php'       → HostGator: public/api/contact.php e-postayı gönderir (alıcı adresi o dosyanın başında).
 *   provider: 'formspree' → PHP çalışmayan yerler (ör. Vercel): formspree.io'da form açıp kimliğini formspreeId'ye yazın.
 *
 * Bülten:
 *   provider: 'form'      → e-posta adresleri iletişim formuyla aynı yoldan size e-posta olarak gelir.
 *   provider: 'mailchimp' | 'brevo' → ilgili servisin "embedded form" adresini actionUrl'e yazın.
 */
export const forms = {
  contact: {
    provider: 'php' as 'php' | 'formspree',
    phpEndpoint: '/api/contact.php',
    formspreeId: '', // ör. 'xayzabcd'
  },
  newsletter: {
    provider: 'form' as 'form' | 'mailchimp' | 'brevo',
    actionUrl: '', // Mailchimp/Brevo form adresi
    emailField: 'email', // Mailchimp için 'EMAIL', Brevo için 'EMAIL'
  },
};

export function contactAction() {
  const c = forms.contact;
  return c.provider === 'formspree' && c.formspreeId ? `https://formspree.io/f/${c.formspreeId}` : c.phpEndpoint;
}
export function newsletterAction() {
  const n = forms.newsletter;
  return n.provider !== 'form' && n.actionUrl ? { url: n.actionUrl, field: n.emailField, ajax: false } : { url: contactAction(), field: 'email', ajax: true };
}

/** Harita (OpenStreetMap). Konumu düzeltmek için openstreetmap.org'da adrese sağ tıklayıp "Konumu göster" ile enlem/boylamı alın. */
export const map = {
  lat: 39.7766, // Dernek binasının tam konumu: openstreetmap.org'da binaya sağ tıklayıp "Konumu göster" ile alın
  lon: 30.5153,
  zoom: 17,
};
export function osmEmbed() {
  const d = 0.0035;
  const bbox = [map.lon - d * 1.6, map.lat - d, map.lon + d * 1.6, map.lat + d].join('%2C');
  return {
    embed: `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${map.lat}%2C${map.lon}`,
    link: `https://www.openstreetmap.org/?mlat=${map.lat}&mlon=${map.lon}#map=${map.zoom}/${map.lat}/${map.lon}`,
  };
}

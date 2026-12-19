// Form ayarları. Sadece bu dosyayı düzenleyin.
export const forms = {
  // 'php'      → HostGator: public/api/contact.php (alıcı adresi o dosyanın başında)
  // 'formspree'→ Vercel veya PHP'siz sunucu: aşağıya Formspree form kimliğini yazın
  provider: 'php' as 'php' | 'formspree',
  phpEndpoint: '/api/contact.php',
  formspreeId: '', // ör. 'xayzabcd' → https://formspree.io/f/xayzabcd
};
export function formAction() {
  return forms.provider === 'formspree' && forms.formspreeId
    ? `https://formspree.io/f/${forms.formspreeId}`
    : forms.phpEndpoint;
}

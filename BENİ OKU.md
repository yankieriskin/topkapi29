# Topkapı 29 sitesi

Tek sayfalık, kurulum gerektirmeyen site. Dosyalar:

- `index.html` — sayfanın kendisi (tüm yazılar burada)
- `stil.css` — görünüm
- `site.js` — sekmeler, galeri, tanıtım filmi, telefon menüsü, form
- `gorseller/` — projenin fotoğrafları ve logosu

## Yayınlama

Klasörün içindekileri olduğu gibi herhangi bir web barındırmaya yükleyin (cPanel'de `public_html`, Netlify, Vercel, GitHub Pages…). Ek bir program gerekmez.

## Form

Form şu an yalnızca "Teşekkürler" mesajı gösterir, bilgileri hiçbir yere göndermez.
Gelen talepleri almak için `site.js` dosyasının başındaki satıra bir form adresi yazın:

```js
var FORM_ADRESI = 'https://formspree.io/f/xxxxxxx';
```

(Formspree, Getform ya da kendi sunucunuzun adresi olabilir.)

## Değişiklik yaptıktan sonra

`index.html` içinde `stil.css?v=8` ve `site.js?v=8` yazıyor. CSS veya JS'i değiştirdiğinizde bu sayıyı bir artırın, ziyaretçilerin tarayıcısı eski dosyayı göstermesin.

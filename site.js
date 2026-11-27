/* Topkapı 29 — sayfa davranışları */
(function () {
  'use strict';

  /* Form gönderim adresi: boş kalırsa form yalnızca teşekkür mesajı gösterir.
     Formspree, Getform veya kendi sunucunuzun adresini buraya yazın. */
  var FORM_ADRESI = '';

  var azHareket = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Yıl */
  var yil = document.querySelector('[data-yil]');
  if (yil) yil.textContent = new Date().getFullYear();

  /* Üst menü kayınca dolsun */
  var ust = document.getElementById('ust');
  function ustGuncelle() { ust.classList.toggle('dolu', window.scrollY > 40); }
  ustGuncelle();
  window.addEventListener('scroll', ustGuncelle, { passive: true });

  /* Telefon menüsü */
  var cekmece = document.getElementById('cekmece');
  var acDugme = document.querySelector('[data-menu-ac]');
  var kapatDugme = document.querySelector('[data-menu-kapat]');
  function menuAc() {
    cekmece.hidden = false;
    requestAnimationFrame(function () { cekmece.classList.add('acik'); });
    acDugme.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    kapatDugme.focus();
  }
  function menuKapat(odakGeri) {
    cekmece.classList.remove('acik');
    acDugme.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    setTimeout(function () { cekmece.hidden = true; }, 250);
    if (odakGeri) acDugme.focus();
  }
  acDugme.addEventListener('click', menuAc);
  kapatDugme.addEventListener('click', function () { menuKapat(true); });
  cekmece.querySelectorAll('nav a').forEach(function (a) {
    a.addEventListener('click', function () { menuKapat(false); });
  });
  cekmece.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') menuKapat(true);
  });

  /* Sekme listesi: tıklama + ok tuşları */
  function sekmeKur(liste, secince) {
    var sekmeler = Array.prototype.slice.call(liste.querySelectorAll('[role="tab"]'));
    function sec(s, odakla) {
      sekmeler.forEach(function (x) {
        var secili = x === s;
        x.setAttribute('aria-selected', secili ? 'true' : 'false');
        x.tabIndex = secili ? 0 : -1;
      });
      if (odakla) s.focus();
      var panel = document.getElementById(s.getAttribute('aria-controls'));
      if (panel) panel.setAttribute('aria-labelledby', s.id);
      secince(s.dataset.deger);
    }
    sekmeler.forEach(function (s, i) {
      s.addEventListener('click', function () { sec(s, false); });
      s.addEventListener('keydown', function (e) {
        var j = null;
        if (e.key === 'ArrowRight') j = (i + 1) % sekmeler.length;
        if (e.key === 'ArrowLeft') j = (i - 1 + sekmeler.length) % sekmeler.length;
        if (e.key === 'Home') j = 0;
        if (e.key === 'End') j = sekmeler.length - 1;
        if (j !== null) { e.preventDefault(); sec(sekmeler[j], true); }
      });
    });
  }

  function yenidenOynat(el) {
    if (azHareket || !el) return;
    el.classList.remove('degis');
    void el.offsetWidth;
    el.classList.add('degis');
  }

  /* Daire tipleri */
  var daireler = {
    '1+1': { oda: 'Salon ve 1 yatak odası', dis: 'Balkon' },
    '2+1': { oda: 'Salon ve 2 yatak odası', dis: 'Balkon' },
    '3+1': { oda: 'Salon ve 3 yatak odası', dis: 'Balkon / teras' },
    '4+1': { oda: 'Salon ve 4 yatak odası', dis: 'Balkon / teras' },
    '4,5+1': { oda: 'Salon, 4 yatak odası ve çalışma odası', dis: 'Bahçeli teras' },
    '5+1': { oda: 'Salon ve 5 yatak odası', dis: 'Bahçeli teras' }
  };
  var seciliTip = '2+1';
  var daireListe = document.querySelector('[data-sekmeler="daire"]');
  if (daireListe) {
    sekmeKur(daireListe, function (tip) {
      var d = daireler[tip];
      if (!d) return;
      seciliTip = tip;
      document.querySelector('[data-alan="tip"]').textContent = tip;
      document.querySelector('[data-alan="oda"]').textContent = d.oda;
      document.querySelector('[data-alan="dis"]').textContent = d.dis;
      yenidenOynat(document.querySelector('[data-daire-degis]'));
    });
  }
  /* "Bu tip için fiyat al" formda tipi seçsin */
  var fiyatAl = document.querySelector('[data-fiyat-al]');
  if (fiyatAl) {
    fiyatAl.addEventListener('click', function () {
      var secim = document.getElementById('tip');
      if (secim) secim.value = seciliTip;
    });
  }

  /* Ulaşım */
  var ulasim = {
    toplu: { baslik: 'Toplu taşımayla', satirlar: [['Marmaray', '10 dk yürüme'], ['Metro', '10 dk yürüme'], ['Metrobüs', '10 dk yürüme'], ['Tramvay', '10 dk yürüme']] },
    arac: { baslik: 'Araçla', satirlar: [['D100 Karayolu', 'Doğrudan çıkış'], ['İstanbul Havalimanı', '35 dk']] },
    yuruyerek: { baslik: 'Yürüyerek', satirlar: [['Zeytinburnu sahili', '10 dk'], ['Raylı sistem istasyonları', '10 dk'], ['Hastane ve okullar', 'Yakın çevrede']] }
  };
  var ulasimListe = document.querySelector('[data-sekmeler="ulasim"]');
  if (ulasimListe) {
    sekmeKur(ulasimListe, function (tur) {
      var u = ulasim[tur];
      if (!u) return;
      document.querySelector('[data-ulasim-baslik]').textContent = u.baslik;
      var ul = document.querySelector('[data-ulasim-liste]');
      ul.textContent = '';
      u.satirlar.forEach(function (s) {
        var li = document.createElement('li');
        li.appendChild(document.createTextNode(s[0] + ' '));
        var b = document.createElement('b');
        b.textContent = s[1];
        li.appendChild(b);
        ul.appendChild(li);
      });
      yenidenOynat(ul);
    });
  }

  /* Galeri filtresi */
  var filtre = document.querySelector('[data-galeri-filtre]');
  var resimler = document.querySelectorAll('[data-galeri] figure');
  if (filtre) {
    filtre.querySelectorAll('button').forEach(function (b) {
      b.addEventListener('click', function () {
        filtre.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        var k = b.dataset.deger;
        resimler.forEach(function (f) {
          f.hidden = !(k === 'Tümü' || f.dataset.kategori === k);
          if (!f.hidden) yenidenOynat(f);
        });
      });
    });
  }

  /* Büyük görünüm penceresi: galeri + tanıtım filmi */
  var pencere = document.getElementById('pencere');
  var pencereIcerik = document.querySelector('[data-pencere-icerik]');
  var sonOdak = null;
  function pencereAc(dugum) {
    sonOdak = document.activeElement;
    pencereIcerik.textContent = '';
    pencereIcerik.appendChild(dugum);
    if (typeof pencere.showModal === 'function') pencere.showModal();
    else pencere.setAttribute('open', '');
  }
  function pencereKapat() {
    if (pencere.open) pencere.close();
  }
  pencere.addEventListener('close', function () {
    if (pencere.open) return; /* bu arada yeniden açıldıysa içeriği silme */
    pencereIcerik.textContent = '';
    if (sonOdak) sonOdak.focus();
  });
  pencere.addEventListener('click', function (e) { if (e.target === pencere) pencereKapat(); });
  document.querySelector('[data-pencere-kapat]').addEventListener('click', pencereKapat);

  document.querySelectorAll('[data-buyut]').forEach(function (b) {
    b.addEventListener('click', function () {
      var kucuk = b.querySelector('img');
      var kap = document.createElement('div');
      var img = document.createElement('img');
      img.src = b.dataset.buyut;
      img.alt = kucuk ? kucuk.alt : '';
      var yazi = document.createElement('p');
      yazi.className = 'pencere-yazi';
      yazi.textContent = kucuk ? kucuk.alt : '';
      kap.appendChild(img);
      kap.appendChild(yazi);
      pencereAc(kap);
    });
  });

  document.querySelectorAll('[data-video]').forEach(function (b) {
    b.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(b.dataset.video) + '?autoplay=1&rel=0';
      f.title = 'Topkapı 29 tanıtım filmi';
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.allowFullscreen = true;
      pencereAc(f);
    });
  });

  /* Form */
  var form = document.querySelector('[data-form]');
  if (form) {
    var sonuc = form.querySelector('.form-sonuc');
    function hata(alan, kutuId, mesaj) {
      document.getElementById(kutuId).textContent = mesaj;
      if (alan.type !== 'checkbox') alan.setAttribute('aria-invalid', mesaj ? 'true' : 'false');
      return !mesaj;
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      sonuc.textContent = '';
      var ad = form.elements.ad;
      var tel = form.elements.telefon;
      var kvkk = form.elements.kvkk;
      var rakam = tel.value.replace(/\D/g, '');
      var iyi = [
        hata(ad, 'ad-hata', ad.value.trim().length < 3 ? 'Lütfen adınızı ve soyadınızı yazın.' : ''),
        hata(tel, 'tel-hata', (rakam.length < 10 || rakam.length > 12) ? 'Lütfen geçerli bir telefon numarası yazın.' : ''),
        hata(kvkk, 'kvkk-hata', !kvkk.checked ? 'Devam etmek için KVKK onayını işaretleyin.' : '')
      ];
      if (iyi.indexOf(false) !== -1) {
        var ilk = form.querySelector('[aria-invalid="true"]') || (!kvkk.checked ? kvkk : null);
        if (ilk) ilk.focus();
        return;
      }
      var gonder = form.querySelector('button[type="submit"]');
      function tamam() {
        sonuc.textContent = 'Teşekkürler ' + ad.value.trim().split(' ')[0] + '. Satış danışmanımız en kısa sürede sizi arayacak.';
        form.reset();
        gonder.disabled = false;
      }
      if (!FORM_ADRESI) { tamam(); return; }
      gonder.disabled = true;
      fetch(FORM_ADRESI, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
        .then(function (r) { if (!r.ok) throw new Error(r.status); tamam(); })
        .catch(function () {
          sonuc.textContent = 'Form şu an gönderilemedi. Lütfen 444 33 58\'i arayın.';
          gonder.disabled = false;
        });
    });
  }

  /* Kayarken beliren bölümler */
  var belirenler = document.querySelectorAll('.belir');
  if (azHareket || !('IntersectionObserver' in window)) {
    belirenler.forEach(function (el) { el.classList.add('gorundu'); });
  } else {
    var gozcu = new IntersectionObserver(function (girdiler) {
      girdiler.forEach(function (g) {
        if (g.isIntersecting) { g.target.classList.add('gorundu'); gozcu.unobserve(g.target); }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.08 });
    belirenler.forEach(function (el) { gozcu.observe(el); });
  }
})();

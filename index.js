// ================= 1. DROPDOWN MANTIĞI =================
const gelismisBtn = document.getElementById('gelismisBtn');
const gelismisMenu = document.getElementById('gelismisMenu');

// Gelişmiş Ayarlar butonuna tıklandığında menüyü aç/kapat
gelismisBtn.addEventListener('click', function(event) {
  gelismisMenu.classList.toggle('show');
});

// Menü dışına tıklandığında menüyü otomatik kapat
window.addEventListener('click', function(event) {
  if (!event.target.closest('.dropdown-container')) {
    if (gelismisMenu.classList.contains('show')) {
      gelismisMenu.classList.remove('show');
    }
  }
});

// ================= 2. HESAPLAMA MANTIĞI =================
const hesaplaBtn = document.getElementById('hesaplaBtn');

// Karşılaştır butonuna tıklandığında çalışacak kodlar
hesaplaBtn.addEventListener('click', function() {
  
  // 1. Sol paneldeki temel verileri çek
  const pesinFiyat = document.getElementById('pesinFiyat').value;
  const taksitSayisi = document.getElementById('taksitSayisi').value;
  const aylikTaksit = document.getElementById('aylikTaksit').value;
  
  // 2. Dropdown içindeki ekonomik verileri çek
  const enflasyonOrani = document.getElementById('enflasyonOrani').value;
  const faizOrani = document.getElementById('faizOrani').value;
  
  // Menü açıksa hesapla butonuna basınca kapansın
  gelismisMenu.classList.remove('show');

  // =========================================================
  // MATEMATİKSEL HESAPLAMALAR VE SONUÇ EKRANI
  // =========================================================

  // 1. Verileri sayıya (Number) çevir (Çünkü input'tan metin olarak gelirler)
  const pesin = Number(pesinFiyat);
  const taksitAy = Number(taksitSayisi);
  const taksitTutar = Number(aylikTaksit);
  const faiz = Number(faizOrani);

  // 2. Formül için gerekli hazırlıklar
// Yıllık faizi ondalık sayıya çevir (Örn: 45 -> 0.45)
const yillikOndalik = faiz / 100; 

// 1/12 üssünü alarak gerçek aylık bileşik faizi bul
const r = Math.pow(1 + yillikOndalik, 1 / 12) - 1;

  // Toplam cebimizden çıkacak taksitli tutar
  const toplamTaksitliTutar = taksitAy * taksitTutar;

  // 3.  Present Value (PV) Hesaplaması
  const pv = taksitTutar * ((1 - Math.pow(1 + r, -taksitAy)) / r);

  // 4. Sonuçları Kıyaslama ve Karar Verme
  const sonucKutusu = document.getElementById('sonucEkrani');
  let sonucHTML = "";

  if (pv < pesin) {
    // TAKSİT DAHA MANTIKLI
    const kazanc = pesin - pv; // Bugünkü değer üzerinden net kazancımız
    sonucHTML = `
      <h4 style="color: #27ae60;">💸 Taksit Yapmak Daha Mantıklı!</h4>
      <p>Ürünü peşin almak yerine <b>${taksitAy} ay taksitle</b> alırsanız ve elinizdeki nakdi <b>%${faiz}</b> aylık faizle değerlendirirseniz;</p>
      <ul>
        <li>Taksitlerin Bugünkü Değeri (Maliyeti): <b>${pv.toFixed(2)} TL</b></li>
        <li>Peşin Fiyata Göre Net Kazancınız: <b style="color: #27ae60;">${kazanc.toFixed(2)} TL</b></li>
      </ul>
      <p><small>Görünürde toplam ${toplamTaksitliTutar} TL ödeyeceksiniz ama paranın zaman değeri sayesinde aslında kârdasınız.</small></p>
    `;
  } else if (pv > pesin) {
    // PEŞİN DAHA MANTIKLI
    const zarar = pv - pesin;
    sonucHTML = `
      <h4 style="color: #c0392b;">💰 Peşin Almak Daha Mantıklı!</h4>
      <p>Taksitli fiyatın üzerine binen vade farkı, paranızı <b>%${faiz}</b> faizde değerlendirdiğinizde elde edeceğiniz getiriden daha yüksek.</p>
      <ul>
        <li>Taksitlerin Bugünkü Değeri (Maliyeti): <b>${pv.toFixed(2)} TL</b></li>
        <li>Taksit Yaparsanız Net Zararınız: <b style="color: #c0392b;">${zarar.toFixed(2)} TL</b></li>
      </ul>
      <p><small>Satıcı vade farkını çok yüksek tutmuş, nakit ödemek en iyisi.</small></p>
    `;
  } else {
    // EŞİT
    sonucHTML = `
      <h4 style="color: #f39c12;">⚖️ İkisi de Aynı Kapıya Çıkıyor</h4>
      <p>Taksitlerin bugünkü değeri ile peşin fiyat tam olarak birbirine eşit (${pv.toFixed(2)} TL). İki seçeneği de tercih edebilirsiniz.</p>
    `;
  }

  // 5. Oluşturulan metni ekrana göster
  sonucKutusu.innerHTML = sonucHTML;

}); 


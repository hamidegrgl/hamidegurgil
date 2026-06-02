/* ==========================================================================
   AURA & ORE - myscript.js
   İçerik:
   1. Tarz Keşif Testi (Quiz)
   2. Sepete Ürün Ekleme Fonksiyonu
   3. Sepet Sayfası: Ürünleri Listeleme ve Silme
   ========================================================================== */


/* ==========================================================================
   1. TARZ KEŞİF TESTİ (QUIZ)
   - index.html sayfasında çalışır
   - 3 soruluk bir quiz, sonunda indirim kodu gösterir
   ========================================================================== */

var sorular = [
    {
        soru: "Genelde hangi metal tonlarını tercih edersiniz?",
        secenekler: ["Parlak Gümüş", "Klasik Altın", "Antik Bronz"]
    },
    {
        soru: "Giyim tarzınızı en iyi hangisi tanımlar?",
        secenekler: ["Minimalist ve Sade", "Göz Alıcı ve Şık", "Bohem ve Rahat"]
    },
    {
        soru: "En çok hangi aksesuarı kullanmayı seversiniz?",
        secenekler: ["Zarif Kolye", "Şık Yüzük", "Minimal Küpe"]
    }
];

var aktifSoruSira = 0;

/* Sayfa yüklendiğinde quiz başlat butonunu bul ve olayı bağla */
document.addEventListener("DOMContentLoaded", function () {
    var baslatButonu = document.getElementById("start-quiz-btn");
    if (baslatButonu) {
        baslatButonu.addEventListener("click", testiBaslat);
    }

    /* Eğer sepet sayfasındaysak sepeti ekrana çiz */
    var sepetListesi = document.getElementById("sepet-listesi");
    if (sepetListesi) {
        sepetiBoyaKlonu();
    }
});

/* Teste başla: başlat butonunu gizle, ilk soruyu göster */
function testiBaslat() {
    document.getElementById("start-quiz-btn").style.display = "none";
    aktifSoruSira = 0;
    soruyuGoster();
}

/* Sıradaki soruyu ekrana yaz */
function soruyuGoster() {
    var kutu = document.getElementById("quiz-content");

    if (aktifSoruSira < sorular.length) {
        var anlikSoru = sorular[aktifSoruSira];

        /* Soruyu ve seçenekleri HTML olarak oluştur */
        var icerik = "<p style='quiz-question'>Soru " + (aktifSoruSira + 1) + ": " + anlikSoru.soru + "</p>";

        for (var i = 0; i < anlikSoru.secenekler.length; i++) {
            icerik +=  "<button class='btn-detail quiz-opt-btn' onclick='sonrakiSoru()'>" + anlikSoru.secenekler[i] + "</button>";
        }

        kutu.innerHTML = icerik;
    } else {
        /* Tüm sorular bitti: sonucu göster */
        kutu.innerHTML = "<p style='quiz-result-title'>Test Tamamlandı!</p>"
            + "<p>Sizin Stiliniz: <strong>Zarif Aura & Ore Modeli</strong></p>"
            + "<p style='quiz-result-msg'>Size Özel %10 İndirim Kodu:</p>"
            + "<span class='quiz-promo-badge'>AURA10</span>";
    }
}

/* Seçenek seçilince bir sonraki soruya geç */
function sonrakiSoru() {
    aktifSoruSira++;
    soruyuGoster();
}


/* ==========================================================================
   2. SEPETE ÜRÜN EKLEME
   - urun_detay.html sayfasındaki "Sepete Ekle" butonları bu fonksiyonu çağırır
   - Ürün bilgisi localStorage'a kaydedilir
   ========================================================================== */

function sepeteEkle(buton) {
    /* Butonun üzerindeki data- özelliklerinden ürün bilgisini al */
    var urunId   = buton.getAttribute("data-id");
    var urunAd   = buton.getAttribute("data-ad");
    var urunFiyat = parseInt(buton.getAttribute("data-fiyat"));

    /* Mevcut sepeti localStorage'dan oku; yoksa boş dizi kullan */
    var sepet = JSON.parse(localStorage.getItem("sepet")) || [];

    /* Aynı ürün zaten sepette var mı kontrol et */
    var mevcutUrun = null;
    for (var i = 0; i < sepet.length; i++) {
        if (sepet[i].id === urunId) {
            mevcutUrun = sepet[i];
            break;
        }
    }

    if (mevcutUrun) {
        /* Ürün zaten varsa miktarını bir artır */
        mevcutUrun.adet++;
    } else {
        /* Yeni ürünse diziye ekle */
        sepet.push({ id: urunId, ad: urunAd, fiyat: urunFiyat, adet: 1 });
    }

    /* Güncel sepeti localStorage'a geri kaydet */
    localStorage.setItem("sepet", JSON.stringify(sepet));

    alert(urunAd + " sepete eklendi!");
}


/* ==========================================================================
   3. SEPET SAYFASI - Ürünleri Listeleme ve Silme
   - sepet.html sayfası yüklenince çalışır
   - localStorage'daki sepet verisini okuyup ekrana yazar
   ========================================================================== */

function sepetiBoyaKlonu() {
    var sepet = JSON.parse(localStorage.getItem("sepet")) || [];
    var listKutusu = document.getElementById("sepet-listesi");
    var bosMesaj   = document.getElementById("sepet-bos-mesaji");
    var ozetAlan   = document.getElementById("sepet-ozet");

    /* Sepet boşsa boş mesajı göster, özeti gizle */
    if (sepet.length === 0) {
        bosMesaj.style.display = "block";
        ozetAlan.style.display = "none";
        listKutusu.innerHTML   = "";
        return;
    }

    /* Sepette ürün varsa boş mesajı gizle, özeti göster */
    bosMesaj.style.display = "none";
    ozetAlan.style.display = "block";

    /* Her ürün için bir satır HTML oluştur */
    var html = "";
    var toplam = 0;

    for (var i = 0; i < sepet.length; i++) {
        var urun = sepet[i];
        var satirToplam = urun.fiyat * urun.adet;
        toplam += satirToplam;

        html += "<div class='sepet-item-row'>"
            + "<div class='sepet-detay-kutusu'>"
            + "<h3>" + urun.ad + "</h3>"
            + "<p class='sepet-stok'>Adet: " + urun.adet + "</p>"
            + "</div>"
            + "<div class='sepet-fiyat-kutusu'>"
            + "<p class='sepet-fiyat'>" + satirToplam.toLocaleString("tr-TR") + " TL</p>"
            /* Her satırın Kaldır butonuna tıklayınca urunSil() çağrılır */
            + "<span class='sepet-sil-link' onclick='urunSil(\"" + urun.id + "\")'>Kaldır</span>"
            + "</div>"
            + "</div>";
    }

    listKutusu.innerHTML = html;

    /* Toplam tutarları güncelle */
    document.getElementById("ara-toplam").textContent  = toplam.toLocaleString("tr-TR") + " TL";
    document.getElementById("genel-toplam").textContent = toplam.toLocaleString("tr-TR") + " TL";
}

/* Belirtilen id'li ürünü sepetten kaldır ve sayfayı yenile */
function urunSil(urunId) {
    var sepet = JSON.parse(localStorage.getItem("sepet")) || [];

    /* Silinecek ürün dışındakileri yeni diziye al */
    var yeniSepet = [];
    for (var i = 0; i < sepet.length; i++) {
        if (sepet[i].id !== urunId) {
            yeniSepet.push(sepet[i]);
        }
    }

    /* Güncel sepeti kaydet ve ekranı yenile */
    localStorage.setItem("sepet", JSON.stringify(yeniSepet));
    sepetiBoyaKlonu();
}

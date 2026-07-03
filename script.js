// ==========================================================================
// 4. MOBİL MENÜ ETKİLEŞİMİ (DOM MANIPULATION)
// ==========================================================================

// HTML'deki elementlerimizi seçip JavaScript değişkenlerine atıyoruz
const mobileMenuButton = document.querySelector('#mobile-menu');
const navLinksContainer = document.querySelector('.nav-links');

// Hamburger butonuna tıklama (click) olayı ekliyoruz
mobileMenuButton.addEventListener('click', () => {
    
    // .toggle() metodu: Eğer sınıf varsa siler, yoksa ekler.
    // Butona ".active" sınıfını ekleyip çıkartarak X animasyonunu tetikliyoruz
    mobileMenuButton.classList.toggle('active');
    
    // Menü linklerinin kapsayıcısına ".active" sınıfını ekleyip çıkartarak
    // menünün sağdan ekrana kaymasını sağlıyoruz
    navLinksContainer.classList.toggle('active');
});

// Kullanıcı menü açıkken linklerden birine tıklarsa menüyü otomatik kapat
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenuButton.classList.remove('active');
        navLinksContainer.classList.remove('active');
    });
});

// ==========================================================================
// FİT LEZZETLER - MAKRO HESAPLAYICI MANTIĞI
// ==========================================================================

// Elementleri Seçiyoruz
const modal = document.getElementById("macroModal");
const btn = document.getElementById("macroBtn");
const span = document.getElementsByClassName("close-modal")[0];

// Menüdeki butona basınca pencereyi aç (Flex olarak göster ki ortalansın)
btn.onclick = function() {
    modal.style.display = "flex";
}

// X işaretine basınca kapat
span.onclick = function() {
    modal.style.display = "none";
}

// Pencerenin dışındaki boşluğa basınca da kapansın
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

// Matematiksel Hesaplama Fonksiyonu
function hesaplaMakro() {
    // Kullanıcının girdiği verileri alıyoruz
    const kilo = parseFloat(document.getElementById("weight").value);
    const boy = parseFloat(document.getElementById("height").value);
    const yas = parseInt(document.getElementById("age").value);
    const hedef = document.getElementById("goal").value;

    // Eğer kutulardan biri boşsa uyarı ver
    if (!kilo || !boy || !yas) {
        alert("Lütfen tüm alanları eksiksiz doldurun kız!");
        return;
    }

    // Harris-Benedict Formülü ile Temel Metabolizma Hızı (Ortalama bir değer alınmıştır)
    let bmr = (10 * kilo) + (6.25 * boy) - (5 * yas) + 5;
    let toplamKalori = Math.round(bmr * 1.375); // Hafif aktif sporcu katsayısı

    // Hedefe Göre Kaloriyi Ayarla
    if (hedef === "lose") {
        toplamKalori -= 400; // Diyet için kalori açığı
    } else if (hedef === "gain") {
        toplamKalori += 400; // Kas kazanımı için kalori fazlası
    }

    // Makro Dağılımı Hesaplama (Protein: 2g/kg, Yağ: 1g/kg, Kalanı Karbonhidrat)
    const protein = Math.round(kilo * 2);
    const yag = Math.round(kilo * 1);
    // Kalan kalori karbonhidrata gidiyor (1g protein/karbo = 4kcal, 1g yağ = 9kcal)
    const kalanKalori = toplamKalori - ((protein * 4) + (yag * 9));
    const karbo = Math.round(kalanKalori / 4);

    // Sonuçları Ekrana Yazdırma
    document.getElementById("resCalorie").innerText = `🔥 Günlük Hedef: ${toplamKalori} kcal`;
    document.getElementById("resProtein").innerText = `🍗 Protein: ${protein}g (${protein * 4} kcal)`;
    document.getElementById("resCarb").innerText = `🍚 Karbonhidrat: ${karbo}g (${karbo * 4} kcal)`;
    document.getElementById("resFat").innerText = `🥑 Sağlıklı Yağ: ${yag}g (${yag * 9} kcal)`;

    // Sonuç panelini görünür yap
    document.getElementById("macroResult").style.display = "block";
}

// ==========================================================================
// FİT TARİF FİLTRELEME SİHRİ
// ==========================================================================
function filtreleTarif(kategori) {
    const kartlar = document.getElementsByClassName("tarif-kart");
    
    // Eğer hepsi seçildiyse tüm kartları göster, değilse sadece kategoriye uyanları göster
    for (let i = 0; i < kartlar.length; i++) {
        if (kategori === "hepsi") {
            kartlar[i].style.display = "block";
        } else {
            if (kartlar[i].classList.contains(kategori)) {
                kartlar[i].style.display = "block";
            } else {
                kartlar[i].style.display = "none";
            }
        }
    }

    // Filtreleme butonlarının aktiflik rengini değiştirmek için (görsel şıklık)
    const butonlar = document.getElementsByClassName("filter-btn");
    for (let i = 0; i < butonlar.length; i++) {
        butonlar[i].classList.remove("active");
    }
    // Tıklanan butona aktiflik sınıfı eklemesi mantığı
    event.currentTarget.classList.add("active");
}
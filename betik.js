let kavramlar = [];
const durum = document.querySelector("#durum");
const kapsayici = document.querySelector(".kartlar");

// Verilen listedeki her kavram için bir kart oluşturur
function kartlariCiz(liste) {
    kapsayici.textContent = "";

    for (const kavram of liste) {
        const kart = document.createElement("article");
        kart.className = "kart";

        const baslik = document.createElement("h2");
        baslik.textContent = kavram.terim + " ";

        const ingilizce = document.createElement("span");
        ingilizce.className = "ingilizce";
        ingilizce.textContent = kavram.ingilizce;
        baslik.append(ingilizce);

        const etiket = document.createElement("p");
        etiket.className = "etiket";
        etiket.textContent = "Hafta " + kavram.hafta;

        const tanim = document.createElement("p");
        tanim.textContent = kavram.tanim;

        const ornek = document.createElement("p");
        ornek.className = "ornek";
        ornek.textContent = "Örnek: " + kavram.ornek;

        kart.append(baslik, etiket, tanim, ornek);
        kapsayici.append(kart);
    }
}

// kavramlar.json dosyasını çeker, gelince kartları çizer
async function kavramlariYukle() {
    durum.textContent = "Kavramlar yükleniyor...";
    try {
        const yanit = await fetch("kavramlar.json");
        if (!yanit.ok) throw new Error("HTTP " + yanit.status);
        kavramlar = await yanit.json();
        durum.textContent = "";
        kartlariCiz(kavramlar);
    } catch (hata) {
        durum.textContent = "Kavramlar yüklenemedi. Lütfen sayfayı yenileyin.";
        console.error(hata);
    }
}

kavramlariYukle();
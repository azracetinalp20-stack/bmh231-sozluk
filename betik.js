let kavramlar = [];
const durum = document.querySelector("#durum");

async function kavramlariYukle() {
    durum.textContent = "Kavramlar yükleniyor...";
    try {
        const yanit = await fetch("kavramlar.json");
        if (!yanit.ok) throw new Error("HTTP " + yanit.status);
        kavramlar = await yanit.json();
        durum.textContent = "";
        console.log(kavramlar);
    } catch (hata) {
        durum.textContent = "Kavramlar yüklenemedi. Lütfen sayfayı yenileyin.";
        console.error(hata);
    }
}

kavramlariYukle();
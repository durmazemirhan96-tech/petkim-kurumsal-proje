document.addEventListener('DOMContentLoaded', function() {
    
    // ==========================================
    // 1. DİNAMİK PREMİUM SLIDER SİSTEMİ
    // ==========================================
    const slaytlar = document.querySelectorAll('.slayt');
    const noktalar = document.querySelectorAll('.nokta');
    const prevBtn = document.getElementById('prevSlayt');
    const nextBtn = document.getElementById('nextSlayt');
    
    let mevcutSlayt = 0;
    let sliderInterval;

    function slaytGoster(index) {
        if (slaytlar.length === 0) return;
        slaytlar.forEach(s => s.classList.remove('aktif'));
        noktalar.forEach(n => n.classList.remove('aktif'));
        
        slaytlar[index].classList.add('aktif');
        noktalar[index].classList.add('aktif');
        mevcutSlayt = index;
    }

    function sonrakiSlayt() {
        let yeniIndex = mevcutSlayt + 1;
        if (yeniIndex >= slaytlar.length) yeniIndex = 0;
        slaytGoster(yeniIndex);
    }

    function oncekiSlayt() {
        let yeniIndex = mevcutSlayt - 1;
        if (yeniIndex < 0) yeniIndex = slaytlar.length - 1;
        slaytGoster(yeniIndex);
    }

    function otomatikBaslat() {
        clearInterval(sliderInterval);
        sliderInterval = setInterval(sonrakiSlayt, 5000);
    }

    if (slaytlar.length > 0) {
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                sonrakiSlayt();
                otomatikBaslat();
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                oncekiSlayt();
                otomatikBaslat();
            });
        }

        noktalar.forEach(nokta => {
            nokta.addEventListener('click', (e) => {
                const index = parseInt(e.target.getAttribute('data-index'));
                slaytGoster(index);
                otomatikBaslat();
            });
        });

        otomatikBaslat();
    }

    // ==========================================
    // 2. MOBİL RESPONSİVE MENÜ SİSTEMİ
    // ==========================================
    const mobilMenuButon = document.getElementById('mobilMenuButon');
    const navMenu = document.getElementById('navMenu');

    if (mobilMenuButon && navMenu) {
        mobilMenuButon.addEventListener('click', function() {
            navMenu.classList.toggle('mobil-aktif');
            const ikon = mobilMenuButon.querySelector('i');
            if (ikon) {
                if (navMenu.classList.contains('mobil-aktif')) {
                    ikon.className = 'fa-solid fa-xmark';
                } else {
                    ikon.className = 'fa-solid fa-bars';
                }
            }
        });
    }

    // ==========================================
    // 3. ANLIK BORSA VERİ SİMÜLASYONU
    // ==========================================
    const hisseFiyatAlani = document.getElementById('hisseFiyat');
    const hisseDegisimAlani = document.getElementById('hisseDegisim');

    // Başlangıç değerlerini sakla
    const baslangicFiyat = 24.12;
    const baslangicDegisim = 1.45;

    // SessionStorage'dan veya başlangıç değerlerinden veri al
    function borsaVerisiBaslat() {
        if (!hisseFiyatAlani || !hisseDegisimAlani) return;
        
        let gecerliFiyat = sessionStorage.getItem('petkmFiyat') ? parseFloat(sessionStorage.getItem('petkmFiyat')) : baslangicFiyat;
        let gecerliDegisim = sessionStorage.getItem('petkmDegisim') ? parseFloat(sessionStorage.getItem('petkmDegisim')) : baslangicDegisim;
        
        hisseFiyatAlani.innerText = gecerliFiyat.toFixed(2) + ' TL';
        
        if (gecerliDegisim >= 0) {
            hisseDegisimAlani.innerText = '+' + gecerliDegisim.toFixed(2) + '%';
            hisseDegisimAlani.style.color = '#2ecc71';
        } else {
            hisseDegisimAlani.innerText = gecerliDegisim.toFixed(2) + '%';
            hisseDegisimAlani.style.color = '#e74c3c';
        }
    }

    function borsaVerisiGuncelle() {
        if (!hisseFiyatAlani || !hisseDegisimAlani) return;
        
        let suAnkiFiyat = parseFloat(hisseFiyatAlani.innerText.replace(' TL', ''));
        let degisimYuzde = (Math.random() * 0.4) - 0.18; 
        let yeniFiyat = suAnkiFiyat + (suAnkiFiyat * (degisimYuzde / 100));
        
        hisseFiyatAlani.innerText = yeniFiyat.toFixed(2) + ' TL';
        sessionStorage.setItem('petkmFiyat', yeniFiyat.toFixed(2));
        
        let toplamDegisim = parseFloat(hisseDegisimAlani.innerText.replace('%', '').replace('+', ''));
        let yeniToplamDegisim = toplamDegisim + degisimYuzde;
        
        if (yeniToplamDegisim >= 0) {
            hisseDegisimAlani.innerText = '+' + yeniToplamDegisim.toFixed(2) + '%';
            hisseDegisimAlani.style.color = '#2ecc71';
        } else {
            hisseDegisimAlani.innerText = yeniToplamDegisim.toFixed(2) + '%';
            hisseDegisimAlani.style.color = '#e74c3c';
        }
        sessionStorage.setItem('petkmDegisim', yeniToplamDegisim.toFixed(2));
    }

    if (hisseFiyatAlani) {
        borsaVerisiBaslat();
        setInterval(borsaVerisiGuncelle, 4000);
    }

    // ==========================================
    // 4. SAYAC ANİMASYONU (SCROLL İLE ÇALIŞAN)
    // ==========================================
    const sayacBolumu = document.querySelector('.sayac-bolumu');
    const sayaclar = document.querySelectorAll('.sayac-sayi');
    let sayaclarBasladi = false;

    function formatSayacDegeri(value, decimals) {
        return decimals > 0 ? value.toFixed(decimals) : Math.round(value).toString();
    }

    function sayacAnimate(sayac) {
        const hedef = parseFloat(sayac.dataset.target) || 0;
        const decimals = parseInt(sayac.dataset.decimals, 10) || 0;
        const suffix = sayac.dataset.suffix || '';
        const sure = 1800;
        let baslangic = null;

        function step(timestamp) {
            if (!baslangic) baslangic = timestamp;
            const progress = Math.min((timestamp - baslangic) / sure, 1);
            const deger = hedef * progress;
            sayac.textContent = formatSayacDegeri(deger, decimals) + suffix;
            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                sayac.textContent = formatSayacDegeri(hedef, decimals) + suffix;
            }
        }

        window.requestAnimationFrame(step);
    }

    if (sayacBolumu && sayaclar.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!sayaclarBasladi && entry.isIntersecting) {
                    sayaclarBasladi = true;
                    sayaclar.forEach(sayac => sayacAnimate(sayac));
                }
            });
        }, { threshold: 0.4 });

        observer.observe(sayacBolumu);
    }
});
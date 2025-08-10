async function durmayanBegeniGeriCek() {
    let toplam = 0;
    console.log('🔥 DURMAYAN beğeni geri çekme başlıyor...');
    
    while (true) {
        try {
            const begeniler = document.querySelectorAll('[data-testid="unlike"]');
            
            if (begeniler.length > 0) {
                begeniler[0].click();
                toplam++;
                console.log(`${toplam}. beğeni geri çekildi`);
                await new Promise(r => setTimeout(r, 200));
            } else {
                console.log('Scroll yapıyorum...');
                // 2.5 kat daha hızlı scroll
                window.scrollBy(0, 7500 + Math.random() * 5000); 
                await new Promise(r => setTimeout(r, 2000));
                
                const yeniler = document.querySelectorAll('[data-testid="unlike"]');
                if (yeniler.length === 0) {
                    window.scrollBy(0, 12500); // 2.5 kat arttırıldı
                    await new Promise(r => setTimeout(r, 3000));
                }
            }
        } catch (error) {
            console.log('Hata oldu ama devam ediyorum:', error);
            await new Promise(r => setTimeout(r, 1000));
        }
        
        if (toplam > 0 && toplam % 50 === 0) {
            console.log(`💪 ${toplam} beğeni tamamlandı, 5 saniye mola...`);
            await new Promise(r => setTimeout(r, 5000));
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    // Gerekli elementleri seç
    const form = document.getElementById('projectForm');
    const successMessage = document.getElementById('successMessage');

    // Elementlerin bulunup bulunmadığını kontrol et (hata ayıklama için)
    if (!form) {
        console.error('HATA: projectForm ID\'li form bulunamadı!');
        return;
    }
    if (!successMessage) {
        console.error('HATA: successMessage ID\'li element bulunamadı!');
        return;
    }

    // Modalı kapatmak için kullanılacak fonksiyon
    const closeFormModal = () => {
        const modal = document.getElementById('projectModal');
        if (modal) {
            modal.classList.remove('active');
        }
        document.body.style.overflow = 'auto';

        // Formu sıfırla ve bir sonraki açılış için hazırla
        form.reset();
        form.style.display = 'block';
        successMessage.style.display = 'none';
    };

    // Form gönderimini dinle
    form.addEventListener('submit', function (e) {
        e.preventDefault(); // Sayfanın yenilenmesini engelle

        // 1. Formdaki TÜM verileri al
        const formData = {
            fullName: document.getElementById('fullName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value || 'Belirtilmedi',
            projectType: document.getElementById('projectType').value,
            description: document.getElementById('description').value,
            deadline: document.getElementById('deadline').value,
            budget: document.getElementById('budget').value || 'Belirtilmedi',
            notes: document.getElementById('notes').value || 'Yok',
            timestamp: Date.now() // Kayıt zamanı
        };

        // 2. Firebase'e kaydet
        // 'database' değişkeni, 'matrix.js' tarafından 'window' nesnesine eklendi.
        try {
            const newRef = window.database.ref('projects').push(); // 'projects' adında bir koleksiyona yeni kayıt ekle
            newRef.set(formData)
                .then(() => {
                    // 3. Başarılı olduysa:

                    // Formu gizle, başarı mesajını göster
                    form.style.display = 'none';
                    successMessage.style.display = 'block';

                    // 3 saniye sonra modalı otomatik kapat
                    setTimeout(() => {
                        closeFormModal();
                    }, 3000);
                })
                .catch((error) => {
                    // 4. Hata oluşursa:
                    console.error('Firebase\'e kaydederken hata oluştu: ', error);
                    alert('Form gönderilirken bir hata oluştu: ' + error.message);
                });
        } catch (error) {
            console.error('Veritabanı hatası (database değişkeni tanımlı değil mi?): ', error);
            alert('Veritabanı bağlantı hatası. Lütfen konsolu kontrol edin.');
        }
    });
});
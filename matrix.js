document.addEventListener('DOMContentLoaded', () => {
    // ====== Firebase Setup ======
    // İŞTE SENİN GERÇEK VE DÜZELTİLMİŞ KODUN
    const firebaseConfig = {
      apiKey: "AIzaSyBZg2DX5Lp_S16gHdAippgS9IDEYGL125g",
      authDomain: "kisisel-wep-site-fbc3e.firebaseapp.com",
      projectId: "kisisel-wep-site-fbc3e",
      storageBucket: "kisisel-wep-site-fbc3e.firebasestorage.app",
      messagingSenderId: "907286929680",
      appId: "1:907286929680:web:8efccc7b9ce515899d8595",

      // !!! EN ÖNEMLİ EKSİK PARÇA BURASIYDI !!!
      // Senin proje ID'ne göre doğru URL'yi ekledim:
      databaseURL: "https://kisisel-wep-site-fbc3e-default-rtdb.firebaseio.com"
    };

    // Firebase'i başlat
    firebase.initializeApp(firebaseConfig);
    // Veritabanı referansını global yap ki diğer scriptler de kullansın
    window.database = firebase.database();

    // Örnek: animasyon hızını Firebase'den çek
    let fontSize = 14;
    window.database.ref('matrixSettings/fontSize').on('value', (snapshot) => {
        fontSize = snapshot.val() || 14;
    });

    // ====== Canvas Setup ======
    const canvas = document.getElementById('matrix-canvas');
    if (!canvas) {
        console.error("Hata: 'matrix-canvas' ID'li element bulunamadı!");
        return;
    }
    const ctx = canvas.getContext('2d');

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    // ====== Matrix Rain Setup ======
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789</>{}[]();';
    let columns = Math.floor(canvas.width / fontSize);
    let drops = Array(columns).fill(1);

    function updateColumns() {
        columns = Math.floor(canvas.width / fontSize);
        drops = Array(columns).fill(1);
    }
    window.addEventListener('resize', updateColumns);

    // ====== Draw Function ======
    function drawMatrix() {
        // Hafif kararma (iz efekti)
        ctx.fillStyle = 'rgba(10, 10, 30, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        for (let i = 0; i < drops.length; i++) {
            // Gradient renk
            const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
            gradient.addColorStop(0, '#0ea5e9');
            gradient.addColorStop(0.5, '#764ba2');
            gradient.addColorStop(1, '#f093fb');
            ctx.fillStyle = gradient;

            ctx.font = `${fontSize}px monospace`;
            const text = characters[Math.floor(Math.random() * characters.length)];
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);

            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }

        requestAnimationFrame(drawMatrix);
    }

    // Başlat
    drawMatrix();
});
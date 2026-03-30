document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("showHeartBtn");
    const heartStage = document.getElementById("heartStage");
    const particlesContainer = document.getElementById("particles");

    btn.addEventListener("click", () => {
        // 1. حركة انفجار الزر
        btn.classList.add("explode");
        
        // إنشاء جزيئات متطايرة لحظة الانفجار
        createBurst(btn);

        // 2. الانتظار حتى يختفي الزر تماماً، ثم عرض مسرح القلب
        setTimeout(() => {
            btn.style.display = "none";
            heartStage.classList.remove("hidden");
            
            // فرض إعادة الحساب للمتصفح (Reflow) لضمان بدء الحركة من جديد
            void heartStage.offsetWidth;
            
            // إضافة فئة العرض لتفعيل حركة القلب والنص
            heartStage.classList.add("show");
            
            // تأخير بدء القلوب المتطايرة
            setTimeout(startFloatingParticles, 3000);
        }, 600);
    });

    // وظيفة لإنشاء انفجار لحظي لجزيئات القلوب عند الضغط على الزر
    function createBurst(element) {
        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        for (let i = 0; i < 25; i++) {
            const burstParticle = document.createElement("div");
            burstParticle.className = "particle";
            
            const size = Math.random() * 25 + 15;
            burstParticle.style.width = `${size}px`;
            burstParticle.style.height = `${size}px`;
            // استخدام صورة إيموجي مطابقة لتصميم Apple (iOS) عالي الدقة
            burstParticle.innerHTML = `<img src="https://raw.githubusercontent.com/iamcal/emoji-data/master/img-apple-160/1f60d.png" style="width: 100%; height: 100%; filter: drop-shadow(0 0 5px rgba(0,0,0,0.2));" alt="😍">`;
            
            burstParticle.style.left = `${centerX - size/2}px`;
            burstParticle.style.top = `${centerY - size/2}px`;
            
            // حساب زوايا وسرعات عشوائية للانفجار الدائري
            const angle = Math.random() * Math.PI * 2;
            const velocity = Math.random() * 120 + 50;
            const tx = Math.cos(angle) * velocity;
            const ty = Math.sin(angle) * velocity;
            
            burstParticle.style.animation = "none"; 
            burstParticle.style.transition = "all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
            burstParticle.style.transform = `translate(0, 0) scale(1)`;
            burstParticle.style.opacity = "1";
            
            particlesContainer.appendChild(burstParticle);
            
            // تفعيل حركة الانفجار في الإطار الزمني التالي
            requestAnimationFrame(() => {
                burstParticle.style.transform = `translate(${tx}px, ${ty}px) scale(0)`;
                burstParticle.style.opacity = "0";
            });
            
            // إزالة الجزيئات بعد انتهاء الحركة
            setTimeout(() => burstParticle.remove(), 800);
        }
    }

    // وظيفة لإطلاق قلوب متطايرة عشوائياً في الخلفية بشكل مستمر
    function startFloatingParticles() {
        setInterval(() => {
            const particle = document.createElement("div");
            particle.className = "particle";
            
            const size = Math.random() * 30 + 20; // أحجام مختلفة
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            // استخدام تصميم iOS Apple للإيموجي 😍 الثابت 
            particle.innerHTML = `<img src="https://raw.githubusercontent.com/iamcal/emoji-data/master/img-apple-160/1f60d.png" style="width: 100%; height: 100%; filter: drop-shadow(0 0 5px rgba(0,0,0,0.2));" alt="😍">`;
            
            // توزيع عشوائي على عرض الشاشة
            particle.style.left = `${Math.random() * 100}vw`;
            
            // سرعة تطاير عشوائية بين 5 و 9 ثوانٍ
            const duration = Math.random() * 4 + 5;
            particle.style.animationDuration = `${duration}s`;
            
            // تأخير عشوائي بسيط لبداية الحركة
            particle.style.animationDelay = `${Math.random() * 2}s`;
            
            particlesContainer.appendChild(particle);
            
            // إزالة القلوب بعد خروجها من الشاشة للحفاظ على أداء المتصفح
            setTimeout(() => {
                particle.remove();
            }, (duration + 2) * 1000);
        }, 350); // إطلاق قلب جديد كل مسافة زمنية بسيطة
    }
});

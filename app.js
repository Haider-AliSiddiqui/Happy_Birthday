 // State & Personalization Elements
    let herName = '';
    let senderName = '';
    let angryClickCount = 0;

    const angryMessages = [
      "Arre nahi yaar! 13 December ko gussa allowed hi nahi hai 🙈",
      "Ek choti si sorry ke baad itna gussa? Please thora sa muskura do 🥺",
      "Dekho yeh button bhi chahta hai ke tum maaf kar do 😄",
      "Acha baba, ab to smile banti hai — birthday girl gussa nahi karti! 🎂✨",
      "System error: 'Gussa' option aaj ke din kaam nahi kar raha 💖"
    ];

    // DOM References
    const welcomeScreen = document.getElementById('welcomeScreen');
    const mainStoryScreen = document.getElementById('mainStoryScreen');
    const openCardBtn = document.getElementById('openCardBtn');
    const forgiveBtn = document.getElementById('forgiveBtn');
    const angryBtn = document.getElementById('angryBtn');
    const reactionBanner = document.getElementById('reactionBanner');
    const celebrationBox = document.getElementById('celebrationBox');
    const choiceButtonsArea = document.getElementById('choiceButtonsArea');

    // Modal References
    const customizeModal = document.getElementById('customizeModal');
    const openCustomizeBtn = document.getElementById('openCustomizeBtn');
    const closeCustomizeBtn = document.getElementById('closeCustomizeBtn');
    const saveCustomBtn = document.getElementById('saveCustomBtn');
    const herNameInput = document.getElementById('herNameInput');

    // Open Main Card
    openCardBtn.addEventListener('click', () => {
      welcomeScreen.classList.add('hidden');
      mainStoryScreen.classList.remove('hidden');
      launchConfettiBurst();
    });

    // Navigation between cards
    function goToStep(stepIndex) {
      for (let i = 0; i < 3; i++) {
        const stepEl = document.getElementById(`step-${i}`);
        const dotEl = document.getElementById(`dot-${i}`);
        if (i === stepIndex) {
          stepEl.classList.remove('hidden');
          dotEl.classList.remove('w-2', 'bg-rose-200');
          dotEl.classList.add('w-7', 'bg-rose-500');
        } else {
          stepEl.classList.add('hidden');
          dotEl.classList.remove('w-7', 'bg-rose-500');
          dotEl.classList.add('w-2', 'bg-rose-200');
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Playful "Angry" Button Interaction
    angryBtn.addEventListener('click', () => {
      const msg = angryMessages[angryClickCount % angryMessages.length];
      angryClickCount++;
      reactionBanner.textContent = msg;
      reactionBanner.classList.remove('bg-amber-50', 'border-amber-200/80', 'text-amber-800');
      reactionBanner.classList.add('bg-rose-50', 'border-rose-200', 'text-rose-700');

      // Gently shrink angry button & grow forgive button
      const scaleDown = Math.max(0.78, 1 - angryClickCount * 0.06);
      const scaleUp = Math.min(1.14, 1 + angryClickCount * 0.04);
      angryBtn.style.transform = `scale(${scaleDown})`;
      forgiveBtn.style.transform = `scale(${scaleUp})`;

      if (angryClickCount >= 4) {
        angryBtn.textContent = "Acha chalo, thora sa maaf kiya 😅";
      }
    });

    // "Forgive & Smile" Celebration Interaction
    forgiveBtn.addEventListener('click', () => {
      choiceButtonsArea.classList.add('hidden');
      reactionBanner.classList.add('hidden');
      celebrationBox.classList.remove('hidden');
      launchConfettiBurst();
      setTimeout(launchConfettiBurst, 600);
    });

    // Load saved names (agar pehle save kiye hain)
    const savedNames = JSON.parse(localStorage.getItem('birthdayCardNames') || '{}');
    if (savedNames.herName) herName = savedNames.herName;
    if (savedNames.senderName) senderName = savedNames.senderName;

    function applySavedNames() {
      const welcomeNameDisplay = document.getElementById('welcomeNameDisplay');
      const finalNameDisplay = document.getElementById('finalNameDisplay');
      const senderSignOff = document.getElementById('senderSignOff');

      if (herName) {
        welcomeNameDisplay.textContent = `, ${herName}`;
        finalNameDisplay.textContent = ` ${herName}`;
      } else {
        welcomeNameDisplay.textContent = '';
        finalNameDisplay.textContent = '';
      }

      if (senderName) {
        senderSignOff.textContent = `— ${senderName} 🤍`;
      } else {
        senderSignOff.textContent = '— Tumhari khushi chahne wala 🤍';
      }
    }

    // Page load: agar naam pehle se saved hai to inputs pre-fill karke apply karo,
    // warna popup sab se pehle khul jaye
    if (herName) {
      herNameInput.value = herName;
      applySavedNames();
    }

    // Customize Modal Handlers
    openCustomizeBtn.addEventListener('click', () => {
      customizeModal.classList.remove('hidden');
      customizeModal.classList.add('flex');
    });

    // Pehli dafa (jab naam saved na ho) popup khud khul jaye ga
    if (!herName) {
      openCustomizeBtn.click();
    }

    closeCustomizeBtn.addEventListener('click', () => {
      customizeModal.classList.add('hidden');
      customizeModal.classList.remove('flex');
    });

    saveCustomBtn.addEventListener('click', () => {
      herName = herNameInput.value.trim();

      // Naam save karo taake agla page open hone par wahi naam nazar aaye
      localStorage.setItem('birthdayCardNames', JSON.stringify({ herName }));

      applySavedNames();

      customizeModal.classList.add('hidden');
      customizeModal.classList.remove('flex');
    });

    // Lightweight Canvas Confetti Engine
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationFrameId = null;

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    const colors = ['#fb7185', '#f43f5e', '#f472b6', '#fbbf24', '#fda4af', '#c084fc'];

    function launchConfettiBurst() {
      for (let i = 0; i < 65; i++) {
        particles.push({
          x: canvas.width * (0.2 + Math.random() * 0.6),
          y: canvas.height * 0.45,
          vx: (Math.random() - 0.5) * 10,
          vy: (Math.random() - 1) * 11 - 2,
          size: Math.random() * 7 + 4,
          color: colors[Math.floor(Math.random() * colors.length)],
          rotation: Math.random() * 360,
          rotationSpeed: (Math.random() - 0.5) * 10,
          gravity: 0.25,
          alpha: 1
        });
      }
      if (!animationFrameId) {
        animateConfetti();
      }
    }

    function animateConfetti() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p, index) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.rotation += p.rotationSpeed;
        p.alpha -= 0.012;

        if (p.alpha <= 0) {
          particles.splice(index, 1);
          return;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        ctx.restore();
      });

      if (particles.length > 0) {
        animationFrameId = requestAnimationFrame(animateConfetti);
      } else {
        animationFrameId = null;
      }
    }
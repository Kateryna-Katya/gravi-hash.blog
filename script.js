document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();

    /* --- 1. MOBILE MENU LOGIC --- */
    const burger = document.getElementById('burger');
    const nav = document.getElementById('nav');
    const navLinks = document.querySelectorAll('.nav__link');

    const toggleMenu = () => {
        burger.classList.toggle('is-active');
        nav.classList.toggle('is-active');
        document.body.style.overflow = nav.classList.contains('is-active') ? 'hidden' : '';
    };

    burger.addEventListener('click', toggleMenu);
    navLinks.forEach(link => link.addEventListener('click', () => {
        if (nav.classList.contains('is-active')) toggleMenu();
    }));

    /* --- 2. THREE.JS HERO ANIMATION --- */
    const initHeroAnimation = () => {
        const container = document.getElementById('hero-canvas');
        if (!container) return;
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
        camera.position.z = 400;
        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setSize(container.clientWidth, container.clientHeight);
        container.appendChild(renderer.domElement);

        const particleCount = 300;
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);
        for(let i=0; i<particleCount*3; i++) positions[i] = (Math.random() - 0.5) * 600;
        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        const material = new THREE.PointsMaterial({ color: 0xff007f, size: 3 });
        const points = new THREE.Points(geometry, material);
        scene.add(points);

        const animate = () => {
            requestAnimationFrame(animate);
            points.rotation.y += 0.001;
            renderer.render(scene, camera);
        };
        animate();
    };
    initHeroAnimation();

    /* --- 3. FORM VALIDATION & CAPTCHA --- */
    const form = document.getElementById('ai-form');
    const phoneInput = document.getElementById('phone-input');
    const captchaLabel = document.getElementById('captcha-label');
    const successMsg = document.getElementById('form-success');

    // Генерация капчи
    let num1 = Math.floor(Math.random() * 10);
    let num2 = Math.floor(Math.random() * 10);
    let captchaResult = num1 + num2;
    captchaLabel.textContent = `Решите пример: ${num1} + ${num2} = ?`;

    // Валидация телефона (только цифры)
    phoneInput.addEventListener('input', (e) => {
        e.target.value = e.target.value.replace(/[^\d+]/g, '');
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const userCaptcha = document.getElementById('captcha-input').value;

        if (parseInt(userCaptcha) !== captchaResult) {
            alert('Ошибка капчи! Попробуйте еще раз.');
            return;
        }

        // Имитация AJAX
        const submitBtn = form.querySelector('.form__submit');
        submitBtn.style.opacity = '0.5';
        submitBtn.innerText = 'Отправка...';

        setTimeout(() => {
            form.reset();
            submitBtn.style.display = 'none';
            successMsg.style.display = 'block';
        }, 1500);
    });

    /* --- 4. COOKIE POPUP --- */
    const cookiePopup = document.getElementById('cookie-popup');
    const cookieAccept = document.getElementById('cookie-accept');

    if (!localStorage.getItem('cookies-accepted')) {
        setTimeout(() => cookiePopup.classList.add('is-active'), 2000);
    }

    cookieAccept.addEventListener('click', () => {
        localStorage.setItem('cookies-accepted', 'true');
        cookiePopup.classList.remove('is-active');
    });

    /* --- 5. SCROLL EFFECTS --- */
    window.addEventListener('scroll', () => {
        const header = document.querySelector('.header');
        header.style.padding = window.scrollY > 50 ? '12px 0' : '20px 0';
        header.style.background = window.scrollY > 50 ? 'rgba(15, 2, 26, 0.95)' : 'rgba(15, 2, 26, 0.8)';
    });
});
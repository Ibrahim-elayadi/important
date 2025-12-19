document.addEventListener('DOMContentLoaded', () => {
    // Auth Modal Elements
    const modal = document.getElementById('authModal');
    const overlay = document.getElementById('authModalOverlay');
    const closeBtn = document.getElementById('authModalClose');
    const navBtn = document.getElementById('authNavBtn');
    const loginForm = document.getElementById('authLoginForm');
    const signupForm = document.getElementById('authSignupForm');
    const profileSection = document.getElementById('authUserProfile');
    const logoutBtn = document.getElementById('authLogoutBtn');
    const toggleSignup = document.getElementById('toggleSignup');
    const toggleLogin = document.getElementById('toggleLogin');
    const authError = document.getElementById('authError');
    const authError2 = document.getElementById('authError2');
    const loginSubmitBtn = document.getElementById('loginSubmitBtn');
    const signupSubmitBtn = document.getElementById('signupSubmitBtn');

    // Menu Elements
    const menuToggle = document.querySelector('.menu-toggle');
    const sideMenu = document.querySelector('.side-menu');
    const sideMenuOverlay = document.querySelector('.side-menu-overlay');
    const mainContent = document.querySelector('.main-content');
    const nav = document.querySelector('nav');
    const closeMenuBtn = document.querySelector('.menu-close-btn');

    // Lab Card Elements
    const labCards = document.querySelectorAll('.lab-card');

    // ===== AUTH MODAL FUNCTIONS =====
    navBtn.addEventListener('click', () => {
        if (navBtn.classList.contains('logged-in')) {
            logout();
        } else {
            openModal();
        }
    });

    function openModal() {
        modal.classList.add('active');
        overlay.classList.add('active');
    }

    function closeModal() {
        modal.classList.remove('active');
        overlay.classList.remove('active');
    }

    closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', closeModal);

    toggleSignup.addEventListener('click', (e) => {
        e.preventDefault();
        loginForm.style.display = 'none';
        signupForm.style.display = 'block';
        authError.classList.remove('show');
    });

    toggleLogin.addEventListener('click', (e) => {
        e.preventDefault();
        signupForm.style.display = 'none';
        loginForm.style.display = 'block';
        authError2.classList.remove('show');
    });

    loginSubmitBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const email = document.getElementById('authLoginEmail').value;
        const password = document.getElementById('authLoginPassword').value;

        if (!email || password.length < 6) {
            authError.textContent = 'Invalid email or password';
            authError.classList.add('show');
            return;
        }

        const name = email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1);
        showProfile(name, email);
        closeModal();
        loginForm.reset();
    });

    signupSubmitBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const name = document.getElementById('authSignupName').value;
        const email = document.getElementById('authSignupEmail').value;
        const pwd1 = document.getElementById('authSignupPassword').value;
        const pwd2 = document.getElementById('authSignupPassword2').value;

        if (!name || !email) {
            authError2.textContent = 'Please fill all fields';
            authError2.classList.add('show');
            return;
        }

        if (pwd1 !== pwd2) {
            authError2.textContent = 'Passwords do not match';
            authError2.classList.add('show');
            return;
        }

        if (pwd1.length < 6) {
            authError2.textContent = 'Password must be at least 6 characters';
            authError2.classList.add('show');
            return;
        }

        showProfile(name, email);
        closeModal();
        signupForm.reset();
    });

    function showProfile(name, email) {
        loginForm.style.display = 'none';
        signupForm.style.display = 'none';
        profileSection.classList.add('show');

        document.getElementById('authUserAvatar').textContent = name.charAt(0).toUpperCase();
        document.getElementById('authUserName').textContent = name;
        document.getElementById('authUserEmail').textContent = email;

        navBtn.textContent = name.split(' ')[0];
        navBtn.classList.add('logged-in');
    }

    function logout() {
        profileSection.classList.remove('show');
        loginForm.style.display = 'block';
        signupForm.style.display = 'none';
        navBtn.textContent = 'Sign In';
        navBtn.classList.remove('logged-in');
        loginForm.reset();
        signupForm.reset();
        closeModal();
    }

    logoutBtn.addEventListener('click', logout);

    // ===== MENU FUNCTIONS =====
    function closeMenu() {
        sideMenu.classList.remove('active');
        sideMenuOverlay.classList.remove('active');
        mainContent.classList.remove('blur');
        nav.classList.remove('blur');
        closeMenuBtn.classList.remove('active');
    }

    menuToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        sideMenu.classList.toggle('active');
        sideMenuOverlay.classList.toggle('active');
        mainContent.classList.toggle('blur');
        nav.classList.toggle('blur');
        closeMenuBtn.classList.toggle('active');
    });

    sideMenuOverlay.addEventListener('click', closeMenu);
    closeMenuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        closeMenu();
    });

    document.querySelectorAll('.side-menu a').forEach(item => {
        item.addEventListener('click', closeMenu);
    });

    // ===== SIMULATIONS GRID =====
    const carousel = document.querySelector('.simulations-carousel');
    const simulationsSection = document.querySelector('.simulations-section');
    const tagBtns = document.querySelectorAll('.tag-btn');
    const simulationCards = document.querySelectorAll('.simulation-card');

    // Background transition based on scroll position
    window.addEventListener('scroll', () => {
        const sectionTop = simulationsSection.getBoundingClientRect().top;
        const sectionBottom = simulationsSection.getBoundingClientRect().bottom;
        const windowHeight = window.innerHeight;

        // Check if section is in viewport
        if (sectionTop < windowHeight && sectionBottom > 0) {
            // Calculate how much of the section is visible
            const visibleAmount = Math.min(windowHeight, sectionBottom) - Math.max(0, sectionTop);
            const sectionHeight = simulationsSection.offsetHeight;
            const visiblePercentage = visibleAmount / sectionHeight;

            // Add dark background class when section is mostly visible
            if (visiblePercentage > 0.3) {
                simulationsSection.classList.add('dark-bg');
            } else {
                simulationsSection.classList.remove('dark-bg');
            }
        } else if (sectionTop > windowHeight) {
            // Section is below viewport
            simulationsSection.classList.remove('dark-bg');
        } else if (sectionBottom < 0) {
            // Section is above viewport
            simulationsSection.classList.add('dark-bg');
        }
    });

    // Filter functionality
    tagBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            tagBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            // Filter cards
            simulationCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-category') === filter) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    // Card click handlers
    simulationCards.forEach(card => {
        card.addEventListener('click', () => {
            if (navBtn.classList.contains('logged-in')) {
                const title = card.querySelector('h3').textContent;
                console.log('Starting: ' + title);
            } else {
                openModal();
            }
        });
    });

    // ===== LOADING SCREEN =====
    window.addEventListener('load', () => {
        setTimeout(() => {
            const loadingScreen = document.getElementById('loadingScreen');
            if (loadingScreen) loadingScreen.classList.add('hidden');
        }, 4000);
    });

    // ===== CTA BUTTON =====
    const ctaButton = document.querySelector('.cta-button');
    ctaButton.addEventListener('click', () => {
        if (!navBtn.classList.contains('logged-in')) {
            openModal();
        } else {
            // Scroll to simulations section
            document.querySelector('.simulations-section').scrollIntoView({ behavior: 'smooth' });
        }
    });

    // ===== SMOOTH SCROLLING =====
    document.documentElement.style.scrollBehavior = 'smooth';
});
const map = document.getElementById('labMap');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

if (prefersDark && map) {
  map.src =
    'https://www.google.com/maps?q=Casablanca%20Morocco&output=embed&darkmode=1';
}

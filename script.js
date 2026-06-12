// === Scroll Progress ===
const progressBar = document.getElementById('scroll-progress');
window.addEventListener('scroll', () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = (window.scrollY / total * 100) + '%';
});

// === Floating Particles ===
const container = document.getElementById('particles');
const particleColors = ['rgba(212,175,55,0.7)', 'rgba(247,214,224,0.6)', 'rgba(255,255,255,0.4)', 'rgba(183,141,255,0.5)'];
for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 5 + 2;
    p.style.cssText = `
        width:${size}px; height:${size}px;
        background:${particleColors[Math.floor(Math.random() * particleColors.length)]};
        left:${Math.random() * 100}%;
        animation-duration:${Math.random() * 12 + 8}s;
        animation-delay:${Math.random() * 8}s;
    `;
    container.appendChild(p);
}

// === Theme Toggle ===
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;
themeToggle.addEventListener('click', () => {
    if (html.getAttribute('data-theme') === 'light') {
        html.setAttribute('data-theme', 'dark');
        themeToggle.textContent = '☀️';
    } else {
        html.setAttribute('data-theme', 'light');
        themeToggle.textContent = '🌙';
    }
});

// === Mobile Navigation ===
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');
mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    mobileMenuBtn.textContent = navLinks.classList.contains('active') ? '✕' : '☰';
});
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileMenuBtn.textContent = '☰';
    });
});

// === Navbar scroll ===
const navbar = document.getElementById('navbar');
const scrollTopBtn = document.getElementById('scrollTop');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
    scrollTopBtn.classList.toggle('visible', window.scrollY > 500);
});
scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// === Scroll Animations ===
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));

// === Counter Animation ===
const counters = document.querySelectorAll('.stat-number[data-target]');
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const el = entry.target;
            const target = +el.getAttribute('data-target');
            const span = el.querySelector('span');
            let current = 0;
            const step = target / 60;
            const timer = setInterval(() => {
                current = Math.min(current + step, target);
                span.textContent = Math.floor(current);
                if (current >= target) clearInterval(timer);
            }, 25);
            counterObserver.unobserve(el);
        }
    });
}, { threshold: 0.5 });
counters.forEach(c => counterObserver.observe(c));

// === View More Events ===
const viewMoreBtn = document.getElementById('viewMoreBtn');
const extraEvents = document.getElementById('extraEvents');
let expanded = false;
viewMoreBtn.addEventListener('click', () => {
    expanded = !expanded;
    extraEvents.classList.toggle('expanded', expanded);
    viewMoreBtn.classList.toggle('expanded', expanded);
    viewMoreBtn.querySelector('.btn-label').textContent = expanded ? 'Show Less' : 'View More Events';

    if (expanded) {
        // Trigger animate-on-scroll for new cards
        setTimeout(() => {
            extraEvents.querySelectorAll('.event-card').forEach((card, i) => {
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, i * 80);
            });
        }, 50);
    } else {
        extraEvents.querySelectorAll('.event-card').forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
        });
        // Scroll back to section title
        document.getElementById('services').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
});
// Initial state for extra cards
extraEvents.querySelectorAll('.event-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
});

// === Gallery ===
const filterBtns = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter');
        galleryItems.forEach(item => {
            item.style.display = (filter === 'all' || item.classList.contains(filter)) ? 'block' : 'none';
        });
    });
});
galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        lightboxImg.src = item.querySelector('img').src;
        lightbox.classList.add('active');
    });
});
lightboxClose.addEventListener('click', () => lightbox.classList.remove('active'));
lightbox.addEventListener('click', e => { if (e.target !== lightboxImg) lightbox.classList.remove('active'); });

// === Translations ===
const translations = {
    en: {
        logoText: "AM Elite Events",
        navHome: "Home", navAbout: "About Us", navServices: "Services", navGallery: "Gallery", navContact: "Contact",
        heroTitle: "AM ELITE EVENTS", heroSubtitle: "Life's Biggest Moments, Perfectly Planned",
        btnCall: "📞 Call Now", btnWa: "💬 WhatsApp", btnExplore: "Explore Services",
        aboutTitle: "About Us", aboutSubtitle: "Creating unforgettable memories through exceptional planning.",
        aboutHeading: "Crafting Your Dream Events Into Reality",
        aboutDesc1: "AM Elite Events is a premium professional event management company dedicated to delivering flawless, high-end experiences. From intimate gatherings to grand celebrations, we handle every intricate detail so you can enjoy your special day stress-free.",
        aboutDesc2: "We specialize in a comprehensive range of services ensuring a cohesive and luxurious aesthetic for weddings, corporate events, and personal milestones.",
        proprietorTitle: "Proprietor",
        servicesTitle: "Our Elite Services", servicesSubtitle: "Creating unforgettable moments for every special occasion.",
        srvWedding: "A-Z Wedding Events", srvWeddingDesc: "Complete end-to-end luxury wedding planning, coordination, and execution.",
        srvBirthday: "Birthday Party", srvBirthdayDesc: "Themed and extravagant birthday parties for all ages.",
        srvPuberty: "Puberty Function", srvPubertyDesc: "Traditional and grand coming-of-age ceremonies.",
        srvBabyShower: "Baby Shower", srvBabyShowerDesc: "Warm, joyful baby shower celebrations crafted with love and care.",
        srvHouseWarming: "House Warming Ceremony", srvHouseWarmingDesc: "Bless your new home with traditional and elegant griha pravesh ceremonies.",
        srvMarriage60: "60's & 80's Marriage Celebration", srvMarriage60Desc: "Honour golden milestones with grand anniversary celebrations in style.",
        srvCorporate: "Corporate Events", srvCorporateDesc: "Professional corporate gatherings, launches, and team events executed flawlessly.",
        btnViewMore: "View More Events",
        supportTitle: "Our Premium Services", supportSubtitle: "Complete event solutions under one roof.",
        supCatering: "Catering", supPhoto: "Photography", supDeco: "Luxury Decoration",
        supNaadha: "Naadhaswaram", supIyer: "Iyer", supGarlands: "Flowers Garlands",
        supDJ: "DJ", supChandamelam: "Chandamelam", supChariot: "Couple Chariot",
        supBeautician: "Beautician", supReturnGifts: "Return Gifts",
        galleryTitle: "Our Masterpieces", gallerySubtitle: "Glimpses of the magical moments we've created.",
        fltAll: "All", fltWedding: "Weddings", fltDeco: "Decorations", fltCatering: "Catering",
        galWedding: "Royal Wedding", galDeco: "Floral Mandap", galCatering: "Grand Feast", galPhoto: "Candid Moments", galLighting: "Premium Lighting", galDessert: "Luxury Desserts",
        whyTitle: "Why Choose Us?", whySubtitle: "The AM Elite advantage for your perfect day.",
        whyQuality: "Premium Events", whyTeam: "Expert Team", whyAffordable: "Affordable Packages", whySat: "Satisfaction",
        contactTitle: "Get In Touch", contactSubtitle: "Let's start planning your grand event today.",
        contactInfoTitle: "Contact Information", contactPhone: "Phone", contactEmail: "Email",
        formEvent: "Select Event Type", formSubmit: "Send Message",
        footerDesign: "Designed for Excellence",
        formName: "Your Name", formPhone: "Phone Number", formMsg: "Your Message / Requirements"
    },
    ta: {
        logoText: "AM எலைட் ஈவென்ட்ஸ்",
        navHome: "முகப்பு", navAbout: "எங்களை பற்றி", navServices: "சேவைகள்", navGallery: "தொகுப்பு", navContact: "தொடர்பு",
        heroTitle: "AM எலைட் ஈவென்ட்ஸ்", heroSubtitle: "உங்கள் வாழ்வின் முக்கிய தருணங்களை சிறப்பாக திட்டமிடுகிறோம்",
        btnCall: "📞 அழைக்கவும்", btnWa: "💬 வாட்ஸ்அப்", btnExplore: "சேவைகளை பார்க்க",
        aboutTitle: "எங்களை பற்றி", aboutSubtitle: "சிறந்த திட்டமிடல் மூலம் மறக்க முடியாத நினைவுகளை உருவாக்குகிறோம்.",
        aboutHeading: "உங்கள் கனவு நிகழ்வுகளை நனவாக்குகிறோம்",
        aboutDesc1: "AM எலைட் ஈவென்ட்ஸ் ஒரு சிறந்த தொழில்முறை நிகழ்ச்சி மேலாண்மை நிறுவனமாகும். சிறிய கூட்டங்கள் முதல் பிரம்மாண்டமான கொண்டாட்டங்கள் வரை, ஒவ்வொரு விவரங்களையும் நாங்கள் கையாளுகிறோம்.",
        aboutDesc2: "திருமணங்கள், கார்ப்பரேட் நிகழ்வுகள் மற்றும் தனிப்பட்ட மைல்கற்களுக்கான ஆடம்பரமான அழகியலை உறுதி செய்யும் விரிவான சேவைகளை வழங்குவதில் நாங்கள் நிபுணத்துவம் பெற்றுள்ளோம்.",
        proprietorTitle: "உரிமையாளர்",
        servicesTitle: "எங்கள் சிறந்த சேவைகள்", servicesSubtitle: "ஒவ்வொரு சிறப்பு நிகழ்வுக்கும் மறக்க முடியாத தருணங்களை உருவாக்குகிறோம்.",
        srvWedding: "A-Z திருமண நிகழ்வுகள்", srvWeddingDesc: "முழுமையான ஆடம்பர திருமண திட்டமிடல், ஒருங்கிணைப்பு மற்றும் செயல்படுத்தல்.",
        srvBirthday: "பிறந்தநாள் விழா", srvBirthdayDesc: "அனைத்து வயதினருக்கான தீம் மற்றும் ஆடம்பர பிறந்தநாள் விழாக்கள்.",
        srvPuberty: "பூப்புனித நீராட்டு விழா", srvPubertyDesc: "பாரம்பரியமான மற்றும் பிரம்மாண்டமான விழாக்கள்.",
        srvBabyShower: "பேபி ஷவர்", srvBabyShowerDesc: "அன்பு மற்றும் கவலையுடன் கொண்டாடப்படும் குழந்தை வரவேற்பு விழா.",
        srvHouseWarming: "இல்ல வாரிசு விழா", srvHouseWarmingDesc: "பாரம்பரிய கிரிஹ பிரவேஷ் விழாவுடன் புதிய வீட்டை வாழ்த்துங்கள்.",
        srvMarriage60: "60 & 80வது திருமண விழா", srvMarriage60Desc: "தங்க மைல்கற்களை பிரம்மாண்டமான கொண்டாட்டங்களுடன் கவுரவியுங்கள்.",
        srvCorporate: "கார்ப்பரேட் நிகழ்வுகள்", srvCorporateDesc: "தொழில்முறை கார்ப்பரேட் கூட்டங்கள் மற்றும் அணி நிகழ்வுகள்.",
        btnViewMore: "மேலும் நிகழ்வுகளை பார்க்க",
        supportTitle: "எங்கள் சேவைகள்", supportSubtitle: "ஒரே இடத்தில் அனைத்து நிகழ்வு தீர்வுகளும்.",
        supCatering: "கேட்டரிங்", supPhoto: "புகைப்படம்", supDeco: "ஆடம்பர அலங்காரம்",
        supNaadha: "நாதஸ்வரம்", supIyer: "அய்யர்", supGarlands: "மலர் மாலைகள்",
        supDJ: "DJ", supChandamelam: "சண்டமேளம்", supChariot: "தம்பதி ரதம்",
        supBeautician: "அழகு நிபுணர்", supReturnGifts: "திரும்ப பரிசுகள்",
        galleryTitle: "எங்கள் படைப்புகள்", gallerySubtitle: "நாங்கள் உருவாக்கிய மாயாஜால தருணங்களின் பார்வைகள்.",
        fltAll: "அனைத்தும்", fltWedding: "திருமணங்கள்", fltDeco: "அலங்காரங்கள்", fltCatering: "கேட்டரிங்",
        galWedding: "ராஜரீக திருமணம்", galDeco: "மலர் மண்டபம்", galCatering: "பிரம்மாண்ட விருந்து", galPhoto: "அழகிய தருணங்கள்", galLighting: "சிறந்த விளக்குகள்", galDessert: "ஆடம்பர இனிப்புகள்",
        whyTitle: "ஏன் எங்களை தேர்வு செய்ய வேண்டும்?", whySubtitle: "உங்கள் சரியான நாளுக்கான AM எலைட் நன்மை.",
        whyQuality: "சிறந்த நிகழ்வுகள்", whyTeam: "நிபுணர் குழு", whyAffordable: "மலிவு பேக்கேஜ்கள்", whySat: "திருப்தி",
        contactTitle: "தொடர்பு கொள்ள", contactSubtitle: "உங்கள் பிரம்மாண்ட நிகழ்வை இன்றே திட்டமிடத் தொடங்குவோம்.",
        contactInfoTitle: "தொடர்பு தகவல்", contactPhone: "தொலைபேசி", contactEmail: "மின்னஞ்சல்",
        formEvent: "நிகழ்வு வகையைத் தேர்ந்தெடுக்கவும்", formSubmit: "செய்தி அனுப்பவும்",
        footerDesign: "சிறப்பாக வடிவமைக்கப்பட்டுள்ளது",
        formName: "உங்கள் பெயர்", formPhone: "தொலைபேசி எண்", formMsg: "உங்கள் செய்தி / தேவைகள்"
    }
};

const langToggleBtn = document.getElementById('langToggle');
let currentLang = 'en';
langToggleBtn.addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'ta' : 'en';
    langToggleBtn.textContent = currentLang === 'en' ? 'தமிழ்' : 'English';
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[currentLang][key]) el.textContent = translations[currentLang][key];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (translations[currentLang][key]) el.placeholder = translations[currentLang][key];
    });
    // Update View More button label to match language
    const label = viewMoreBtn.querySelector('.btn-label');
    if (label) label.textContent = expanded ? (currentLang === 'ta' ? 'குறைவாக காட்டு' : 'Show Less') : translations[currentLang]['btnViewMore'];
});

// === Logo Lightbox ===
const logoNavImg   = document.getElementById('logoNavImg');
const logoLightbox = document.getElementById('logo-lightbox');
const lbClose      = document.getElementById('lbClose');
const lbImgWrap    = document.getElementById('lbImgWrap');
const lbLogoImg    = document.getElementById('lbLogoImg');
const lbZoomIn     = document.getElementById('lbZoomIn');
const lbZoomOut    = document.getElementById('lbZoomOut');
const lbZoomReset  = document.getElementById('lbZoomReset');

let lbScale = 1, lbMinScale = 0.5, lbMaxScale = 5;
let lbDragging = false, lbStartX = 0, lbStartY = 0, lbTransX = 0, lbTransY = 0;

function lbApplyTransform() {
    lbLogoImg.style.transform = `translate(${lbTransX}px, ${lbTransY}px) scale(${lbScale})`;
}

function lbOpen() {
    lbScale = 1; lbTransX = 0; lbTransY = 0;
    lbApplyTransform();
    logoLightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function lbCloseModal() {
    logoLightbox.classList.remove('active');
    document.body.style.overflow = '';
}

if (logoNavImg) logoNavImg.addEventListener('click', lbOpen);
lbClose.addEventListener('click', lbCloseModal);
logoLightbox.addEventListener('click', e => { if (e.target === logoLightbox) lbCloseModal(); });

// Zoom buttons
lbZoomIn.addEventListener('click',    () => { lbScale = Math.min(lbMaxScale, lbScale + 0.4); lbApplyTransform(); });
lbZoomOut.addEventListener('click',   () => { lbScale = Math.max(lbMinScale, lbScale - 0.4); lbApplyTransform(); });
lbZoomReset.addEventListener('click', () => { lbScale = 1; lbTransX = 0; lbTransY = 0; lbApplyTransform(); });

// Scroll to zoom
lbImgWrap.addEventListener('wheel', e => {
    e.preventDefault();
    lbScale += e.deltaY < 0 ? 0.15 : -0.15;
    lbScale = Math.min(lbMaxScale, Math.max(lbMinScale, lbScale));
    lbApplyTransform();
}, { passive: false });

// Drag to pan
lbImgWrap.addEventListener('mousedown', e => {
    lbDragging = true;
    lbStartX = e.clientX - lbTransX;
    lbStartY = e.clientY - lbTransY;
    lbImgWrap.style.cursor = 'grabbing';
});
window.addEventListener('mousemove', e => {
    if (!lbDragging) return;
    lbTransX = e.clientX - lbStartX;
    lbTransY = e.clientY - lbStartY;
    lbLogoImg.style.transition = 'none';
    lbApplyTransform();
});
window.addEventListener('mouseup', () => {
    lbDragging = false;
    lbImgWrap.style.cursor = 'grab';
    lbLogoImg.style.transition = 'transform 0.15s ease';
});

// Keyboard shortcuts
document.addEventListener('keydown', e => {
    if (!logoLightbox.classList.contains('active')) return;
    if (e.key === 'Escape') lbCloseModal();
    if (e.key === '+' || e.key === '=') { lbScale = Math.min(lbMaxScale, lbScale + 0.4); lbApplyTransform(); }
    if (e.key === '-') { lbScale = Math.max(lbMinScale, lbScale - 0.4); lbApplyTransform(); }
});
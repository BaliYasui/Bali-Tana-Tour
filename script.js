
// ==========================================
// BALI TANA TOUR - MAIN SCRIPT
// ==========================================


// 1. HEADER & NAVIGATION
// ==========================================

const header = document.querySelector('.site-header');
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
const tripToggle = document.querySelector('.nav-trip-toggle');
const tripOptions = document.querySelector('.nav-trip-options');

if (tripToggle && tripOptions) {
  tripToggle.addEventListener('click', () => {
    const isOpen = tripToggle.getAttribute('aria-expanded') === 'true';

    tripToggle.setAttribute('aria-expanded', String(!isOpen));
    tripOptions.classList.toggle('open', !isOpen);
  });
}

function updateHeader() {
  if (header) {
    header.classList.toggle('scrolled', window.scrollY > 28);
  }
}

updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });


// 2. DRIVER INTRO ANIMATION
// ==========================================

const driverIntro = document.querySelector('.driver-intro');

if (driverIntro) {
  const gallerySection = document.querySelector('.gallery');

  if (gallerySection) {
    driverIntro.after(gallerySection);
  }

  if ('IntersectionObserver' in window) {
    const driverObserver = new IntersectionObserver(
      (entries, observer) => {
        if (entries[0].isIntersecting) {
          driverIntro.classList.add('is-visible');
          observer.disconnect();
        }
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -10% 0px'
      }
    );

    driverObserver.observe(driverIntro);
  } else {
    driverIntro.classList.add('is-visible');
  }
}




// 3. HERO IMAGE SLIDER
// ==========================================

const heroImage = document.querySelector('.hero-image');
const heroSlider = document.querySelector('.hero-slider-controls');

if (heroImage && heroSlider) {
  const heroSlides = [
    { src: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjVcUorMNTK4EzysfnTv44MUqMMMu6uqOqq2bcW3VCYPR2DjjjWiYbAvxiYWiXgIkRJjn5G6g86oQLSNnfBydWwDmxr9RIbuzAKP7y5Sqlw5YfSh95cHFf7AhS0ma8igW_t02teu_FJ4RRO7QERGcaKs0d-zjMh4JpUYR3P12jh4TwbibS1Dbn4PnPb9Oc/w426-h640/13716.png", alt: 'Sunrise over a lush Balinese landscape', position: 'center 55%' },
    { src: "https://images.unsplash.com/photo-1653189381089-c967d5b7c140?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D", alt: 'Bali landscape, featured in the hero slideshow', position: 'center' },
    { src: "https://images.unsplash.com/photo-1583235891598-53ae16fab99d?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D", alt: 'Bali scenery, featured in the hero slideshow', position: 'center' },
    { src: "https://images.unsplash.com/photo-1682406187130-84561b4e0e78?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D", alt: 'Bali destination, featured in the hero slideshow', position: 'center' },
    { src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdq3jGinIUvMvfxaYsCX9md7oKUtCu7F4Kadix3e1dIWmIN2Iyc0A1W6yz&s=10", alt: 'Bali travel scenery, featured in the hero slideshow', position: 'center' }
  ];
  const heroDots = [...heroSlider.querySelectorAll('.hero-slider-dots button')];
  const heroPrevious = heroSlider.querySelector('[data-hero-prev]');
  const heroNext = heroSlider.querySelector('[data-hero-next]');
  let activeHeroSlide = 0;
  let heroTimer = null;
  let heroSwapTimer = null;

  function setHeroSlide(index) {
    activeHeroSlide = (index + heroSlides.length) % heroSlides.length;
    const slide = heroSlides[activeHeroSlide];
    heroImage.classList.add('is-transitioning');
    clearTimeout(heroSwapTimer);
    heroSwapTimer = setTimeout(() => {
      heroImage.style.backgroundImage =
        `linear-gradient(90deg,rgba(12,31,23,.72) 0%,rgba(12,31,23,.48) 43%,rgba(12,31,23,.08) 100%),linear-gradient(0deg,rgba(12,31,23,.2),transparent 30%),url("${slide.src}")`;
      heroImage.style.backgroundPosition = slide.position;
      heroImage.setAttribute('aria-label', slide.alt);
      heroDots.forEach((dot, dotIndex) => {
        const isActive = dotIndex === activeHeroSlide;
        dot.classList.toggle('is-active', isActive);
        dot.setAttribute('aria-pressed', String(isActive));
      });
      requestAnimationFrame(() => heroImage.classList.remove('is-transitioning'));
    }, 180);
  }

  function startHeroTimer() {
    clearInterval(heroTimer);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    heroTimer = setInterval(() => setHeroSlide(activeHeroSlide + 1), 6500);
  }

  heroPrevious.addEventListener('click', () => {
    setHeroSlide(activeHeroSlide - 1);
    startHeroTimer();
  });

  heroNext.addEventListener('click', () => {
    setHeroSlide(activeHeroSlide + 1);
    startHeroTimer();
  });

  heroDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      setHeroSlide(index);
      startHeroTimer();
    });
  });

  heroSlider.addEventListener('mouseenter', () => clearInterval(heroTimer));
  heroSlider.addEventListener('mouseleave', startHeroTimer);
  heroSlider.addEventListener('focusin', () => clearInterval(heroTimer));
  heroSlider.addEventListener('focusout', event => {
    if (!heroSlider.contains(event.relatedTarget)) startHeroTimer();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) clearInterval(heroTimer);
    else startHeroTimer();
  });
  startHeroTimer();
}


// 3. DRIVER SLIDER
// ==========================================

const driverSlides = [
  ...document.querySelectorAll('.driver-slide')
];

const driverSlideButtons = [
  ...document.querySelectorAll('.driver-slider-dots button')
];

let activeDriverSlide = Math.max(
  0,
  driverSlides.findIndex(slide =>
    slide.classList.contains('is-active')
  )
);


// 4. LOAD DRIVER IMAGES FROM SUPABASE
// ==========================================

async function loadDriverImages() {

  if (
    !window.supabase ||
    !window.SUPABASE_URL ||
    !window.SUPABASE_ANON_KEY
  ) {
    console.error('Supabase configuration is not available.');
    return;
  }

  try {

    const client = window.supabase.createClient(
      window.SUPABASE_URL,
      window.SUPABASE_ANON_KEY
    );

    const { data, error } = await client
      .from('site_images')
      .select('id, image_url');

    if (error) {
      console.error('Failed to load driver images:', error.message);
      return;
    }

    if (!data || data.length === 0) {
      console.warn('No driver images found in site_images.');
      return;
    }

    // Match database ID with HTML data-site-image-key
    const imageUrls = new Map(
      data.map(image => [
        image.id,
        image.image_url
      ])
    );

    driverSlides.forEach(slide => {

      const imageKey = slide.dataset.siteImageKey;
      const imageUrl = imageUrls.get(imageKey);

      if (imageUrl) {

        // Load the latest image from Supabase
        slide.src = imageUrl;

        slide.dataset.loadedFromSupabase = 'true';

        console.log(
          `Driver image loaded: ${imageKey}`
        );

      } else {

        console.warn(
          `Driver image not found: ${imageKey}`
        );

      }

    });

    console.log('Driver images successfully loaded from Supabase.');

  } catch (error) {

    console.error(
      'Error loading driver images:',
      error
    );

  }

}

loadDriverImages();


// 5. SHOW DRIVER SLIDE
// ==========================================

function showDriverSlide(index) {

  if (!driverSlides.length) return;

  activeDriverSlide =
    (index + driverSlides.length) % driverSlides.length;

  driverSlides.forEach((slide, slideIndex) => {

    const isActive = slideIndex === activeDriverSlide;

    slide.classList.toggle('is-active', isActive);

    slide.setAttribute(
      'aria-hidden',
      String(!isActive)
    );

  });

  driverSlideButtons.forEach((button, buttonIndex) => {

    const isActive = buttonIndex === activeDriverSlide;

    button.classList.toggle('is-active', isActive);

    button.setAttribute(
      'aria-pressed',
      String(isActive)
    );

  });

}


// 6. DRIVER SLIDER BUTTONS
// ==========================================

driverSlideButtons.forEach((button, index) => {

  button.addEventListener('click', () => {

    showDriverSlide(index);

    startDriverSlideTimer();

  });

});


// 7. AUTOMATIC DRIVER SLIDER
// ==========================================

let driverSlideTimer = null;

function startDriverSlideTimer() {

  clearInterval(driverSlideTimer);

  if (
    driverSlides.length < 2 ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return;
  }

  driverSlideTimer = setInterval(() => {

    showDriverSlide(
      (activeDriverSlide + 1) % driverSlides.length
    );

  }, 4000);

}

startDriverSlideTimer();


// 8. MOBILE NAVIGATION
// ==========================================

if (menuToggle && mainNav && header) {

  menuToggle.addEventListener('click', () => {

    const isOpen =
      menuToggle.getAttribute('aria-expanded') === 'true';

    menuToggle.setAttribute(
      'aria-expanded',
      String(!isOpen)
    );

    menuToggle.setAttribute(
      'aria-label',
      isOpen ? 'Open navigation' : 'Close navigation'
    );

    mainNav.classList.toggle('open', !isOpen);

    header.classList.toggle('menu-open', !isOpen);

  });

}


// 9. CLOSE MOBILE MENU AFTER CLICKING A LINK
// ==========================================

if (mainNav) {

  mainNav.querySelectorAll('a').forEach(link => {

    link.addEventListener('click', () => {

      if (menuToggle) {

        menuToggle.setAttribute('aria-expanded', 'false');

        menuToggle.setAttribute(
          'aria-label',
          'Open navigation'
        );

      }

      mainNav.classList.remove('open');

      if (header) {
        header.classList.remove('menu-open');
      }

      if (tripToggle) {
        tripToggle.setAttribute('aria-expanded', 'false');
      }

      if (tripOptions) {
        tripOptions.classList.remove('open');
      }

    });

  });

}


// 10. AUTOMATIC COPYRIGHT YEAR
// ==========================================

const yearElement = document.getElementById('year');

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


// 11. GALLERY LIGHTBOX
// ==========================================

const galleryDialog = document.getElementById('lightbox');

const galleryImage = galleryDialog
  ? galleryDialog.querySelector('img')
  : null;

const galleryGrid = document.querySelector('.gallery-grid');

if (galleryDialog && galleryImage && galleryGrid) {

  galleryGrid.addEventListener('click', event => {

    const item = event.target.closest('.gallery-item');

    if (!item) return;

    galleryImage.src = item.dataset.full;

    const thumbnail = item.querySelector('img');

    galleryImage.alt = thumbnail
      ? thumbnail.alt
      : 'Bali gallery photograph';

    galleryDialog.showModal();

  });

  const closeButton = galleryDialog.querySelector(
    '.lightbox-close'
  );

  if (closeButton) {
    closeButton.addEventListener('click', () => {
      galleryDialog.close();
    });
  }

  galleryDialog.addEventListener('click', event => {

    if (event.target === galleryDialog) {
      galleryDialog.close();
    }

  });

}


// 12. LOAD GALLERY PHOTOS FROM SUPABASE
// ==========================================

async function loadManagedGallery() {

  if (
    !window.supabase ||
    !window.SUPABASE_URL ||
    !window.SUPABASE_ANON_KEY ||
    !galleryGrid
  ) {
    console.warn('Gallery or Supabase configuration is unavailable.');
    return;
  }

  try {

    const client = window.supabase.createClient(
      window.SUPABASE_URL,
      window.SUPABASE_ANON_KEY
    );

    const { data, error } = await client
      .from('gallery_photos')
      .select('image_url, caption, position')
      .order('position', {
        ascending: true
      });

    if (error) {
      console.error('Failed to load gallery:', error.message);
      return;
    }

    if (!data || data.length === 0) {
      console.warn('No managed gallery photos found.');
      return;
    }

    const featuredPhotos = Array.from(galleryGrid.querySelectorAll('[data-gallery-featured]'));
    galleryGrid.replaceChildren(...featuredPhotos);

    data.slice(0, 20).forEach((photo, index) => {

      const caption =
        photo.caption || `Bali moments ${index + 1}`;

      const item = document.createElement('button');

      item.type = 'button';
      item.className = 'gallery-item';

      if (index === 0) {
        item.classList.add('gallery-tall');
      }

      if (index === 2) {
        item.classList.add('gallery-wide');
      }

      item.dataset.full = photo.image_url;

      item.setAttribute(
        'aria-label',
        `View ${caption}`
      );

      const image = document.createElement('img');

      image.src = photo.image_url;
      image.alt = caption;
      image.loading = 'lazy';

      const label = document.createElement('span');

      label.textContent = caption;

      const arrow = document.createElement('i');

      arrow.setAttribute('aria-hidden', 'true');
      arrow.textContent = '↗';

      label.append(' ', arrow);

      item.append(image, label);

      galleryGrid.append(item);

    });

    console.log('Gallery successfully loaded from Supabase.');

  } catch (error) {

    console.error(
      'Error loading managed gallery:',
      error
    );

  }

}

loadManagedGallery();


// 13. INQUIRY FORM
// ==========================================

const inquiryForm = document.getElementById('inquiry-form');
const formStatus = document.getElementById('form-status');

if (inquiryForm && formStatus) {
  inquiryForm.addEventListener('submit', event => {
    event.preventDefault();

    if (!inquiryForm.reportValidity()) return;

    const formData = new FormData(inquiryForm);
    const name = formData.get('name').trim();
    const email = formData.get('email').trim();
    const tour = formData.get('tour');
    const date = formData.get('date') || 'Flexible';
    const guests = formData.get('guests') || 'Not specified';
    const message = formData.get('message').trim() || 'No additional details.';
    const subject = `Bali Tana Tour inquiry - ${name}`;
    const body = [
      'Hello Bali Tana Tour,',
      '',
      'I would like to ask about a trip with the following details:',
      `Name: ${name}`,
      `Email: ${email}`,
      `Tour or experience: ${tour}`,
      `Preferred date: ${date}`,
      `Number of guests: ${guests}`,
      `Trip details or questions: ${message}`
    ].join('\n');
    const channel = event.submitter?.value || 'email';

    if (channel === 'whatsapp') {
      window.location.href = `https://wa.me/628123688091?text=${encodeURIComponent(body)}`;
      return;
    }

    window.location.href = `mailto:balitanatour@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}


// ==========================================
// END OF BALI TANA TOUR SCRIPT
// ==========================================

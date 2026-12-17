(function () {
  document.documentElement.classList.add('js');

  function updateBrandImages() {
    const root = document.documentElement;
    const useDarkLogo = root.getAttribute('data-theme') === 'dark' || root.getAttribute('data-high-contrast') === 'true';
    document.querySelectorAll('[data-logo-light][data-logo-dark]').forEach(function (image) {
      const source = useDarkLogo ? image.getAttribute('data-logo-dark') : image.getAttribute('data-logo-light');
      if (source && image.getAttribute('src') !== source) image.setAttribute('src', source);
    });
  }

  updateBrandImages();

  function imageFilename(path) {
    const rawFilename = path.split('/').pop().split('?')[0];
    try {
      return decodeURIComponent(rawFilename);
    } catch (error) {
      return rawFilename;
    }
  }

  function validImageFiles(files) {
    if (!Array.isArray(files)) return [];
    return Array.from(new Set(files.filter(function (filename) {
      return typeof filename === 'string' &&
        filename !== '.' &&
        filename !== '..' &&
        !/[\\/]/.test(filename) &&
        /\.(avif|gif|jpe?g|png|webp)$/i.test(filename);
    })));
  }

  function imageLabel(filename) {
    const label = filename
      .replace(/\.[^.]+$/, '')
      .replace(/^comfort-suites-pecos-?/i, '')
      .replace(/[-_]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    return label || 'property photo';
  }

  const gallery = document.querySelector('[data-gallery]');
  let replaceGallerySlides = null;
  if (gallery) {
    let slides = Array.from(gallery.querySelectorAll('[data-gallery-slide]'));
    const caption = gallery.querySelector('[data-gallery-caption]');
    const previousButton = gallery.querySelector('[data-gallery-previous]');
    const nextButton = gallery.querySelector('[data-gallery-next]');
    let activeIndex = 0;

    function showSlide(index) {
      if (slides.length === 0) {
        gallery.hidden = true;
        if (previousButton) previousButton.hidden = true;
        if (nextButton) nextButton.hidden = true;
        return;
      }

      gallery.hidden = false;
      activeIndex = (index + slides.length) % slides.length;
      slides.forEach(function (slide, slideIndex) {
        slide.hidden = slideIndex !== activeIndex;
      });
      if (caption) {
        caption.textContent = slides[activeIndex].getAttribute('data-caption') || 'COMFORT SUITES PECOS · PHOTO';
      }
      if (previousButton) previousButton.hidden = slides.length < 2;
      if (nextButton) nextButton.hidden = slides.length < 2;
    }

    function removeBrokenSlide(slide) {
      const failedIndex = slides.indexOf(slide);
      if (failedIndex < 0) return;
      slides.splice(failedIndex, 1);
      slide.remove();
      if (failedIndex < activeIndex) activeIndex -= 1;
      showSlide(activeIndex);
    }

    function watchSlide(slide) {
      slide.addEventListener('error', function () {
        removeBrokenSlide(slide);
      });
      if (slide.complete && slide.naturalWidth === 0) removeBrokenSlide(slide);
    }

    slides.slice().forEach(watchSlide);
    if (previousButton) {
      previousButton.addEventListener('click', function () {
        showSlide(activeIndex - 1);
      });
    }
    if (nextButton) {
      nextButton.addEventListener('click', function () {
        showSlide(activeIndex + 1);
      });
    }

    replaceGallerySlides = function (filenames) {
      const knownDetails = new Map(slides.map(function (slide) {
        return [imageFilename(slide.getAttribute('src')), {
          alt: slide.alt,
          caption: slide.getAttribute('data-caption'),
        }];
      }));

      slides.forEach(function (slide) {
        slide.remove();
      });
      slides = [];
      activeIndex = 0;

      filenames.forEach(function (filename) {
        const label = imageLabel(filename);
        const details = knownDetails.get(filename) || {};
        const slide = document.createElement('img');
        slide.src = 'assets/images/gallery/' + encodeURIComponent(filename);
        slide.width = 680;
        slide.height = 510;
        slide.alt = details.alt || 'Comfort Suites Pecos property photo: ' + label + '.';
        slide.loading = 'lazy';
        slide.decoding = 'async';
        slide.setAttribute('data-gallery-slide', '');
        slide.setAttribute('data-caption', details.caption || ('COMFORT SUITES PECOS · ' + label).toUpperCase());
        slide.hidden = true;
        gallery.insertBefore(slide, caption || previousButton || nextButton);
        slides.push(slide);
        watchSlide(slide);
      });

      showSlide(0);
    };

    showSlide(0);
  }

  const heroImage = document.querySelector('[data-hero-image]');
  let updateHeroImages = null;
  if (heroImage) {
    const heroFigure = heroImage.closest('figure');
    const heroCaption = heroFigure && heroFigure.querySelector('[data-hero-caption]');
    const preferredHero = imageFilename(heroImage.getAttribute('src'));
    const knownHeroDetails = {
      'comfort-suites-pecos-hero-wide.jpg': {
        alt: 'Comfort Suites Pecos hotel entrance and exterior at dusk.',
      },
      'comfort-suites-pecos-exterior.jpg': {
        alt: 'Exterior of Comfort Suites Pecos.',
      },
      'comfort-suites-pecos-architecture.jpg': {
        alt: 'Comfort Suites Pecos hotel exterior.',
      },
    };
    const triedHeroImages = new Set([preferredHero]);
    let heroCandidates = [
      preferredHero,
      'comfort-suites-pecos-exterior.jpg',
      'comfort-suites-pecos-architecture.jpg',
    ];

    function setHeroImage(filename) {
      triedHeroImages.add(filename);
      const details = knownHeroDetails[filename];
      const label = imageLabel(filename);
      heroImage.alt = details ? details.alt : 'Comfort Suites Pecos property photo: ' + label + '.';
      if (heroCaption) heroCaption.textContent = details ? details.caption : 'Comfort Suites Pecos · ' + label;
      heroImage.src = 'assets/images/hero/' + encodeURIComponent(filename);
      if (heroFigure) heroFigure.hidden = false;
    }

    heroImage.addEventListener('error', function () {
      const nextImage = heroCandidates.find(function (filename) {
        return !triedHeroImages.has(filename);
      });
      if (nextImage) {
        setHeroImage(nextImage);
      } else if (heroFigure) {
        heroFigure.hidden = true;
      }
    });

    updateHeroImages = function (filenames) {
      const availableImages = validImageFiles(filenames);
      if (availableImages.length === 0) {
        if (heroFigure) heroFigure.hidden = true;
        return;
      }

      const currentImage = imageFilename(heroImage.getAttribute('src'));
      const priority = [
        preferredHero,
        'comfort-suites-pecos-exterior.jpg',
        'comfort-suites-pecos-architecture.jpg',
      ];
      heroCandidates = Array.from(new Set(priority.concat(availableImages))).filter(function (filename) {
        return availableImages.includes(filename);
      });

      if (!availableImages.includes(currentImage)) {
        const fallback = heroCandidates.find(function (filename) {
          return !triedHeroImages.has(filename);
        });
        if (fallback) setHeroImage(fallback);
        else if (heroFigure) heroFigure.hidden = true;
      }
    };

    if (heroImage.complete && heroImage.naturalWidth === 0) {
      heroImage.dispatchEvent(new Event('error'));
    }
  }

  if (replaceGallerySlides || updateHeroImages) {
    fetch('assets/images/image-manifest.json', { cache: 'no-store' })
      .then(function (response) {
        if (!response.ok) throw new Error('Image manifest request failed with HTTP ' + response.status);
        return response.json();
      })
      .then(function (manifest) {
        if (replaceGallerySlides && Array.isArray(manifest.gallery)) {
          replaceGallerySlides(validImageFiles(manifest.gallery));
        }
        if (updateHeroImages && Array.isArray(manifest.hero)) {
          updateHeroImages(manifest.hero);
        }
      })
      .catch(function (error) {
        console.warn('Image manifest could not be loaded; using the photos in the page markup.', error);
      });
  }

  const navToggle = document.querySelector('[data-nav-toggle]');
  if (navToggle) {
    const siteNav = navToggle.closest('.site-nav');
    const navMenu = document.getElementById(navToggle.getAttribute('aria-controls'));
    const mobileNav = window.matchMedia('(max-width: 760px)');

    if (siteNav && navMenu) {
      function menuFocusables() {
        return Array.from(navMenu.querySelectorAll('a[href], button:not(:disabled):not([hidden])'));
      }

      function syncMenuVisibility() {
        const isClosedOnMobile = mobileNav.matches && navToggle.getAttribute('aria-expanded') !== 'true';
        navMenu.setAttribute('aria-hidden', String(isClosedOnMobile));
        menuFocusables().forEach(function (item) {
          if (isClosedOnMobile) {
            item.setAttribute('tabindex', '-1');
          } else {
            item.removeAttribute('tabindex');
          }
        });
      }

      function setMenuOpen(isOpen, returnFocus) {
        siteNav.classList.toggle('menu-open', isOpen);
        navToggle.setAttribute('aria-expanded', String(isOpen));
        navToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
        syncMenuVisibility();
        if (returnFocus) navToggle.focus();
        if (isOpen) menuFocusables()[0].focus();
      }

      navToggle.addEventListener('click', function () {
        setMenuOpen(navToggle.getAttribute('aria-expanded') !== 'true', false);
      });

      navMenu.addEventListener('click', function (event) {
        if (event.target.closest('a')) setMenuOpen(false, false);
      });

      document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
          setMenuOpen(false, true);
          return;
        }

        if (event.key !== 'Tab' || !mobileNav.matches || navToggle.getAttribute('aria-expanded') !== 'true') return;

        const focusables = [navToggle].concat(menuFocusables());
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const focusIsInsideMenu = focusables.includes(document.activeElement);

        if (event.shiftKey && (document.activeElement === first || !focusIsInsideMenu)) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && (document.activeElement === last || !focusIsInsideMenu)) {
          event.preventDefault();
          first.focus();
        }
      });

      window.addEventListener('resize', function () {
        if (!mobileNav.matches) {
          siteNav.classList.remove('menu-open');
          navToggle.setAttribute('aria-expanded', 'false');
          navToggle.setAttribute('aria-label', 'Open navigation');
        }
        syncMenuVisibility();
      });

      syncMenuVisibility();
    }
  }

  const themeToggle = document.querySelector('[data-accessibility-theme-toggle]');

  if (themeToggle) {
    const updateThemeButton = function () {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      themeToggle.setAttribute('aria-pressed', String(isDark));
      themeToggle.querySelector('[data-accessibility-state]').textContent = isDark ? 'On' : 'Off';
    };

    updateThemeButton();
    themeToggle.addEventListener('click', function () {
      const nextTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', nextTheme);
      try {
        localStorage.setItem('theme-preference', nextTheme);
      } catch (error) {
        console.warn('Theme preference could not be saved.', error);
      }
      updateThemeButton();
      updateBrandImages();
    });
  }

  const accessibilityDialog = document.querySelector('[data-accessibility-dialog]');
  const accessibilityOpen = document.querySelector('[data-accessibility-open]');

  if (accessibilityDialog && accessibilityOpen && typeof accessibilityDialog.show === 'function') {
    const accessibilityClose = accessibilityDialog.querySelector('[data-accessibility-close]');
    const accessibilitySizeLabel = accessibilityDialog.querySelector('[data-accessibility-size-label]');
    const defaultPreferences = {
      textSize: 2,
      highContrast: false,
      underlineLinks: false,
      reduceMotion: false,
      textSpacing: false,
      lineHeight: false,
      readableFont: false,
      focusOutline: false,
      pauseAnimations: false,
    };
    const preferences = Object.assign({}, defaultPreferences);
    const preferenceKey = 'accessibility-preferences';
    const root = document.documentElement;

    try {
      const savedPreferences = localStorage.getItem(preferenceKey);
      if (savedPreferences) {
        const parsedPreferences = JSON.parse(savedPreferences);
        if (Number.isInteger(parsedPreferences.textSize)) {
          if (parsedPreferences.textSizeVersion === 2 && parsedPreferences.textSize >= 0 && parsedPreferences.textSize <= 6) {
            preferences.textSize = parsedPreferences.textSize;
          } else if (parsedPreferences.textSize >= 0 && parsedPreferences.textSize <= 2) {
            preferences.textSize = [2, 3, 4][parsedPreferences.textSize];
          }
        }
        ['highContrast', 'underlineLinks', 'reduceMotion', 'textSpacing', 'lineHeight', 'readableFont', 'focusOutline', 'pauseAnimations'].forEach(function (key) {
          if (typeof parsedPreferences[key] === 'boolean') preferences[key] = parsedPreferences[key];
        });
      }
    } catch (error) {
      console.warn('Accessibility preferences could not be loaded.', error);
    }

    function saveAccessibilityPreferences() {
      try {
        localStorage.setItem(preferenceKey, JSON.stringify(Object.assign({}, preferences, { textSizeVersion: 2 })));
      } catch (error) {
        console.warn('Accessibility preferences could not be saved.', error);
      }
    }

    function updateAccessibilityControls() {
      const sizeLabels = ['Smallest', 'Smaller', 'Default', 'Larger', 'Large', 'Largest', 'Maximum'];
      root.setAttribute('data-text-size', ['smallest', 'smaller', 'default', 'large', 'larger', 'largest', 'maximum'][preferences.textSize]);
      root.setAttribute('data-high-contrast', String(preferences.highContrast));
      root.setAttribute('data-underline-links', String(preferences.underlineLinks));
      root.setAttribute('data-reduced-motion', String(preferences.reduceMotion));
      root.setAttribute('data-text-spacing', String(preferences.textSpacing));
      root.setAttribute('data-line-height', String(preferences.lineHeight));
      root.setAttribute('data-readable-font', String(preferences.readableFont));
      root.setAttribute('data-focus-outline', String(preferences.focusOutline));
      root.setAttribute('data-pause-animations', String(preferences.pauseAnimations));
      updateBrandImages();
      accessibilitySizeLabel.textContent = sizeLabels[preferences.textSize];
      accessibilityDialog.querySelector('[data-accessibility-size="decrease"]').disabled = preferences.textSize === 0;
      accessibilityDialog.querySelector('[data-accessibility-size="increase"]').disabled = preferences.textSize === 6;

      accessibilityDialog.querySelectorAll('[data-accessibility-setting]').forEach(function (button) {
        const enabled = preferences[button.getAttribute('data-accessibility-setting')];
        button.setAttribute('aria-pressed', String(enabled));
        button.querySelector('[data-accessibility-state]').textContent = enabled ? 'On' : 'Off';
      });
    }

    accessibilityOpen.hidden = false;
    updateAccessibilityControls();

    accessibilityOpen.addEventListener('click', function () {
      accessibilityDialog.show();
      accessibilityDialog.scrollTop = 0;
      accessibilityOpen.setAttribute('aria-expanded', 'true');
      accessibilityClose.focus();
    });

    accessibilityClose.addEventListener('click', function () {
      accessibilityDialog.close();
    });

    accessibilityDialog.addEventListener('close', function () {
      accessibilityOpen.setAttribute('aria-expanded', 'false');
      accessibilityOpen.focus();
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && accessibilityDialog.open) {
        event.preventDefault();
        accessibilityDialog.close();
      }
    });

    accessibilityDialog.addEventListener('click', function (event) {
      if (event.target === accessibilityDialog) accessibilityDialog.close();
    });

    accessibilityDialog.addEventListener('click', function (event) {
      const control = event.target.closest('[data-accessibility-size], [data-accessibility-setting], [data-accessibility-reset-text], [data-accessibility-reset]');
      if (!control) return;

      if (control.hasAttribute('data-accessibility-size')) {
        const increment = control.getAttribute('data-accessibility-size') === 'increase' ? 1 : -1;
        preferences.textSize = Math.max(0, Math.min(6, preferences.textSize + increment));
      } else if (control.hasAttribute('data-accessibility-setting')) {
        const key = control.getAttribute('data-accessibility-setting');
        if (Object.prototype.hasOwnProperty.call(preferences, key)) preferences[key] = !preferences[key];
      } else if (control.hasAttribute('data-accessibility-reset-text')) {
        preferences.textSize = defaultPreferences.textSize;
        preferences.textSpacing = defaultPreferences.textSpacing;
        preferences.lineHeight = defaultPreferences.lineHeight;
        preferences.readableFont = defaultPreferences.readableFont;
      } else {
        Object.assign(preferences, defaultPreferences);
      }

      updateAccessibilityControls();
      saveAccessibilityPreferences();
    });
  }

  const form = document.querySelector('[data-contact-form]');

  if (form) {
    const status = form.querySelector('[data-form-status]');
    const submitButton = form.querySelector('button[type="submit"]');

    form.addEventListener('submit', async function (event) {
      event.preventDefault();
      const fields = Array.from(form.querySelectorAll('input[required], textarea[required]'));
      const invalidFields = fields.filter(function (field) {
        const valid = field.checkValidity();
        field.setAttribute('aria-invalid', String(!valid));
        return !valid;
      });

      if (invalidFields.length > 0) {
        status.textContent = 'Please correct the highlighted fields before sending your message.';
        invalidFields[0].focus();
        return;
      }

      const gmailRecipient = form.getAttribute('data-gmail-recipient');
      if (gmailRecipient) {
        const formData = new FormData(form);
        const gmailUrl = new URL('https://mail.google.com/mail/');
        gmailUrl.searchParams.set('view', 'cm');
        gmailUrl.searchParams.set('fs', '1');
        gmailUrl.searchParams.set('to', gmailRecipient);
        gmailUrl.searchParams.set('su', 'Website inquiry from ' + formData.get('name'));
        gmailUrl.searchParams.set('body', 'Name: ' + formData.get('name') + '\nEmail: ' + formData.get('email') + '\n\n' + formData.get('message'));
        const gmailWindow = window.open(gmailUrl.toString(), '_blank', 'noopener,noreferrer');
        if (!gmailWindow) window.location.href = gmailUrl.toString();
        status.textContent = 'Gmail compose opened with your message details.';
        return;
      }

      const endpoint = form.getAttribute('data-endpoint');
      if (!endpoint) {
        status.textContent = 'The contact form is not configured, so your message was not sent.';
        return;
      }

      form.setAttribute('aria-busy', 'true');
      submitButton.disabled = true;
      submitButton.textContent = 'Sending…';
      status.textContent = 'Sending your message…';

      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(Object.fromEntries(new FormData(form))),
        });

        if (!response.ok) {
          throw new Error('Inquiry service returned HTTP ' + response.status);
        }

        status.textContent = 'Thank you. Your message was sent successfully.';
        form.reset();
        fields.forEach(function (field) {
          field.removeAttribute('aria-invalid');
        });
      } catch (error) {
        console.error('Unable to submit contact message:', error);
        status.textContent = 'We could not send your message. It is still here; please try again later.';
      } finally {
        form.setAttribute('aria-busy', 'false');
        submitButton.disabled = false;
        submitButton.textContent = 'Send message';
      }
    });
  }
})();

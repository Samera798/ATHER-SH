(function () {
  const WHATSAPP_NUMBER = '201106257996';
  const GYM_SAMPLE_URL = 'https://samera798.github.io/grove-street-67/';
  const THEME_STORAGE_KEY = 'atharThemeMode';

  const DEPARTMENTS = {
    design: {
      key: 'design',
      enTitle: 'ATHAR DESIGN',
      arTitle: 'التصميم الجرافيكي والإعلانات',
      screenHeadline: 'Visuals that <span class="text-purple-300">command attention</span>',
      screenCaption: 'ATHAR DESIGN — تصميم جرافيكي وهويات بصرية وإعلانات رقمية',
      desc: 'تصميم هويات بصرية، بوسترات إعلانية، ومحتوى بصري احترافي يبرز شخصية مشروعك في الثيم الفاتح والداكن.',
      keywords: ['design', 'تصميم', 'جرافيك', 'إعلانات', 'هوية', 'brand'],
    },
    play: {
      key: 'play',
      enTitle: 'ATHAR PLAY',
      arTitle: 'تصميم الألعاب والتجارب التفاعلية',
      screenHeadline: 'Playful worlds <span class="text-purple-300">built to engage</span>',
      screenCaption: 'ATHAR PLAY — تصميم الألعاب والتجارب التفاعلية الترفيهية',
      desc: 'ابتكار ألعاب وتجارب تفاعلية ممتعة وسريعة الاستجابة تزيد من ارتباط الجمهور بعلامتك التجارية.',
      keywords: ['play', 'ألعاب', 'تفاعلية', 'games', 'interactive'],
    },
    ai: {
      key: 'ai',
      enTitle: 'ATHAR AI',
      arTitle: 'المساعدون الأذكياء وحلول الذكاء الاصطناعي',
      screenHeadline: 'Intelligence that <span class="text-purple-300">scales with you</span>',
      screenCaption: 'ATHAR AI — مساعدون أذكياء وحلول الذكاء الاصطناعي والأتمتة',
      desc: 'تطوير مساعدين أذكياء وأنظمة أتمتة ذكية لتسهيل التواصل والرد الفوري وتنظيم سير العمل.',
      keywords: ['ai', 'ذكاء اصطناعي', 'مساعدون', 'بوت', 'automation'],
    },
    market: {
      key: 'market',
      enTitle: 'ATHAR MARKET',
      arTitle: 'المتجر والمنتجات الرقمية',
      screenHeadline: 'Digital assets <span class="text-purple-300">ready to launch</span>',
      screenCaption: 'ATHAR MARKET — المتجر والمنتجات والحلول الرقمية الجاهزة',
      desc: 'توفير منتجات وقوالب وحلول رقمية جاهزة تساعدك على إطلاق مشروعك بسرعة وجودة عالية.',
      keywords: ['market', 'متجر', 'منتجات رقمية', 'store', 'digital products'],
    },
    web: {
      key: 'web',
      enTitle: 'ATHAR WEB',
      arTitle: 'تصميم وتطوير المواقع الإلكترونية',
      screenHeadline: 'Digital that <span class="text-purple-300">moves deeper</span>',
      screenCaption: 'ATHAR WEB — تصميم وتطوير المواقع الإلكترونية (عينة الجيم Grove street 69)',
      desc: 'تصميم وتطوير مواقع إلكترونية عصرية متجاوبة مثل عينة موقع الجيم Grove street 69 (https://samera798.github.io/grove-street-67/).',
      keywords: ['web', 'مواقع', 'برمجة', 'جيم', 'gym', 'grove street 69', 'website'],
    },
  };

  const LEGAL_CONTENT = {
    privacy: {
      title: 'سياسة الخصوصية — ATHAR (أثر)',
      paragraphs: [
        'نحترم خصوصية بياناتك في ATHAR (أثر) و ATHER Coding؛ تُستخدم البيانات المدخلة في طلبات الخدمات لتجهيز ملخص الطلب وإرساله عبر واتساب فقط.',
        'قنوات التواصل الرسمية المعتمدة هي واتساب (01106257996)، فيسبوك (ATHER Coding)، وإنستغرام (@ather.coding).',
      ],
    },
    terms: {
      title: 'شروط الخدمة — ATHAR (أثر)',
      paragraphs: [
        'يبدأ تنفيذ أي مشروع بعد الاتفاق الواضح على النطاق والمدة والتسليمات عبر التواصل المباشر.',
        'تُعد عينة موقع الجيم Grove street 69 (https://samera798.github.io/grove-street-67/) نموذجاً توضيحياً لخدمة تطوير الويب.',
      ],
    },
    faq: {
      title: 'الأسئلة الشائعة — FAQ',
      paragraphs: [
        'كيف يتم تأكيد طلب الخدمة؟ عند تعبئة نموذج الطلب والضغط على تأكيد الطلب يتم فتح واتساب مباشرة على 01106257996 برسالة جاهزة.',
        'هل يمكن التبديل بين الوضع الفاتح والداكن؟ نعم، يمكنك التبديل بين الوضع الفاتح والداكن في أي وقت من زر تبديل الثيم في الشريط العلوي.',
      ],
    },
  };

  let activeDeptKey = 'web';
  let currentLang = 'en';

  const toastBanner = document.getElementById('toastBanner');
  const toastMessage = document.getElementById('toastMessage');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastBanner || !toastMessage) return;
    toastMessage.textContent = msg;
    toastBanner.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastBanner.classList.add('hidden');
    }, 3200);
  }

  function applyTheme(mode) {
    const isDark = mode === 'dark';
    const htmlEl = document.documentElement;
    if (isDark) {
      htmlEl.classList.add('dark');
    } else {
      htmlEl.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, mode);
    } catch (err) {
      // Ignore storage restrictions
    }

    const themeIcon = document.getElementById('themeIcon');
    const themeLabel = document.getElementById('themeLabel');
    if (themeIcon) {
      themeIcon.textContent = isDark ? '☀️' : '🌙';
    }
    if (themeLabel) {
      themeLabel.textContent = isDark ? 'فاتح / Light' : 'داكن / Dark';
    }
  }

  function initTheme() {
    let savedTheme = 'dark';
    try {
      const stored = localStorage.getItem(THEME_STORAGE_KEY);
      if (stored === 'light' || stored === 'dark') {
        savedTheme = stored;
      }
    } catch (err) {
      savedTheme = 'dark';
    }
    applyTheme(savedTheme);
  }

  function buildWhatsAppUrl({ service, clientName, notes }) {
    const lines = [
      'مرحباً فريق أثر (ATHAR) — طلب خدمة جديد:',
      `• الخدمة / القسم: ${service || 'ATHAR WEB'}`,
      `• الاسم / البراند: ${clientName || 'عميل'}`,
      `• التفاصيل: ${notes || 'استفسار عن خدمة رقمية'}`,
    ];
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
  }

  function openWhatsAppOrder({ service, clientName, notes }) {
    const url = buildWhatsAppUrl({ service, clientName, notes });
    showToast('جاري تحويلك إلى واتساب (01106257996) لتأكيد الطلب...');
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  function setActiveDepartment(deptKey, shouldScroll = false) {
    const dept = DEPARTMENTS[deptKey] || DEPARTMENTS.web;
    activeDeptKey = dept.key;

    const headlineEl = document.getElementById('screenHeadline');
    const captionEl = document.getElementById('screenDeptCaption');
    if (headlineEl) headlineEl.innerHTML = dept.screenHeadline;
    if (captionEl) captionEl.textContent = dept.screenCaption;

    const spotTitle = document.getElementById('spotlightTitle');
    const spotArTitle = document.getElementById('spotlightArabicTitle');
    const spotDesc = document.getElementById('spotlightDesc');
    if (spotTitle) spotTitle.textContent = dept.enTitle;
    if (spotArTitle) spotArTitle.textContent = `— ${dept.arTitle}`;
    if (spotDesc) spotDesc.textContent = dept.desc;

    const orderSelect = document.getElementById('orderServiceSelect');
    if (orderSelect) {
      const matchingOption = Array.from(orderSelect.options).find((opt) =>
        opt.value.startsWith(dept.enTitle)
      );
      if (matchingOption) {
        orderSelect.value = matchingOption.value;
      }
    }

    document.querySelectorAll('.hero-dept-pill').forEach((pill) => {
      const isMatch = pill.getAttribute('data-dept') === dept.key;
      pill.classList.toggle('screen-pill-active', isMatch);
    });

    document.querySelectorAll('.screen-tab-btn').forEach((btn) => {
      const isMatch = btn.getAttribute('data-screen-tab') === dept.key;
      btn.classList.toggle('screen-pill-active', isMatch);
    });

    if (shouldScroll) {
      document.getElementById('deptSpotlight')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'ar' : 'en';
    const htmlEl = document.documentElement;
    const editorialBlock = document.getElementById('editorialBilingualBlock');

    if (currentLang === 'ar') {
      htmlEl.setAttribute('lang', 'ar');
      htmlEl.setAttribute('dir', 'rtl');
      if (editorialBlock) {
        editorialBlock.setAttribute('dir', 'rtl');
        editorialBlock.classList.remove('border-l-2', 'pl-4');
        editorialBlock.classList.add('border-r-2', 'pr-4');
      }
      showToast('تم التبديل إلى الواجهة العربية (RTL)');
    } else {
      htmlEl.setAttribute('lang', 'en');
      htmlEl.setAttribute('dir', 'ltr');
      if (editorialBlock) {
        editorialBlock.setAttribute('dir', 'rtl');
        editorialBlock.classList.remove('border-r-2', 'pr-4');
        editorialBlock.classList.add('border-l-2', 'pl-4');
      }
      showToast('Switched to English Layout (LTR)');
    }
  }

  function openModal(modalEl) {
    if (!modalEl) return;
    modalEl.classList.remove('hidden');
    modalEl.classList.add('flex');
  }

  function closeModal(modalEl) {
    if (!modalEl) return;
    modalEl.classList.add('hidden');
    modalEl.classList.remove('flex');
  }

  function renderSearchResults(query) {
    const resultsContainer = document.getElementById('searchResults');
    if (!resultsContainer) return;
    const q = (query || '').trim().toLowerCase();

    const items = [
      ...Object.values(DEPARTMENTS).map((d) => ({
        title: `${d.enTitle} — ${d.arTitle}`,
        subtitle: d.desc,
        action: () => {
          setActiveDepartment(d.key, true);
          closeModal(document.getElementById('searchModal'));
        },
      })),
      {
        title: 'Grove street 69 — عينة موقع الجيم (ATHAR WEB)',
        subtitle: GYM_SAMPLE_URL,
        action: () => {
          closeModal(document.getElementById('searchModal'));
          document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
    ];

    const filtered = q
      ? items.filter(
          (item) =>
            item.title.toLowerCase().includes(q) || item.subtitle.toLowerCase().includes(q)
        )
      : items;

    resultsContainer.innerHTML = '';
    if (!filtered.length) {
      resultsContainer.innerHTML =
        '<p class="py-4 text-center font-arabic text-xs opacity-75">لا توجد نتائج مطابقة لبحثك.</p>';
      return;
    }

    filtered.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className =
        'theme-panel-soft block w-full rounded-xl border p-3 text-right transition hover:border-purple-400';
      btn.dir = 'rtl';
      btn.innerHTML = `
        <div class="theme-surface-text font-arabic text-xs font-extrabold">${item.title}</div>
        <div class="theme-sub-text mt-0.5 font-arabic text-[11px] opacity-85">${item.subtitle}</div>
      `;
      btn.addEventListener('click', item.action);
      resultsContainer.appendChild(btn);
    });
  }

  function bindEvents() {
    document.getElementById('themeToggleBtn')?.addEventListener('click', () => {
      const isCurrentlyDark = document.documentElement.classList.contains('dark');
      const nextMode = isCurrentlyDark ? 'light' : 'dark';
      applyTheme(nextMode);
      showToast(nextMode === 'light' ? 'تم تفعيل الوضع الفاتح (Light Mode)' : 'تم تفعيل الوضع الداكن (Dark Mode)');
    });

    document.getElementById('langToggleBtn')?.addEventListener('click', toggleLanguage);

    document.querySelectorAll('[data-dept]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        const deptKey = el.getAttribute('data-dept');
        if (deptKey) {
          setActiveDepartment(deptKey, el.classList.contains('dept-card'));
        }
      });
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const deptKey = el.getAttribute('data-dept');
          if (deptKey) setActiveDepartment(deptKey, true);
        }
      });
    });

    document.querySelectorAll('[data-screen-tab]').forEach((tabBtn) => {
      tabBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const deptKey = tabBtn.getAttribute('data-screen-tab');
        if (deptKey) setActiveDepartment(deptKey, false);
      });
    });

    document.getElementById('screenConnectBtn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      document.getElementById('order-section')?.scrollIntoView({ behavior: 'smooth' });
    });

    document.getElementById('getStartedNavBtn')?.addEventListener('click', () => {
      document.getElementById('order-section')?.scrollIntoView({ behavior: 'smooth' });
    });

    document.getElementById('spotlightInquiryBtn')?.addEventListener('click', () => {
      const dept = DEPARTMENTS[activeDeptKey] || DEPARTMENTS.web;
      openWhatsAppOrder({
        service: `${dept.enTitle} — ${dept.arTitle}`,
        clientName: 'عميل من موقع أثر',
        notes: `أرغب في طلب خدمة ${dept.arTitle}`,
      });
    });

    const directOrderForm = document.getElementById('directOrderForm');
    directOrderForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const service = document.getElementById('orderServiceSelect')?.value || 'ATHAR WEB';
      const clientName = document.getElementById('orderClientName')?.value.trim() || '';
      const notes = document.getElementById('orderNotes')?.value.trim() || '';

      if (!clientName || !notes) {
        showToast('يرجى إدخال الاسم وتفاصيل المشروع أولاً.');
        return;
      }

      openWhatsAppOrder({ service, clientName, notes });
    });

    const fillGymOrderPreset = () => {
      setActiveDepartment('web', false);
      const orderSelect = document.getElementById('orderServiceSelect');
      const notesInput = document.getElementById('orderNotes');
      if (orderSelect) {
        orderSelect.value = 'ATHAR WEB — تصميم وتطوير المواقع الإلكترونية';
      }
      if (notesInput) {
        notesInput.value = `عايز موقع جيم شبيه بعينة Grove street 69 (${GYM_SAMPLE_URL})`;
      }
      document.getElementById('order-section')?.scrollIntoView({ behavior: 'smooth' });
      showToast('تم تعبئة نموذج الطلب بعينة موقع الجيم Grove street 69');
    };

    document.getElementById('orderGymSampleBtn')?.addEventListener('click', fillGymOrderPreset);
    document.getElementById('quickGymOrderBarBtn')?.addEventListener('click', fillGymOrderPreset);

    document.getElementById('toggleGymIframeBtn')?.addEventListener('click', () => {
      const wrapper = document.getElementById('gymIframeWrapper');
      if (!wrapper) return;
      wrapper.classList.toggle('hidden');
    });

    document.querySelectorAll('.quick-order-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const presetService = btn.getAttribute('data-order-preset') || 'ATHAR WEB';
        const presetNotes = btn.getAttribute('data-service-preset') || 'طلب خدمة رقمية';
        const orderSelect = document.getElementById('orderServiceSelect');
        const notesInput = document.getElementById('orderNotes');
        if (orderSelect) orderSelect.value = presetService;
        if (notesInput) notesInput.value = presetNotes;
        document.getElementById('order-section')?.scrollIntoView({ behavior: 'smooth' });
        showToast('تم تحديد الخدمة في نموذج الطلب الفوري');
      });
    });

    const galleryModal = document.getElementById('galleryModal');
    const galleryModalTitle = document.getElementById('galleryModalTitle');
    const galleryModalCaption = document.getElementById('galleryModalCaption');
    const galleryModalExternalLink = document.getElementById('galleryModalExternalLink');

    document.querySelectorAll('.gallery-preview-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const title = btn.getAttribute('data-gallery-title') || 'معاينة أثر';
        const caption = btn.getAttribute('data-gallery-caption') || '';
        const link = btn.getAttribute('data-gallery-link') || GYM_SAMPLE_URL;
        if (galleryModalTitle) galleryModalTitle.textContent = title;
        if (galleryModalCaption) galleryModalCaption.textContent = caption;
        if (galleryModalExternalLink) galleryModalExternalLink.href = link || GYM_SAMPLE_URL;
        openModal(galleryModal);
      });
    });

    document.getElementById('closeGalleryBtn')?.addEventListener('click', () => closeModal(galleryModal));
    galleryModal?.addEventListener('click', (e) => {
      if (e.target === galleryModal) closeModal(galleryModal);
    });

    document.getElementById('galleryModalOrderBtn')?.addEventListener('click', () => {
      const title = galleryModalTitle?.textContent || 'ATHAR WEB';
      closeModal(galleryModal);
      openWhatsAppOrder({
        service: 'ATHAR WEB — تصميم وتطوير المواقع الإلكترونية',
        clientName: 'عميل من معرض الصور',
        notes: `مهتم بخدمة مماثلة لـ: ${title} (${GYM_SAMPLE_URL})`,
      });
    });

    const showreelModal = document.getElementById('showreelModal');
    document.getElementById('openShowreelBtn')?.addEventListener('click', () => openModal(showreelModal));
    document.getElementById('closeShowreelBtn')?.addEventListener('click', () => closeModal(showreelModal));
    document.getElementById('closeShowreelSecondaryBtn')?.addEventListener('click', () => closeModal(showreelModal));
    document.getElementById('showreelStartBtn')?.addEventListener('click', () => closeModal(showreelModal));
    showreelModal?.addEventListener('click', (e) => {
      if (e.target === showreelModal) closeModal(showreelModal);
    });

    const searchModal = document.getElementById('searchModal');
    const searchInput = document.getElementById('searchInput');
    document.getElementById('openSearchBtn')?.addEventListener('click', () => {
      openModal(searchModal);
      renderSearchResults('');
      setTimeout(() => searchInput?.focus(), 40);
    });
    document.getElementById('closeSearchBtn')?.addEventListener('click', () => closeModal(searchModal));
    searchModal?.addEventListener('click', (e) => {
      if (e.target === searchModal) closeModal(searchModal);
    });
    searchInput?.addEventListener('input', (e) => {
      renderSearchResults(e.target.value);
    });

    const legalModal = document.getElementById('legalModal');
    const legalTitle = document.getElementById('legalTitle');
    const legalBody = document.getElementById('legalBody');
    document.querySelectorAll('.legal-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-legal');
        const info = LEGAL_CONTENT[key];
        if (!info || !legalTitle || !legalBody) return;
        legalTitle.textContent = info.title;
        legalBody.innerHTML = info.paragraphs.map((p) => `<p>${p}</p>`).join('');
        openModal(legalModal);
      });
    });
    document.getElementById('closeLegalBtn')?.addEventListener('click', () => closeModal(legalModal));
    legalModal?.addEventListener('click', (e) => {
      if (e.target === legalModal) closeModal(legalModal);
    });

    const addReviewForm = document.getElementById('addReviewForm');
    const reviewsList = document.getElementById('reviewsList');
    addReviewForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('reviewerName')?.value.trim() || '';
      const service = document.getElementById('reviewerService')?.value || 'ATHAR WEB';
      const rating = document.getElementById('reviewerRating')?.value || '5.0';
      const comment = document.getElementById('reviewerComment')?.value.trim() || '';

      if (!name || !comment || !reviewsList) return;

      const card = document.createElement('article');
      card.className = 'dept-card rounded-2xl p-5';
      card.innerHTML = `
        <div class="flex items-center justify-between gap-2">
          <div class="theme-surface-text font-arabic text-sm font-extrabold text-white">${name.replace(/</g, '&lt;')}</div>
          <span class="text-xs font-bold text-amber-400">★★★★★ ${rating}</span>
        </div>
        <div class="theme-muted-text mt-0.5 text-[11px] font-semibold text-purple-300">${service} • تقييم جديد</div>
        <p class="theme-sub-text mt-2.5 font-arabic text-xs leading-relaxed text-purple-100/85">${comment.replace(/</g, '&lt;')}</p>
      `;
      reviewsList.prepend(card);
      addReviewForm.reset();
      showToast('تم نشر تقييمك بنجاح في قسم آراء العملاء!');
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal(showreelModal);
        closeModal(searchModal);
        closeModal(galleryModal);
        closeModal(legalModal);
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    bindEvents();
    setActiveDepartment('web', false);
  });
})();
document.addEventListener('DOMContentLoaded', () => {
  const pages = document.querySelectorAll('.page-view');
  const navLinks = document.querySelectorAll('[data-nav]');
  const header = document.getElementById('siteHeader');
  const mainNav = document.getElementById('mainNav');
  const menuToggle = document.getElementById('menuToggle');
  const yearNow = document.getElementById('yearNow');

  if (yearNow) {
    yearNow.textContent = new Date().getFullYear();
  }

  // Sticky header elevation on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 12) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Mobile menu toggle
  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // Navigate to a page view
  function navigateTo(target, productName = '') {
    const pageKey = target === 'enquire' ? 'contact' : target;
    let found = false;

    pages.forEach((section) => {
      if (section.dataset.page === pageKey) {
        section.classList.add('active');
        found = true;
      } else {
        section.classList.remove('active');
      }
    });

    if (!found) {
      document.getElementById('view-home').classList.add('active');
    }

    // Update active state on header links
    document.querySelectorAll('.cs_nav_list a').forEach((link) => {
      link.classList.toggle('active', link.dataset.nav === pageKey);
    });

    // Close mobile menu if open
    if (mainNav && mainNav.classList.contains('open')) {
      mainNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    }

    // Pre-fill product dropdown if coming from an Enquire button
    const productSelect = document.getElementById('enqProduct');
    if (productSelect && productName) {
      productSelect.value = productName;
    }

    // Scroll to enquiry form if target is enquire, otherwise top of page
    if (target === 'enquire') {
      const formEl = document.getElementById('enquiryForm');
      if (formEl) {
        setTimeout(() => {
          formEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
          document.getElementById('enqName')?.focus();
        }, 80);
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  // Handle all [data-nav] clicks
  navLinks.forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const target = el.dataset.nav;
      const product = el.dataset.product || '';
      window.location.hash = target;
      navigateTo(target, product);
    });
  });

  // Handle Product "Enquire" buttons
  document.querySelectorAll('.cs_enquire_btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const product = btn.dataset.enquireProduct || '';
      window.location.hash = 'enquire';
      navigateTo('enquire', product);
    });
  });

  // Handle initial hash or browser back/forward
  function syncFromHash() {
    const hash = window.location.hash.replace('#', '') || 'home';
    navigateTo(hash);
  }

  window.addEventListener('hashchange', syncFromHash);
  if (window.location.hash) {
    syncFromHash();
  }

  // Certificate Modal
  const certModal = document.getElementById('certModal');
  const certModalTitle = document.getElementById('certModalTitle');
  const certModalBody = document.getElementById('certModalBody');
  const certModalClose = document.getElementById('certModalClose');

  const certDetails = {
    gst: {
      title: 'GST Registration Certificate',
      subtitle: 'Goods and Services Tax Registration',
      body: 'DSC Drugs is a registered entity under Goods and Services Tax (GST), India. For official verification copies or vendor onboarding documentation, please contact marketing@dscdrugs.com or +91 93969 25153.'
    },
    iec: {
      title: 'IEC Certificate',
      subtitle: 'Import Export Code – DGFT',
      body: 'DSC Drugs holds a valid Import Export Code (IEC) issued by the Directorate General of Foreign Trade (DGFT), Government of India, authorizing international pharmaceutical sourcing and global exports.'
    }
  };

  document.querySelectorAll('[data-cert]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const info = certDetails[btn.dataset.cert];
      if (!info || !certModal) return;
      certModalTitle.textContent = info.title;
      certModalBody.innerHTML = `
        <p style="font-weight:600;color:#307bc4;margin-bottom:10px;">${info.subtitle}</p>
        <p style="line-height:1.7;color:rgba(39,71,96,0.78);margin-bottom:20px;">${info.body}</p>
        <a href="mailto:marketing@dscdrugs.com?subject=${encodeURIComponent('Request Copy: ' + info.title)}" class="cs_btn cs_style_1">Request Official Copy via Email</a>
      `;
      certModal.hidden = false;
    });
  });

  certModalClose?.addEventListener('click', () => {
    certModal.hidden = true;
  });

  certModal?.addEventListener('click', (e) => {
    if (e.target === certModal) {
      certModal.hidden = true;
    }
  });

  // Enquiry Form Submission
  const enquiryForm = document.getElementById('enquiryForm');
  const formFeedback = document.getElementById('formFeedback');

  enquiryForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('enqName').value.trim();
    const company = document.getElementById('enqCompany').value.trim();
    const email = document.getElementById('enqEmail').value.trim();
    const phone = document.getElementById('enqPhone').value.trim();
    const product = document.getElementById('enqProduct').value;
    const message = document.getElementById('enqMessage').value.trim();

    const subject = encodeURIComponent(`DSC Drugs Enquiry: ${product || 'General'} - ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nCompany: ${company || 'N/A'}\nEmail: ${email}\nPhone: ${phone || 'N/A'}\nCategory: ${product}\n\nRequirement:\n${message}`
    );

    if (formFeedback) {
      formFeedback.textContent = `Thank you, ${name}! Opening your email client to send this enquiry to marketing@dscdrugs.com...`;
    }

    window.location.href = `mailto:marketing@dscdrugs.com?subject=${subject}&body=${body}`;
  });
});

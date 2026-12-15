(function () {
  const toggle = document.querySelector('[data-nav-toggle]');
  const links = document.querySelector('[data-nav-links]');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  const obs = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            obs.unobserve(e.target);
          }
        }
      }, { threshold: 0.12 })
    : null;
  document.querySelectorAll('.reveal').forEach((el) => {
    if (obs) obs.observe(el);
    else el.classList.add('in');
  });

  const serviceLabels = {
    'ai-systems': 'أنظمة ووكلاء ذكاء اصطناعي',
    'ai-chatbots': 'بوت محادثة للمنشأة',
    automation: 'أتمتة أعمال ومتابعات',
    websites: 'تصميم وتطوير موقع',
    crm: 'نظام CRM / إدارة',
    excel: 'ملف Excel / Sheets جاهز',
    other: 'أخرى'
  };

  const form = document.getElementById('requestForm');
  if (form) {
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const fd = new FormData(form);
      if (String(fd.get('website') || '').trim()) return;
      if (!fd.get('consent')) return;
      const name = String(fd.get('name') || '').trim();
      const business = String(fd.get('business') || '').trim();
      const phone = String(fd.get('phone') || '').trim();
      const serviceRaw = String(fd.get('service') || '').trim();
      const service = serviceLabels[serviceRaw] || serviceRaw;
      const need = String(fd.get('need') || '').trim();
      const budget = String(fd.get('budget') || '').trim();
      const msg = [
        'طلب عرض من موقع AVC — حلول الذكاء والأنظمة الرقمية (منشأة عمل حر)',
        `الاسم: ${name}`,
        `المنشأة/النشاط: ${business}`,
        phone ? `الجوال: ${phone}` : '',
        service ? `نوع الخدمة: ${service}` : '',
        `التفاصيل: ${need}`,
        budget ? `الميزانية التقريبية: ${budget}` : '',
        'موافقة التواصل: نعم (لهذا الطلب فقط)'
      ].filter(Boolean).join('\n');
      const wa = 'https://wa.me/966533667844?text=' + encodeURIComponent(msg);
      const mail = 'mailto:waleedalhabib11@gmail.com?subject=' +
        encodeURIComponent('طلب عرض — ' + (business || name)) +
        '&body=' + encodeURIComponent(msg);
      const via = fd.get('channel') === 'email' ? mail : wa;
      window.location.href = via;
    });
  }
})();

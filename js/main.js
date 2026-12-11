/* Nafeesah Tijani portfolio: interactions */
(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.remove('no-js');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------
     Document library data: playbooks written by Nafeesah
     ------------------------------------------------------------ */
  var LIBRARY = [
    {
      id: 'inbound-call-handling-guide', code: 'CS-OPS-CALL-001', channel: 'Voice', pages: 12, shots: [1, 4, 8],
      title: 'Inbound Call Handling Guide',
      teaser: 'How to run a support call from greeting to wrap-up, so every caller gets the same standard.',
      summary: 'A procedure guide for frontline agents covering the standard call flow, verification and data-handling rules, and call guides for the five most common enquiry types.',
      inside: [
        'A six-stage call flow: welcome, understand, verify, investigate, resolve or route, confirm and close',
        'Mandatory verification and sensitive-data rules that protect customers from account takeover',
        'Call guides for product help, sign-in, billing queries, technical issues and cancellations',
        'A post-call checklist that QA uses to review sampled calls'
      ]
    },
    {
      id: 'live-chat-support-playbook', code: 'CS-OPS-CHAT-002', channel: 'Live chat', pages: 13, shots: [1, 3, 7],
      title: 'Live Chat Support Playbook',
      teaser: 'Fast, accurate chat replies across several conversations at once, with clean handoffs.',
      summary: 'Standards, saved replies and handling procedures for live chat: how to write replies, prioritise concurrent chats, troubleshoot safely and hand off cleanly.',
      inside: [
        'Six chat standards and a reply structure: acknowledge, then ask or act, then give the next step',
        'Prioritising concurrent chats by impact and urgency, not by arrival time',
        'Handling procedures for sign-in failures, unexpected renewal charges, permissions, upload failures and cancellations',
        'Internal-note standards and a transcript QA checklist'
      ]
    },
    {
      id: 'complaint-resolution-escalation-playbook', code: 'CS-OPS-CMP-003', channel: 'Complaints', pages: 11, shots: [1, 3, 4],
      title: 'Complaint Resolution & Escalation Playbook',
      teaser: 'One consistent method for complaints, from first contact to a closed, fully documented case.',
      summary: 'A consistent method for handling customer complaints: assessing impact, deciding when to escalate, communicating while a case is open, and closing it with a complete record.',
      inside: [
        'A six-stage resolution method, from listening and acknowledging through to documenting and closing',
        'Impact assessment and clear rules for when and how to escalate',
        'Complaint procedures for billing discrepancies, delayed deliveries and feature failures',
        'A case record standard and a closure quality check for QA'
      ]
    },
    {
      id: 'email-written-support-guide', code: 'CS-OPS-EML-004', channel: 'Email', pages: 5, shots: [1, 2, 4],
      title: 'Email & Written Support Guide',
      teaser: 'Replies that answer the question the first time and protect customer data.',
      summary: 'How to structure, write and send support replies that answer the question the first time, protect customer data and keep threads easy to follow.',
      inside: [
        'The six parts of a support email, so every reply stands on its own',
        'Writing rules: lead with the answer, format for scanning, write clear subject lines',
        'Templates for the five most common reply types',
        'Managing threads, CCs, attachments and internal notes, plus a 60-second pre-send check'
      ]
    },
    {
      id: 'tone-style-guide', code: 'CS-OPS-TON-005', channel: 'All channels', pages: 5, shots: [1, 2, 3],
      title: 'Support Tone & Style Guide',
      teaser: 'Our voice stays the same. Our tone changes with what the customer is going through.',
      summary: 'How support sounds in every channel: voice principles, how tone shifts with the situation, how to apologise, how to address customers, and shared writing conventions.',
      inside: [
        'Four voice principles: clear, human, honest and calm',
        'Words to use and avoid, for example replacing "as per our policy" with what we can do',
        'Standards for apologising and addressing customers by name',
        'House writing conventions for spelling, dates and formatting'
      ]
    },
    {
      id: 'saved-replies-management-guide', code: 'CS-OPS-MAC-006', channel: 'Knowledge ops', pages: 5, shots: [1, 2, 3],
      title: 'Saved Replies Management Guide',
      teaser: 'Governance for the macros agents use every day, so they stay accurate, consistent and safe.',
      summary: 'Who writes, approves, reviews and retires the saved replies agents use every day, and the standards that keep the library accurate, consistent and safe.',
      inside: [
        'Why saved replies need governance: they repeat whatever is in them, good or bad, across every contact',
        'Clear ownership for writing, approving, reviewing and retiring replies',
        'A status lifecycle (active, under review, retired) with ID conventions by channel',
        'Standards that keep the library accurate and safe to send'
      ]
    },
    {
      id: 'social-media-review-response-guide', code: 'CS-OPS-SOC-007', channel: 'Public channels', pages: 5, shots: [1, 3, 4],
      title: 'Social Media & Public Review Response Guide',
      teaser: 'Acknowledge in public, resolve in private, and know what should never be posted.',
      summary: 'When to respond in public, how to move a conversation to a private channel, and what may never be posted where everyone can see it.',
      inside: [
        'The core pattern: acknowledge in public, resolve in private',
        'A triage table covering what to respond to, what action to take and who to involve',
        'Short, plain response templates for common post types',
        "Do's and don'ts for responding to public reviews"
      ]
    },
    {
      id: 'abusive-customer-policy', code: 'CS-OPS-ABU-008', channel: 'Policy', pages: 5, shots: [1, 3, 4],
      title: 'Abusive or Threatening Customer Contact Policy',
      teaser: 'We support frustrated customers. We do not ask our people to accept abuse.',
      summary: 'A fair, consistent policy that protects support staff: how to set boundaries, when an agent may end a contact, and how threats are handled and recorded.',
      inside: [
        'Purpose and principles that separate frustration from abuse',
        'Response steps for abusive behaviour: de-escalate, warn, then end the contact',
        'An immediate procedure for threats, which are treated as genuine until a lead decides otherwise',
        'A same-day incident record, review process and staff support'
      ]
    }
  ];

  var RESUME = {
    id: 'nafeesah-tijani-resume', code: 'Résumé · One page', pages: 1, shots: [1],
    title: 'Nafeesah Tijani: Customer Support Specialist',
    summary: 'My one-page résumé: remote US insurance support roles, measurable results, support platforms, skills, education and certifications.',
    inside: [
      'Insurance Supermarket: 100+ customers a day, 20–25 warm handoffs a week against a target of 15',
      'Pacific Life: 100+ accounts managed, 70%+ retained at renewal',
      'HubSpot, Intercom, Slack and Google Workspace',
      'Zendesk Customer Support Professional (Coursera), AQskill and ALX certifications'
    ]
  };

  function docSrc(id) { return 'assets/docs/' + id + '.pdf'; }
  function pageSrc(id, p) { return 'assets/pages/' + id + '-p' + p + '.webp'; }

  /* ------------------------------------------------------------
     Header: scroll state, hide on scroll down, active links
     ------------------------------------------------------------ */
  var header = document.getElementById('siteHeader');
  var lastY = window.scrollY;
  var darkSections = Array.prototype.slice.call(document.querySelectorAll('.proof, .library, .contact'));
  function onScroll() {
    var y = window.scrollY;
    header.classList.toggle('scrolled', y > 40);
    var navOpen = document.body.classList.contains('nav-open');
    header.classList.toggle('hidden', !navOpen && y > lastY && y > 500);
    lastY = y;
    // Is the bar currently sitting over a dark section?
    var probeY = header.offsetHeight + 1;
    var onDark = darkSections.some(function (s) {
      var r = s.getBoundingClientRect();
      return r.top <= probeY && r.bottom > 1;
    });
    header.classList.toggle('on-dark', onDark && !navOpen);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu
  var toggle = document.getElementById('navToggle');
  var menu = document.getElementById('navMenu');
  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.querySelector('.sr-only').textContent = open ? 'Close menu' : 'Open menu';
    menu.classList.toggle('open', open);
    document.body.classList.toggle('nav-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }
  toggle.addEventListener('click', function () { setMenu(toggle.getAttribute('aria-expanded') !== 'true'); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });

  // Active nav link
  var navLinks = Array.prototype.slice.call(menu.querySelectorAll('a[href^="#"]:not(.btn)'));
  if ('IntersectionObserver' in window) {
    var sectionObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    navLinks.forEach(function (a) {
      var s = document.querySelector(a.getAttribute('href'));
      if (s) sectionObs.observe(s);
    });
  }

  /* ------------------------------------------------------------
     Reveal on scroll + counters
     ------------------------------------------------------------ */
  window.addEventListener('load', function () { document.body.classList.add('is-loaded'); });
  setTimeout(function () { document.body.classList.add('is-loaded'); }, 600);

  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var revObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        // stagger siblings slightly
        var sibs = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
        el.style.transitionDelay = Math.min(sibs, 6) * 70 + 'ms';
        el.classList.add('in');
        revObs.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { revObs.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  var counters = document.querySelectorAll('[data-count]');
  function runCounter(el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    if (reduceMotion) { el.textContent = target; return; }
    var start = null, dur = 1600;
    function tick(t) {
      if (!start) start = t;
      var p = Math.min((t - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased);
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  if ('IntersectionObserver' in window) {
    var cObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { runCounter(e.target); cObs.unobserve(e.target); }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (c) { c.textContent = '0'; cObs.observe(c); });
  }

  /* ------------------------------------------------------------
     Library carousel
     ------------------------------------------------------------ */
  var track = document.getElementById('libraryTrack');
  var prevBtn = document.getElementById('libPrev');
  var nextBtn = document.getElementById('libNext');
  var progress = document.getElementById('libraryProgress');

  track.innerHTML = LIBRARY.map(function (d, i) {
    var n = (i + 1 < 10 ? '0' : '') + (i + 1);
    return '<button class="doc-card" data-doc="' + d.id + '" aria-label="Open ' + d.title + '">' +
      '<div class="doc-cover"><img src="' + pageSrc(d.id, 1) + '" alt="Cover of ' + d.title + '" loading="lazy" width="1100" height="1557"></div>' +
      '<div class="doc-meta"><p class="doc-num"><span>' + n + ' · ' + d.channel + '</span><span>' + d.pages + ' pp</span></p>' +
      '<h3>' + d.title + '</h3><p>' + d.teaser + '</p></div></button>';
  }).join('');

  function cardStep() {
    var card = track.querySelector('.doc-card');
    if (!card) return 300;
    var gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 24;
    return card.getBoundingClientRect().width + gap;
  }
  function updateCarousel() {
    var max = track.scrollWidth - track.clientWidth;
    var ratio = max > 0 ? track.scrollLeft / max : 0;
    var visible = max > 0 ? track.clientWidth / track.scrollWidth : 1;
    progress.style.width = (visible * 100) + '%';
    progress.style.left = (ratio * (1 - visible) * 100) + '%';
    prevBtn.disabled = track.scrollLeft <= 4;
    nextBtn.disabled = track.scrollLeft >= max - 4;
  }
  prevBtn.addEventListener('click', function () { track.scrollBy({ left: -cardStep(), behavior: reduceMotion ? 'auto' : 'smooth' }); });
  nextBtn.addEventListener('click', function () { track.scrollBy({ left: cardStep(), behavior: reduceMotion ? 'auto' : 'smooth' }); });
  track.addEventListener('scroll', updateCarousel, { passive: true });
  window.addEventListener('resize', updateCarousel);
  updateCarousel();

  track.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); nextBtn.click(); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); prevBtn.click(); }
  });

  // Mouse drag (touch uses native scrolling)
  var drag = { active: false, moved: false, x: 0, left: 0 };
  track.addEventListener('pointerdown', function (e) {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    drag.active = true; drag.moved = false; drag.x = e.clientX; drag.left = track.scrollLeft;
  });
  window.addEventListener('pointermove', function (e) {
    if (!drag.active) return;
    var dx = e.clientX - drag.x;
    if (!drag.moved && Math.abs(dx) > 6) { drag.moved = true; track.classList.add('dragging'); }
    if (drag.moved) track.scrollLeft = drag.left - dx;
  });
  window.addEventListener('pointerup', function () {
    if (!drag.active) return;
    drag.active = false;
    if (drag.moved) {
      track.classList.remove('dragging');
      // snap to nearest card
      var step = cardStep();
      track.scrollTo({ left: Math.round(track.scrollLeft / step) * step, behavior: 'smooth' });
      setTimeout(function () { drag.moved = false; }, 50);
    }
  });

  /* ------------------------------------------------------------
     Modal helpers
     ------------------------------------------------------------ */
  var lastFocus = null;
  function openModal(m) {
    lastFocus = document.activeElement;
    m.hidden = false;
    document.body.classList.add('modal-open');
    var c = m.querySelector('.modal-close');
    if (c) c.focus();
  }
  function closeModal(m) {
    m.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function trapFocus(m, e) {
    if (e.key !== 'Tab') return;
    var f = Array.prototype.filter.call(
      m.querySelectorAll('button, a[href], iframe, [tabindex]:not([tabindex="-1"])'),
      function (el) { return !el.hidden && el.offsetParent !== null; }
    );
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* ------------------------------------------------------------
     Document viewer
     ------------------------------------------------------------ */
  var docModal = document.getElementById('docModal');
  var docPanel = docModal.querySelector('.doc-panel');
  var docMain = document.getElementById('docMainImg');
  var docThumbs = document.getElementById('docThumbs');
  var docFrame = document.getElementById('docFrame');
  var docToggle = document.getElementById('docToggleFull');
  var current = null;

  function showPage(doc, p) {
    docMain.src = pageSrc(doc.id, p);
    docMain.alt = doc.title + ', page ' + p;
    Array.prototype.forEach.call(docThumbs.children, function (b) {
      b.setAttribute('aria-selected', String(b.getAttribute('data-p') === String(p)));
    });
    docMain.parentElement.scrollTop = 0;
  }
  function setFull(on) {
    docPanel.classList.toggle('full', on);
    docFrame.hidden = !on;
    if (on && !docFrame.getAttribute('src')) docFrame.setAttribute('src', docSrc(current.id) + '#view=FitH');
    docToggle.textContent = on ? 'Back to key pages' : 'Read full document';
  }
  function openDoc(id) {
    var doc = id === RESUME.id ? RESUME : LIBRARY.filter(function (d) { return d.id === id; })[0];
    if (!doc) return;
    current = doc;
    document.getElementById('docCode').textContent = doc.code + (doc.channel ? ' · ' + doc.channel : '');
    document.getElementById('docTitle').textContent = doc.title;
    document.getElementById('docSummary').textContent = doc.summary;
    document.getElementById('docInside').innerHTML = doc.inside.map(function (t) { return '<li>' + t + '</li>'; }).join('');
    document.getElementById('docPages').textContent = doc.shots.length > 1
      ? 'Previewing ' + doc.shots.length + ' key pages of ' + doc.pages + '. Read the full document for everything.'
      : doc.pages + ' page · PDF';
    document.getElementById('docOpen').href = docSrc(doc.id);
    document.getElementById('docDownload').href = docSrc(doc.id);
    docThumbs.innerHTML = doc.shots.length > 1 ? doc.shots.map(function (p) {
      return '<button role="tab" data-p="' + p + '" aria-label="Page ' + p + '"><img src="' + pageSrc(doc.id, p) + '" alt="" loading="lazy"><span class="thumb-label">p. ' + p + '</span></button>';
    }).join('') : '';
    docThumbs.hidden = doc.shots.length < 2;
    docFrame.removeAttribute('src');
    setFull(false);
    showPage(doc, doc.shots[0]);
    openModal(docModal);
  }
  docThumbs.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-p]');
    if (b && current) showPage(current, parseInt(b.getAttribute('data-p'), 10));
  });
  docToggle.addEventListener('click', function () { setFull(!docPanel.classList.contains('full')); });

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-doc]');
    if (!t) return;
    if (drag.moved) { e.preventDefault(); return; }
    e.preventDefault();
    openDoc(t.getAttribute('data-doc'));
  });

  /* ------------------------------------------------------------
     Screenshot lightbox (grouped per case study)
     ------------------------------------------------------------ */
  var lb = document.getElementById('lightbox');
  var lbImg = document.getElementById('lightboxImg');
  var lbCap = document.getElementById('lightboxCaption');
  var lbPrev = document.getElementById('lbPrev');
  var lbNext = document.getElementById('lbNext');
  var group = [], gi = 0;

  function showShot(i) {
    gi = (i + group.length) % group.length;
    var btn = group[gi], img = btn.querySelector('img');
    lbImg.src = img.getAttribute('src');
    lbImg.alt = img.getAttribute('alt');
    lbCap.textContent = btn.getAttribute('data-caption') || '';
    lbPrev.hidden = lbNext.hidden = group.length < 2;
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-lightbox]');
    if (!b) return;
    group = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox="' + b.getAttribute('data-lightbox') + '"]'));
    showShot(group.indexOf(b));
    openModal(lb);
  });
  lbPrev.addEventListener('click', function () { showShot(gi - 1); });
  lbNext.addEventListener('click', function () { showShot(gi + 1); });

  // Close + keyboard
  [docModal, lb].forEach(function (m) {
    m.addEventListener('click', function (e) { if (e.target.closest('[data-close]')) closeModal(m); });
    m.addEventListener('keydown', function (e) { trapFocus(m, e); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (!lb.hidden) closeModal(lb);
      else if (!docModal.hidden) closeModal(docModal);
      else if (menu.classList.contains('open')) setMenu(false);
    }
    if (!lb.hidden && group.length > 1) {
      if (e.key === 'ArrowRight') showShot(gi + 1);
      if (e.key === 'ArrowLeft') showShot(gi - 1);
    }
  });

  // Swipe in lightbox
  var sx = null;
  lb.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (sx === null || group.length < 2) return;
    var dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) showShot(gi + (dx < 0 ? 1 : -1));
    sx = null;
  });

  /* ------------------------------------------------------------
     Subtle parallax on hero portrait
     ------------------------------------------------------------ */
  var portrait = document.querySelector('.portrait img');
  if (portrait && !reduceMotion && window.matchMedia('(min-width: 961px)').matches) {
    window.addEventListener('scroll', function () {
      var y = Math.min(window.scrollY, 800);
      portrait.style.transform = 'translateY(' + (y * 0.06) + 'px)';
    }, { passive: true });
  }

  document.getElementById('year').textContent = new Date().getFullYear();
})();

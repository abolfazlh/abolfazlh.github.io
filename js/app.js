/**
 * js/app.js
 * Renders all modular data/*.js content into index.html, manages tab transitions,
 * news filters, 3D portrait tilt, and clipboard copy.
 */
(function () {
  'use strict';

  var SITE_CONTENT = window.SITE_DATA || {};
  var activeNewsFilter = 'all';
  var isNewsExpanded = false;
  var INITIAL_NEWS_LIMIT = 5;

  var tabConfig = {
    home: { mode: 'nonconvex', opacity: '0.92' },
    news: { mode: 'gmm', opacity: '0.74' },
    minds: { mode: 'minds', opacity: '0.80' },
    teaching: { mode: 'wave', opacity: '0.76' },
    contact: { mode: 'markov', opacity: '0.76' }
  };
  var activeTab = 'home';

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function badgeClasses(accent) {
    if (accent === 'amber') return 'bg-[#F5B971]/15 border-[#F5B971]/35 text-[#F5B971]';
    if (accent === 'cyan') return 'bg-[#7DD3FC]/15 border-[#7DD3FC]/35 text-[#7DD3FC]';
    return 'bg-white/[0.08] border-white/[0.15] text-[#D4D4D8]';
  }

  function pillarIconSvg(icon, accent) {
    var c = accent === 'cyan' ? '#7DD3FC' : '#F5B971';
    if (icon === 'optimization') {
      return '<svg class="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M2 15 C5 5, 8 5, 11 12 C14 19, 17 19, 22 6" stroke="' + c + '" stroke-width="1.65" stroke-linecap="round" /><line x1="11.2" y1="16.7" x2="18.8" y2="16.7" stroke="' + c + '" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="2 2" /><circle cx="15.0" cy="16.7" r="2.1" fill="' + c + '" /></svg>';
    }
    if (icon === 'sampling') {
      return '<svg class="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true"><line x1="2" y1="19" x2="22" y2="19" stroke="' + c + '" stroke-opacity="0.35" stroke-width="1" /><path d="M2 19 C4.5 19, 5.4 8, 8.0 8 C10.4 8, 11.0 15, 12.5 15 C14.0 15, 14.8 4.8, 17.3 4.8 C19.6 4.8, 20.4 19, 22 19" stroke="' + c + '" stroke-width="1.6" stroke-linecap="round" /><circle cx="8.0" cy="13.2" r="1.3" fill="' + c + '" /><circle cx="17.3" cy="10.2" r="1.4" fill="' + c + '" /><circle cx="16.0" cy="14.8" r="1.1" fill="' + c + '" fill-opacity="0.7" /></svg>';
    }
    return '<svg class="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true"><g stroke="' + c + '" stroke-width="1.35" stroke-opacity="0.6" stroke-linecap="round"><line x1="5" y1="6.5" x2="19" y2="5.5" /><line x1="5" y1="6.5" x2="12" y2="12" /><line x1="19" y1="5.5" x2="12" y2="12" /><line x1="5" y1="6.5" x2="5.5" y2="18" /><line x1="19" y1="5.5" x2="18.5" y2="17.5" /><line x1="12" y1="12" x2="5.5" y2="18" /><line x1="12" y1="12" x2="18.5" y2="17.5" /><line x1="5.5" y1="18" x2="18.5" y2="17.5" /></g><g fill="' + c + '"><circle cx="5" cy="6.5" r="2" /><circle cx="19" cy="5.5" r="2" /><circle cx="12" cy="12" r="2.3" /><circle cx="5.5" cy="18" r="1.9" /><circle cx="18.5" cy="17.5" r="1.9" /></g></svg>';
  }

  function renderNewsList() {
    var newsListEl = document.getElementById('news-list');
    var toggleWrap = document.getElementById('news-archive-toggle-wrap');
    var toggleBtn = document.getElementById('news-archive-toggle');
    if (!newsListEl || !SITE_CONTENT.news) return;

    var filtered = SITE_CONTENT.news.filter(function (item) {
      return activeNewsFilter === 'all' || item.category === activeNewsFilter;
    });
    var visibleItems = isNewsExpanded ? filtered : filtered.slice(0, INITIAL_NEWS_LIMIT);

    newsListEl.innerHTML = visibleItems.map(function (item) {
      var venueBadge = item.venueUrl
        ? '<a href="' + escapeHtml(item.venueUrl) + '" target="_blank" rel="noopener noreferrer" class="px-2 py-0.5 rounded font-mono text-[10px] uppercase border hover:brightness-125 transition-all ' + badgeClasses(item.accent) + '">' + escapeHtml(item.venue) + ' ↗</a>'
        : '<span class="px-2 py-0.5 rounded font-mono text-[10px] uppercase border ' + badgeClasses(item.accent) + '">' + escapeHtml(item.venue) + '</span>';

      var papersHtml = '';
      if (item.papers && item.papers.length) {
        papersHtml = '<ul class="mt-1.5 space-y-1 list-disc list-inside text-xs text-[#D4D4D8]/90">' + item.papers.map(function (paper) {
          var pObj = typeof paper === 'string' ? { title: paper } : paper;
          if (pObj.url) {
            return '<li><a href="' + escapeHtml(pObj.url) + '" target="_blank" rel="noopener noreferrer" class="hover:text-[#F5B971] underline decoration-white/20 underline-offset-4 transition-colors">' + escapeHtml(pObj.title) + ' <span class="font-mono text-[10px] text-[#A1A1AA]">↗</span></a></li>';
          }
          return '<li>' + escapeHtml(pObj.title) + '</li>';
        }).join('') + '</ul>';
      }

      return '<article class="news-item px-5 py-4 sm:px-6 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-start hover:bg-white/[0.025] transition-colors" data-category="' + escapeHtml(item.category) + '">' +
        '<div class="md:col-span-3 flex md:flex-col items-center md:items-start justify-between gap-1.5">' +
        '<span class="font-mono text-xs text-[#FAFAFA] font-medium">' + escapeHtml(item.date) + '</span>' + venueBadge + '</div>' +
        '<div class="md:col-span-9 text-[13px] sm:text-sm text-[#FAFAFA] leading-relaxed">' +
        '<p class="font-medium text-[#FAFAFA]">' + escapeHtml(item.summary) + '</p>' + papersHtml + '</div></article>';
    }).join('');

    if (toggleWrap && toggleBtn) {
      if (filtered.length <= INITIAL_NEWS_LIMIT) {
        toggleWrap.classList.add('hidden');
      } else {
        toggleWrap.classList.remove('hidden');
        toggleBtn.textContent = isNewsExpanded
          ? 'Show Fewer ↑'
          : 'Show All (' + filtered.length + ' Entries) ↓';
      }
    }
  }

  function renderSiteContent() {
    /* 1. Home Bio, Pillars & Selected Publications */
    var bioEl = document.getElementById('home-bio-container');
    if (bioEl && SITE_CONTENT.profile) {
      bioEl.innerHTML = SITE_CONTENT.profile.bioParagraphs.map(function (p) {
        return '<p>' + escapeHtml(p) + '</p>';
      }).join('');
    }

    var pillarsEl = document.getElementById('home-pillars');
    if (pillarsEl && SITE_CONTENT.researchPillars) {
      pillarsEl.innerHTML = SITE_CONTENT.researchPillars.map(function (pillar) {
        return '<div class="glass-card rounded-2xl p-5"><div class="flex items-center gap-2.5">' + pillarIconSvg(pillar.icon, pillar.accent) + '<h2 class="text-sm font-semibold text-[#FAFAFA]">' + escapeHtml(pillar.title) + '</h2></div><p class="mt-2 text-xs text-[#A1A1AA] leading-relaxed">' + escapeHtml(pillar.description) + '</p></div>';
      }).join('');
    }

    var pubsEl = document.getElementById('home-selected-pubs');
    if (pubsEl && SITE_CONTENT.selectedPublications) {
      pubsEl.innerHTML = SITE_CONTENT.selectedPublications.map(function (pub) {
        var dirTag = pub.direction ? '<span class="font-mono text-[10px] uppercase tracking-wider text-[#F5B971]">' + escapeHtml(pub.direction) + '</span>' : '';
        return '<a href="' + escapeHtml(pub.url) + '" target="_blank" rel="noopener noreferrer" class="group py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5"><div>' + dirTag + '<h3 class="text-sm font-medium text-[#FAFAFA] group-hover:text-[#F5B971] transition-colors mt-0.5">' + escapeHtml(pub.title) + '</h3><p class="text-xs text-[#A1A1AA] mt-0.5 italic">' + escapeHtml(pub.venue) + '</p></div><span class="font-mono text-xs text-[#D4D4D8] group-hover:text-[#F5B971] shrink-0 transition-colors">' + escapeHtml(pub.year) + ' ↗</span></a>';
      }).join('');
    }

    /* 2. News */
    renderNewsList();

    /* 3. MINDS Group (sorted alphabetically by last name) */
    var currentGrid = document.getElementById('minds-current-grid');
    if (currentGrid && SITE_CONTENT.minds) {
      var members = (SITE_CONTENT.minds.current || []).slice().sort(function (a, b) {
        var lastA = a.name.trim().split(/\s+/).pop().toLowerCase();
        var lastB = b.name.trim().split(/\s+/).pop().toLowerCase();
        return lastA.localeCompare(lastB) || a.name.localeCompare(b.name);
      });
      currentGrid.innerHTML = members.map(function (m) {
        var nameHtml = m.url
          ? '<a href="' + escapeHtml(m.url) + '" target="_blank" rel="noopener noreferrer" class="text-sm font-semibold text-[#FAFAFA] hover:text-[#F5B971] transition-colors inline-flex items-center justify-between w-full gap-2"><span>' + escapeHtml(m.name) + '</span><span class="font-mono text-[11px] text-[#A1A1AA]">↗</span></a>'
          : '<h3 class="text-sm font-semibold text-[#FAFAFA]">' + escapeHtml(m.name) + '</h3>';
        return '<div class="glass-card rounded-xl px-4 py-3.5">' + nameHtml + '<p class="font-mono text-[11px] text-[#A1A1AA] mt-1">' + escapeHtml(m.role) + '</p></div>';
      }).join('');
    }

    var alumniList = document.getElementById('minds-alumni-list');
    if (alumniList && SITE_CONTENT.minds) {
      alumniList.innerHTML = (SITE_CONTENT.minds.alumni || []).map(function (a) {
        var nameHtml = a.url
          ? '<a href="' + escapeHtml(a.url) + '" target="_blank" rel="noopener noreferrer" class="text-sm font-medium text-[#FAFAFA] hover:text-[#F5B971] transition-colors inline-flex items-center gap-1.5">' + escapeHtml(a.name) + ' <span class="font-mono text-[10px] text-[#A1A1AA]">↗</span></a>'
          : '<h3 class="text-sm font-medium text-[#FAFAFA]">' + escapeHtml(a.name) + '</h3>';
        return '<div class="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5"><div>' + nameHtml + '<p class="font-mono text-[11px] text-[#A1A1AA]">' + escapeHtml(a.role) + '</p></div><span class="font-mono text-xs text-[#F5B971] sm:text-right">' + escapeHtml(a.placement) + '</span></div>';
      }).join('');
    }

    /* 4. Teaching */
    var featuredGrid = document.getElementById('teaching-featured-grid');
    if (featuredGrid && SITE_CONTENT.teaching) {
      featuredGrid.innerHTML = (SITE_CONTENT.teaching.featured || []).map(function (c) {
        var accentText = c.accent === 'cyan' ? 'text-[#7DD3FC]' : 'text-[#F5B971]';
        var hoverBorder = c.accent === 'cyan' ? 'hover:border-[#7DD3FC]/60' : 'hover:border-[#F5B971]/60';
        var titleHtml = c.courseUrl ? '<a href="' + escapeHtml(c.courseUrl) + '" target="_blank" rel="noopener noreferrer" class="hover:text-[#F5B971] transition-colors">' + escapeHtml(c.title) + '</a>' : escapeHtml(c.title);
        var linksHtml = (c.links || []).map(function (l) {
          return '<a href="' + escapeHtml(l.url) + '" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1 rounded-md bg-white/[0.06] border border-white/[0.12] font-mono text-[11px] text-[#FAFAFA] ' + hoverBorder + ' transition-colors">' + escapeHtml(l.label) + ' ↗</a>';
        }).join('');
        return '<div class="glass-card rounded-2xl p-6 flex flex-col justify-between"><div><span class="font-mono text-xs ' + accentText + '">' + escapeHtml(c.code) + '</span><h2 class="text-lg font-semibold text-[#FAFAFA] mt-1.5">' + titleHtml + '</h2><p class="mt-2 text-xs sm:text-sm text-[#D4D4D8]/85 leading-relaxed">' + escapeHtml(c.description) + '</p></div><div class="mt-5 pt-4 border-t border-white/[0.08] flex flex-wrap gap-2">' + linksHtml + '</div></div>';
      }).join('');
    }

    var otherList = document.getElementById('teaching-other-list');
    if (otherList && SITE_CONTENT.teaching) {
      otherList.innerHTML = (SITE_CONTENT.teaching.otherPurdue || []).map(function (c) {
        var label = c.url
          ? '<a href="' + escapeHtml(c.url) + '" target="_blank" rel="noopener noreferrer" class="text-[#FAFAFA] hover:text-[#F5B971] transition-colors">' + escapeHtml(c.title) + ' <span class="font-mono text-[10px] text-[#A1A1AA]">↗</span></a>'
          : '<span class="text-[#FAFAFA]">' + escapeHtml(c.title) + '</span>';
        return '<li class="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3"><span class="font-mono text-xs text-[#F5B971] min-w-[84px]">' + escapeHtml(c.code) + '</span>' + label + '</li>';
      }).join('');
    }

    var taGrid = document.getElementById('teaching-ta-grid');
    if (taGrid && SITE_CONTENT.teaching) {
      taGrid.innerHTML = (SITE_CONTENT.teaching.priorTA || []).map(function (group) {
        var items = group.courses.map(function (course) { return '<li>' + escapeHtml(course) + '</li>'; }).join('');
        return '<div><h3 class="font-mono text-[11px] uppercase tracking-widest text-[#A1A1AA] mb-2.5 pt-2">' + escapeHtml(group.institution) + '</h3><ul class="space-y-1 text-xs text-[#D4D4D8] list-disc list-inside">' + items + '</ul></div>';
      }).join('');
    }

    /* 5. Contact */
    var contactGrid = document.getElementById('contact-info-grid');
    if (contactGrid && SITE_CONTENT.contact) {
      var ct = SITE_CONTENT.contact;
      var linksHtml = (ct.links || []).map(function (l) {
        return '<a href="' + escapeHtml(l.url) + '" target="_blank" rel="noopener noreferrer" class="flex items-center justify-between text-[#FAFAFA] hover:text-[#F5B971] transition-colors"><span>' + escapeHtml(l.label) + '</span><span>↗</span></a>';
      }).join('');
      contactGrid.innerHTML =
        '<div class="glass-card rounded-2xl p-6 space-y-4">' +
          '<div class="space-y-1"><p class="font-mono text-[11px] uppercase tracking-widest text-[#A1A1AA]">Office</p><p class="text-base sm:text-lg font-semibold text-[#FAFAFA] leading-snug">' + escapeHtml(ct.office) + '</p><p class="text-sm text-[#A1A1AA]">' + escapeHtml(ct.department) + '</p><p class="font-mono text-xs text-[#D4D4D8] pt-1">Tel: ' + escapeHtml(ct.phone) + '</p></div>' +
          '<div class="pt-3 border-t border-white/[0.08] space-y-1"><p class="font-mono text-[11px] uppercase tracking-widest text-[#A1A1AA]">Office Hours</p><p class="text-base sm:text-lg font-semibold text-[#F5B971]">' + escapeHtml(ct.officeHours) + '</p></div>' +
        '</div>' +
        '<div class="glass-card rounded-2xl p-6"><p class="font-mono text-[11px] uppercase tracking-widest text-[#A1A1AA] mb-3.5">Profiles &amp; Links</p><div class="space-y-3 font-mono text-xs sm:text-[13px]">' + linksHtml + '</div></div>';
    }
  }

  /* Tab Router */
  var bgCanvasLayer = document.getElementById('bg-canvas-layer');
  var mobileMenuBtn = document.getElementById('mobile-menu-btn');
  var mobileMenu = document.getElementById('mobile-menu');

  function switchTab(tabId, updateHash) {
    if (!tabConfig[tabId]) return;
    activeTab = tabId;
    var cfg = tabConfig[tabId];
    document.documentElement.setAttribute('data-theme', tabId);
    document.body.setAttribute('data-theme', tabId);
    if (window.SiteCanvas) window.SiteCanvas.setMode(cfg.mode);
    if (bgCanvasLayer) bgCanvasLayer.style.opacity = cfg.opacity;

    document.querySelectorAll('.tab-panel').forEach(function (panel) {
      if (panel.id === 'tab-' + tabId) {
        panel.classList.add('is-active');
        requestAnimationFrame(function () { panel.classList.add('is-visible'); });
      } else {
        panel.classList.remove('is-visible', 'is-active');
      }
    });

    document.querySelectorAll('.nav-tab').forEach(function (btn) {
      btn.setAttribute('aria-selected', String(btn.getAttribute('data-tab-target') === tabId));
    });

    document.querySelectorAll('.mobile-nav-tab').forEach(function (btn) {
      var isTarget = btn.getAttribute('data-tab-target') === tabId;
      btn.className = isTarget
        ? 'mobile-nav-tab block w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-[#FAFAFA] bg-white/[0.07]'
        : 'mobile-nav-tab block w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-[#A1A1AA] hover:text-[#FAFAFA]';
    });

    if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
      mobileMenu.classList.add('hidden');
      if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'false');
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (updateHash) {
      try { history.replaceState(null, '', '#' + tabId); } catch (e) {}
    }
  }

  function initPortraitTilt() {
    var card = document.getElementById('portrait-card');
    if (!card) return;
    card.addEventListener('mousemove', function (e) {
      var rect = card.getBoundingClientRect();
      var nx = (e.clientX - rect.left) / rect.width - 0.5;
      var ny = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = 'perspective(700px) rotateY(' + (nx * 5).toFixed(2) + 'deg) rotateX(' + (-ny * 5).toFixed(2) + 'deg)';
    });
    card.addEventListener('mouseleave', function () {
      card.style.transform = 'perspective(700px) rotateY(0deg) rotateX(0deg)';
    });
  }

  function initControls() {
    document.querySelectorAll('[data-tab-target]').forEach(function (el) {
      el.addEventListener('click', function () { switchTab(el.getAttribute('data-tab-target'), true); });
    });

    if (mobileMenuBtn && mobileMenu) {
      mobileMenuBtn.addEventListener('click', function () {
        var isHidden = mobileMenu.classList.toggle('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', String(!isHidden));
      });
    }

    window.addEventListener('hashchange', function () {
      var hashTab = (window.location.hash || '').replace('#', '').trim();
      if (hashTab && tabConfig[hashTab] && hashTab !== activeTab) switchTab(hashTab, false);
    });

    var filterBtns = document.querySelectorAll('.news-filter-btn');
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeNewsFilter = btn.getAttribute('data-news-filter') || 'all';
        isNewsExpanded = false;
        filterBtns.forEach(function (b) {
          b.className = 'news-filter-btn theme-surface px-3.5 py-1.5 rounded-lg font-mono text-xs border border-white/[0.12] text-[#A1A1AA] hover:text-[#FAFAFA] transition-all';
        });
        btn.className = 'news-filter-btn px-3.5 py-1.5 rounded-lg font-mono text-xs bg-[#FAFAFA] text-[#09090B] font-medium transition-all';
        renderNewsList();
      });
    });

    var toggleBtn = document.getElementById('news-archive-toggle');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        isNewsExpanded = !isNewsExpanded;
        renderNewsList();
      });
    }

    var copyBtn = document.getElementById('copy-email-btn');
    var toast = document.getElementById('copy-toast');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var email = (SITE_CONTENT.contact && SITE_CONTENT.contact.email) || 'abolfazl@purdue.edu';
        var temp = document.createElement('input');
        temp.value = email;
        document.body.appendChild(temp);
        temp.select();
        try {
          document.execCommand('copy');
          if (toast) {
            toast.textContent = 'Copied ' + email;
            toast.classList.remove('opacity-0', 'translate-y-2');
            setTimeout(function () { toast.classList.add('opacity-0', 'translate-y-2'); }, 2000);
          }
        } catch (e) {}
        document.body.removeChild(temp);
      });
    }
  }

  window.addEventListener('DOMContentLoaded', function () {
    renderSiteContent();
    initPortraitTilt();
    initControls();
    if (window.SiteCanvas) window.SiteCanvas.init();
    var hashTab = (window.location.hash || '').replace('#', '').trim();
    if (hashTab && tabConfig[hashTab]) switchTab(hashTab, false);
  });
})();
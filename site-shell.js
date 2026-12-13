/**
 * Shared site shell renderer for static pages.
 * Injects the navigation, footer, skip link, and back-to-top button.
 */

(function() {
  const NAV_ITEMS = [
    { key: 'home', href: 'index.html', label: '个人主页' },
    { key: 'projects', href: 'projects.html', label: '科研项目' },
    { key: 'publications', href: 'publications.html', label: '成果产出' },
    { key: 'achievements', href: 'achievements.html', label: '誉践躬行' },
    { key: 'news', href: 'news.html', label: '新闻动态' },
    { key: 'team', href: 'team.html', label: '团队信息' }
  ];

  function whenReady(fn) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn);
      return;
    }
    fn();
  }

  function getPathSegments() {
    const { pathname } = window.location;
    return pathname.split('/').filter(Boolean);
  }

  // Known site-internal subdirectories (relative to the project root).
  // Pages that live inside one of these are walked back up to the project
  // root when computing nav links.
  const KNOWN_SUBDIRS = new Set(['papers']);

  function getProjectBase() {
    // Returns the absolute URL path of the project root, with trailing slash.
    const path = window.location.pathname;
    const dir = path.substring(0, path.lastIndexOf('/') + 1) || '/';
    const segments = dir.split('/').filter(Boolean);
    while (segments.length > 0 && KNOWN_SUBDIRS.has(segments[segments.length - 1])) {
      segments.pop();
    }
    return '/' + (segments.length ? segments.join('/') + '/' : '');
  }

  function toRootHref(href) {
    return getProjectBase() + href;
  }

  function getCurrentPage() {
    const segments = getPathSegments();
    if (segments.includes('papers')) {
      return 'publications';
    }

    const fileName = segments.length === 0 || window.location.pathname.endsWith('/')
      ? 'index.html'
      : segments[segments.length - 1].split('?')[0];

    const pageMap = {
      'index.html': 'home',
      'projects.html': 'projects',
      'publications.html': 'publications',
      'achievements.html': 'achievements',
      'news.html': 'news',
      'team.html': 'team'
    };

    return pageMap[fileName] || '';
  }

  function getFooterCopy() {
    const bodyCopy = document.body.dataset.footerCopy;
    if (bodyCopy) {
      return bodyCopy;
    }
    return '© 2026 蔺庆海 · Qinghai Lin';
  }

  function getFooterClassName() {
    const footerSize = document.body.dataset.footerWidth;
    if (footerSize === 'wide') {
      return 'page-shell-footer page-shell-footer-wide';
    }
    return 'page-shell-footer';
  }

  function buildNav() {
    const currentPage = getCurrentPage();
    const hasMainContent = Boolean(document.getElementById('main-content'));
    const navLinks = NAV_ITEMS.map((item) => {
      const ariaCurrent = item.key === currentPage ? ' aria-current="page"' : '';
      return `<a href="${toRootHref(item.href)}" class="nav-button"${ariaCurrent}>${item.label}</a>`;
    }).join('');

    return `${hasMainContent ? '<a href="#main-content" class="skip-link">跳到主要内容</a>' : ''}
  <nav class="nav-buttons" role="navigation" aria-label="主导航">
    ${navLinks}
    <button id="theme-toggle" class="theme-toggle" aria-label="切换深色模式" title="切换深色/浅色模式"></button>
  </nav>`;
  }

  function buildFooter() {
    return `
  <div class="${getFooterClassName()}">
    <footer class="site-footer">
      <p class="footer-copyright">${getFooterCopy()}</p>
    </footer>
  </div>
  <button id="back-to-top" class="back-to-top" aria-label="返回顶部">
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"></polyline></svg>
  </button>`;
  }

  function injectSiteShell() {
    const navMount = document.getElementById('site-nav');
    if (navMount) {
      navMount.innerHTML = buildNav();
    }

    const footerMount = document.getElementById('site-footer');
    if (footerMount) {
      footerMount.innerHTML = buildFooter();
    }
  }

  whenReady(injectSiteShell);
})();

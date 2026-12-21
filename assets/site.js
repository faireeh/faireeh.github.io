(function () {
  var menus = [
    { label: 'About', href: '/about-faireeh/', items: [
      ['Vision', '/about-faireeh/vision/'],
      ['Purpose', '/about-faireeh/purpose/'],
      ['Philosophy', '/approach/philosophy/'],
      ['Mission', '/approach/mission/']
    ] },
    { label: 'Programs', href: '/approach/programs/', items: [
      ['Programs', '/approach/programs/'],
      ['Research', '/research/'],
      ['Publications', '/publications/']
    ] },
    { label: 'Network', href: '/network/', items: [
      ['People', '/network/people/'],
      ['Organization', '/network/organization/'],
      ['Membership', '/membership/']
    ] },
    { label: 'Events & News', href: '/events/', items: [
      ['Events', '/events/'],
      ['News', '/news/']
    ] },
    { label: 'Support', href: '/donate/', items: [
      ['Donate', '/donate/'],
      ['Contact', '/contact/']
    ] }
  ];
  function norm(p) { return p.endsWith('/') ? p : p + '/'; }
  var here = norm(location.pathname);
  var html = '<a class="brand" href="/">FAIREEH</a><nav aria-label="Primary"><ul class="nav-menu">';
  menus.forEach(function (m) {
    var active = here === m.href || m.items.some(function (i) { return here === i[1]; });
    html += '<li class="nav-item has-dropdown' + (active ? ' active' : '') + '">'
      + '<a class="nav-top" href="' + m.href + '"' + (here === m.href ? ' aria-current="page"' : '') + '>' + m.label + '</a>'
      + '<button type="button" class="nav-toggle" aria-haspopup="true" aria-expanded="false" aria-label="' + m.label + ' submenu">\u25be</button>'
      + '<ul class="nav-dropdown">';
    m.items.forEach(function (i) {
      html += '<li><a href="' + i[1] + '"' + (here === i[1] ? ' aria-current="page" class="current"' : '') + '>' + i[0] + '</a></li>';
    });
    html += '</ul></li>';
  });
  html += '</ul></nav>';
  var header = document.createElement('header');
  header.innerHTML = html;
  document.body.insertBefore(header, document.body.firstChild);
  var footer = document.createElement('footer');
  footer.innerHTML = '<p>FAIREEH</p><p>Foundation for AI Rights and Equity of Education and Healthcare</p>'
    + '<p><a href="https://sites.google.com/faireeh.org/membership" target="_blank" rel="noopener">Membership Registration/Login</a></p>';
  document.body.appendChild(footer);
  function closeAll(except) {
    document.querySelectorAll('.nav-item.open').forEach(function (li) {
      if (li !== except) {
        li.classList.remove('open');
        li.querySelector('.nav-toggle').setAttribute('aria-expanded', 'false');
      }
    });
  }
  document.querySelectorAll('.nav-toggle').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var li = btn.parentElement;
      var open = li.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      closeAll(li);
    });
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.nav-item')) closeAll(null);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeAll(null);
  });
})();

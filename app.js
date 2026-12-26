{
  const P = window.SITE.projects;
  const N = P.length;
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pad = n => String(n).padStart(2, '0');
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

  /* ---------- idioma ---------- */
  let lang = 'pt';
  try { lang = localStorage.getItem('lg-lang') || 'pt'; } catch (e) {}
  if(!['pt','en','zh'].includes(lang)) lang='pt';
  const titleOf=p=>lang==='zh'?p.zhTitle:p.title;
  const siteTitle=()=> 'luiza gueiros — '+({pt:'design gráfico',en:'graphic design',zh:'平面设计'})[lang];
  const t = o => (o && typeof o === 'object') ? (o[lang] || o.pt) : (o || '');
  const pick = s => { const [a, b] = String(s).split('|'); return lang === 'en' && b !== undefined ? b : a; };
  const UI = {
    view: { pt: 'ver_', en: 'view_' }, copy: { pt: 'copiar_', en: 'copy_' }, open: { pt: 'abrir_', en: 'open_' },
    copied: { pt: 'copiado_', en: 'copied_' }, projects: { pt: 'projetos', en: 'projects' },
    client: { pt: 'Cliente', en: 'Client' }, sector: { pt: 'Setor', en: 'Sector' }, discipline: { pt: 'Disciplina', en: 'Discipline' },
    date: { pt: 'Data', en: 'Date' }, place: { pt: 'Local', en: 'Place' }, next: { pt: 'Seguinte', en: 'Next' },
    palOfficial: { pt: 'Paleta oficial do projeto. Clique para copiar.', en: 'The project’s official palette. Click to copy.' },
    palSampled: { pt: 'Cores, amostra das imagens do projeto. Clique para copiar.', en: 'Colours sampled from the project images. Click to copy.' },
    hexCopied: { pt: 'copiado', en: 'copied' }
  };

  for(const [key,value] of Object.entries(ZH.ui)) UI[key].zh=value;
  const CV = {
    exp: [
      ['2019 — atual|2019 — now', 'Diretora de Arte Comercial|Commercial Art Director', 'Aventura Entretenimento',
        'Direção criativa das campanhas comerciais e institucionais da maior produtora de teatro musical do Brasil e dos espaços culturais que gere, entre eles o Teatro Riachuelo Rio, o Teatro YouTube e o Nubank Arte Lab, da conceção à entrega, com uma equipa sob a minha coordenação. Interlocução direta com marcas como a Rede Globo, a Bradesco Seguros e a Disney Pixar.|Creative direction of commercial and institutional campaigns for Brazil’s largest musical theatre producer and the cultural venues it runs, including Teatro Riachuelo Rio, Teatro YouTube and Nubank Arte Lab, from concept to delivery, leading a team. Working directly with brands such as Rede Globo, Bradesco Seguros and Disney Pixar.'],
      ['2021 — 2024', 'Designer Gráfica|Graphic Designer', 'Embelleze Europe',
        'Liderei a aplicação do rebranding no reposicionamento da marca em Portugal, em 2023, com a linha Novex como nome principal. Embalagens e rótulos, redes sociais, email marketing e os stands da marca na Cosmoprof (Bolonha) e no Rock in Rio Lisboa 2024.|Led the rollout of the rebrand as the company repositioned in Portugal in 2023, with its Novex line as the main name. Packaging and labels, social media, email marketing and the brand’s stands at Cosmoprof (Bologna) and Rock in Rio Lisboa 2024.'],
      ['2014 — atual|2014 — now', 'Designer Freelancer|Freelance Designer', '',
        'Mais de 12 anos com os mais variados clientes, de pequenos negócios locais a grandes empresas.|More than 12 years with all kinds of clients, from small local businesses to large companies.'],
      ['2010 — 2018', 'Fotógrafa Freelancer|Freelance Photographer', '',
        'A fotografia como base sólida de toda a comunicação visual: um olhar sensível e apurado para a composição de imagens.|Photography as the groundwork of all visual communication: a sensitive, precise eye for composing images.'],
      ['2017 — 2019', 'Estagiária de Design|Design Intern', 'Fundação Cesgranrio',
        'Paginação da Revista Ensaio, publicação académica, e peças gráficas de eventos institucionais: palestras, conversas com autores e lançamentos.|Layout of Revista Ensaio, an academic journal, and graphics for institutional events: talks, author conversations and launches.']
    ],
    edu: [
      ['2014 — 2019', 'Design, Comunicação Visual|Design, Visual Communication', 'PUC-Rio',
        'Um curso de forte enfoque conceitual e projetual, que integra pensamento crítico, pesquisa e prática.|A strongly conceptual, project-led course joining critical thinking, research and practice.'],
      ['2010 — 2011', 'Fundamental de Fotografia|Photography Fundamentals', 'Sociedade Fluminense de Fotografia',
        'Linguagem fotográfica, produção em exteriores e iluminação em estúdio.|Photographic language, location shoots and studio lighting.'],
      ['2010 — 2012', 'Direito, 5 períodos|Law, 5 terms', 'IBMEC (RJ)',
        'Depois de dois anos descobri o Design como profissão, até então um hobby, e fui atrás do meu verdadeiro sonho.|After two years I found Design as a profession, until then a hobby, and went after my real dream.']
    ],
    skills: ['Direção de arte|Art direction', 'Identidade visual e sistemas de marca|Visual identity and brand systems', 'Design editorial e paginação|Editorial design and layout', 'Conteúdo para digital e redes sociais|Digital and social content', 'Produção gráfica e arte final|Print production and artwork', 'Apresentações comerciais e materiais de captação|Sales decks and pitch material', 'Fotografia e direção de imagem|Photography and image direction', 'Packaging e material de ponto de venda|Packaging and point of sale']
  };

  function applyStatic() {
    document.documentElement.lang=lang;
    document.title=siteTitle();
    const labels={'#bar .mark':['luiza gueiros, início','Luiza Gueiros, home','Luiza Gueiros 首页'],'.nav':['Principal','Navigation','主导航'],'.lang':['Idioma','Language','语言'],'#prints':['Projetos','Projects','项目']};
    const ix=['pt','en','zh'].indexOf(lang);
    for(const [selector,values] of Object.entries(labels)) $(selector).setAttribute('aria-label',values[ix]);
    $('.p-frame img').alt=['Luiza Gueiros num miradouro em Lisboa','Luiza Gueiros at a Lisbon viewpoint','路易莎在里斯本的观景台'][ix];
    $$('[data-pt]').forEach(el => { el.textContent = el.dataset[lang] || el.dataset.pt; });
    $$('.lang [data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    $('#count').textContent = pad(N) + ' ' + t(UI.projects);
    $('#email').dataset.cursor = t(UI.copy);
    $('#spread').dataset.cursor = t(UI.open);
    $('#ti-total').textContent = pad(N);
  }

  /* ---------- índice e CV ---------- */
  function renderRows() {
    $('#rows').innerHTML = P.map((p, i) => `
      <li class="row" data-i="${i}">
        <a href="#${esc(p.slug)}" data-cursor="${esc(t(UI.view))}">
          <span class="n">${pad(i + 1)}</span>
          <span class="t">${esc(titleOf(p))}</span>
          <span class="d">${esc(t(p.discipline))} · ${esc(t(p.sector))}</span>
          <span class="y">${esc(p.year)}</span>
        </a>
      </li>`).join('');
    $('#t-nav').innerHTML = P.map((p, i) => `<li><button type="button" data-i="${i}"><span class="lbl">${esc(titleOf(p))}</span> ${pad(i + 1)}</button></li>`).join('');
  }
  function renderCV() {
    const cv=lang==="zh"?ZH:CV;
    const item = r => `<li><span class="when">${esc(pick(r[0]))}</span><div><b>${esc(pick(r[1]))}</b>${r[2] ? `<span class="org">${esc(r[2])}</span>` : ''}<p>${esc(pick(r[3]))}</p></div></li>`;
    $('#cv-exp').innerHTML = cv.exp.map(item).join('');
    $('#cv-edu').innerHTML = cv.edu.map(item).join('');
    $('#cv-skills').innerHTML = cv.skills.map(s => `<li>${esc(pick(s))}</li>`).join('');
    /* ferramentas e idiomas: texto fixo escrito aqui */
    $('#cv-tools').innerHTML = [
      'Adobe <small>InDesign · Photoshop · Illustrator · Lightroom</small>', 'Figma',
      (lang==='zh'?'演示文稿':lang === 'en' ? 'Presentations' : 'Apresentação') + ' <small>PowerPoint · Keynote</small>',
      (lang==='zh'?'人工智能':lang === 'en' ? 'AI' : 'IA') + ' <small>ChatGPT · Claude · Midjourney</small>'
    ].map(s => `<li>${s}</li>`).join('');
    $('#cv-lang').innerHTML = (lang==='zh'?['葡萄牙语 · 母语','英语 · 流利','西班牙语 · 熟练']:[
      lang === 'en' ? 'Portuguese <small>native</small>' : 'Português <small>nativo</small>',
      lang === 'en' ? 'English <small>fluent</small>' : 'Inglês <small>fluente</small>',
      lang === 'en' ? 'Spanish <small>proficient</small>' : 'Espanhol <small>proficiente</small>'
    ]).map(s => `<li>${s}</li>`).join('');
  }

  /* ---------- imagens ---------- */
  function lum(hex) {
    const n = parseInt(hex.slice(1), 16);
    return (0.2126 * (n >> 16 & 255) + 0.7152 * (n >> 8 & 255) + 0.0722 * (n & 255)) / 255;
  }
  // Left, centre and right frames, in data.js project order.
  const frames = [[2,3,7],[0,1,2],[4,0,5],[0,1,3],[1,0,3],[1,2,0],[3,0,1],[2,0,5]];
  const section = $('#obra'), stage = $('.stage'), spread = $('#spread');
  const panels = frames.map((row,i) => row.map((slot,k) => {
    const frame = document.createElement('div');
    const photo = new Image();
    photo.src = 'img/' + P[i].images[slot][0] + '.jpg';
    photo.alt = '';
    photo.fetchPriority = i ? 'low' : 'high';
    frame.className = 'frame col' + k;
    frame.append(photo);
    spread.append(frame);
    return frame;
  }));
  let active = 0, pending = false;
  const distance = () => Math.max(1,section.offsetHeight - stage.offsetHeight);
  const units = N - 1 + .85;
  function paint() {
    if(section.hidden){ pending=false; return; }
    pending = false;
    const s = reduce ? active : clamp(-section.getBoundingClientRect().top / distance(),0,1)*units;
    const fold = reduce ? 0 : smooth(0,.65,s);
    stage.style.setProperty('--fold',fold);
    const pos = clamp(s - (reduce ? 0 : .65),0,N-1);
    const next = Math.round(pos);
    if (next !== active) onActive(next);
    panels.forEach((row,i) => row.forEach((frame,k) => {
      // The two outer prints rise as the middle print descends.
      const d = pos-i;
      frame.hidden = Math.abs(d)>=1;
      if(frame.hidden) return;
      const offset = (k-1)*.075;
      const y = (smooth(.13+offset,.87+offset,d) - smooth(.13-offset,.87-offset,-d)) * (k===1 ? 100 : -100);
      frame.style.clipPath = 'inset('+Math.max(0,y)+'% 0 '+Math.max(0,-y)+'% 0)';
      frame.firstChild.style.transform = 'translateY('+(y*.22)+'%) scale('+(1+fold*.045)+')';
    }));
  }
  function requestPaint(){
    if (!pending) { pending=true; requestAnimationFrame(paint); }
  }
  function bindMontage(){
    if(reduce) section.classList.add('still');
    else {
      addEventListener('scroll',requestPaint,{passive:true});
      addEventListener('resize',requestPaint);
    }
    $('#t-nav').addEventListener('click',e=>{
      const button=e.target.closest('button');
      if(!button) return;
      const i=Number(button.dataset.i);
      if(reduce){ onActive(i); paint(); }
      else scrollTo({top:scrollY+section.getBoundingClientRect().top+(i+.65)*distance()/units,behavior:'smooth'});
    });
    paint();
  }
  function onActive(i) {
    const p = P[i];
    $('#ti-n').textContent = pad(i + 1);
    $('#ti-title').textContent = titleOf(p);
    $('#ti-sub').textContent = [t(p.discipline), p.client, p.year].join(' · ');
    $('#ti-link').href = '#' + p.slug;
    active = i; spread.href = '#' + p.slug; spread.setAttribute('aria-label',titleOf(p));
    $$('#t-nav button').forEach(b => b.setAttribute('aria-current',String(+b.dataset.i === i)));
  }
  function bindPeek() {
    if (!fine) return;
    const peek = $('#peek'), img = $('#peek-img');
    $('#rows').addEventListener('mouseover', e => {
      const r = e.target.closest('.row'); if (!r) return;
      const p = P[+r.dataset.i], src = 'img/' + p.images[0][0] + '.jpg';
      if (!img.src.endsWith(src)) { peek.classList.remove('on'); img.src = src; void peek.offsetWidth; }
      peek.classList.add('on');
    });
    $('#rows').addEventListener('mouseleave', () => peek.classList.remove('on'));
  }

  /* ---------- estudo de caso ---------- */
  const caseEl = $('#case'), caseBody = $('#case-body');
  let current = -1, lastFocus = null, galIO = null;

  function layout(imgs) {
    const out = []; let k = 0, i = 0;
    const portrait = im => im[1] / im[2] < 1.05;
    while (i < imgs.length) {
      const a = imgs[i], b = imgs[i + 1];
      if (portrait(a)) {
        if (b && portrait(b)) { out.push([a, 'half'], [b, 'half']); i += 2; }
        else { out.push([a, 'solo']); i++; }
        continue;
      }
      const type = ['full', 'pair', 'wide', 'pair', 'wide alt'][k % 5]; k++;
      if (type === 'pair' && b && !portrait(b)) { out.push([a, 'half'], [b, 'half']); i += 2; }
      else { out.push([a, type === 'pair' ? 'wide' : type]); i++; }
    }
    return out;
  }

  function buildCase(pi) {
    const p = P[pi], nx = P[(pi + 1) % N], cov = p.images[0];
    const meta = [[UI.client, p.client], [UI.sector, t(p.sector)], [UI.discipline, t(p.discipline)], [UI.date, t(p.date)], [UI.place, lang==='zh'?({'Lisboa':'里斯本','Rio de Janeiro':'里约热内卢'})[p.place]:p.place]].filter(m => m[1]);
    let fig = 1;
    const gal = layout(p.images.slice(1)).map(([im, cls]) => {
      fig++;
      const cap = lang==="zh"?im[5]:pick(im[3] + '|' + im[4]);
      return `<figure class="fig ${cls}"><div class="ph"><img src="img/${esc(im[0])}.jpg" width="${im[1]}" height="${im[2]}" alt="${esc(titleOf(p) + ' — ' + cap)}" loading="lazy" decoding="async"></div><figcaption class="meta">${lang==="zh"?"图":"Fig."} ${pad(fig)} — ${esc(cap)}</figcaption></figure>`;
    }).join('');
    const covCap = lang==="zh"?cov[5]:pick(cov[3] + '|' + cov[4]);
    return `
      <header class="c-head">
        <p class="c-n">${pad(pi + 1)} / ${pad(N)}</p>
        <h2 class="c-title" id="case-title">${esc(titleOf(p))}<span class="caret" aria-hidden="true">_</span></h2>
        <ul class="leaders c-meta">${meta.map(m => `<li><span>${esc(t(m[0]))}</span><i></i><span>${esc(m[1])}</span></li>`).join('')}</ul>
      </header>
      <div class="c-cover"><img src="img/${esc(cov[0])}.jpg" width="${cov[1]}" height="${cov[2]}" alt="${esc(titleOf(p) + ' — ' + covCap)}"></div>
      <p class="meta dim" style="padding-top:8px">${lang==="zh"?"图":"Fig."} 01 — ${esc(covCap)}</p>
      <section class="c-intro">
        <p class="c-text">${esc(t(p.text))}</p>
        <div class="c-pal">
          <p class="meta pal-label">${esc(t(p.paletteOfficial ? UI.palOfficial : UI.palSampled))}</p>
          <div class="pal">${p.palette.map((c,j) => {
            const light = lum(c[0]) > .55;
            return `<button type="button" class="sw-btn" data-hex="${esc(c[0])}" style="background:${esc(c[0])};color:${light ? '#121212' : '#f5f4f1'}">${c[1] ? `<b>${esc(lang==="zh"?ZH.colors[j]:c[1])}</b>` : ''}<span>${esc(c[0].toUpperCase())}</span></button>`;
          }).join('')}</div>
        </div>
      </section>
      <div class="gal">${gal}</div>
      <a class="c-next" href="#${esc(nx.slug)}"><span class="meta">${esc(t(UI.next))}_ ${pad((pi + 1) % N + 1)}</span><span class="nt">${esc(titleOf(nx))}</span></a>`;
  }

  function openCase(pi) {
    if (pi === current && !caseEl.hidden) return;
    const first = caseEl.hidden;
    current = pi;
    if (first) lastFocus = document.activeElement;
    const reveal = () => {
      caseBody.innerHTML = buildCase(pi);
      caseEl.hidden = false; caseEl.scrollTop = 0; caseEl.classList.remove('ready');
      document.documentElement.classList.add('lock');
      $('#case-pos').textContent = pad(pi + 1) + ' / ' + pad(N);
      document.title = titleOf(P[pi]) + ' — luiza gueiros';
      const cimg = caseBody.querySelector('.c-cover img');
      const ready = () => requestAnimationFrame(() => caseEl.classList.add('ready'));
      if (cimg.complete) ready(); else { cimg.addEventListener('load', ready, { once: true }); setTimeout(ready, 900); }
      if (galIO) galIO.disconnect();
      galIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); galIO.unobserve(e.target); } }), { root: caseEl, rootMargin: '0px 0px -8% 0px' });
      caseBody.querySelectorAll('.fig').forEach(f => galIO.observe(f));
      caseEl.querySelector('[data-close]').focus({ preventScroll: true });
    };
    const w = $('#wipe');
    if (reduce) { reveal(); return; }
    w.classList.remove('go'); void w.offsetWidth; w.classList.add('go');
    setTimeout(reveal, 430);
    setTimeout(() => w.classList.remove('go'), 820);
  }
  function closeCase() {
    if (caseEl.hidden) return;
    caseEl.hidden = true; current = -1;
    document.documentElement.classList.remove('lock');
    document.title=siteTitle();
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  function route() {
    const h = decodeURIComponent(location.hash.slice(1));
    const pi = P.findIndex(p => p.slug === h);
    if (pi > -1) openCase(pi); else closeCase();
  }
  function bindCase() {
    caseEl.addEventListener('click', e => {
      if (e.target.closest('[data-close]')) { location.hash = 'indice'; return; }
      const sw = e.target.closest('.sw-btn');
      if (sw) {
        const hex = sw.dataset.hex.toUpperCase();
        const span = sw.querySelector('span');
        const done = () => { span.textContent = t(UI.hexCopied) + '_'; setTimeout(() => { span.textContent = hex; }, 1200); };
        try { navigator.clipboard.writeText(hex).then(done, () => {}); } catch (err) {}
      }
    });
    addEventListener('keydown', e => { if (e.key === 'Escape' && !caseEl.hidden) location.hash = 'indice'; });
    addEventListener('hashchange', route);
  }

  /* ---------- pormenores ---------- */
  function bindCursor() {
    if (!fine) return;
    const lab = $('#cursor');
    let on = null;
    addEventListener('pointermove', e => {
      lab.style.transform = `translate(${e.clientX + 14}px,${e.clientY + 16}px)`;
      const el = e.target.closest && e.target.closest('[data-cursor]');
      if (el !== on) {
        on = el;
        if (el) { lab.textContent = el.dataset.cursor; lab.classList.add('on'); } else lab.classList.remove('on');
      }
    }, { passive: true });
    document.addEventListener('mouseleave', () => lab.classList.remove('on'));
  }

  function bindMisc() {
    const bar = $('#bar');
    addEventListener('scroll', () => bar.classList.toggle('scrolled', scrollY > 8), { passive: true });
    const fmt = new Intl.DateTimeFormat('pt-PT', { timeZone: 'Europe/Lisbon', hour: '2-digit', minute: '2-digit' });
    const clock = () => { $('#clock').textContent = 'LIS ' + fmt.format(new Date()); };
    clock(); setInterval(clock, 20000);
    $('#email').addEventListener('click', e => {
      const v = e.currentTarget.dataset.copy, out = $('#copied');
      const ok = () => { out.textContent = t(UI.copied); setTimeout(() => { out.textContent = ''; }, 1800); };
      const fail = () => { out.textContent = v; };
      try { navigator.clipboard.writeText(v).then(ok, fail); } catch (err) { fail(); }
    });
    addEventListener('keydown', e => {
      if ((e.key === 'g' || e.key === 'G') && !e.metaKey && !e.ctrlKey && !/input|textarea/i.test(document.activeElement.tagName)) $('#grid').classList.toggle('on');
    });
    $$('.lang [data-lang]').forEach(b => b.addEventListener('click', () => {
      lang = b.dataset.lang;
      try { localStorage.setItem('lg-lang', lang); } catch (err) {}
      applyStatic(); renderRows(); renderCV(); onActive(active);
      if (!caseEl.hidden) { const keep = current; current = -1; caseEl.hidden = true; openCase(keep); }
    }));
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
    $$('.sec-head, .cv-h').forEach(el => io.observe(el));
  }
  /* ---------- arranque ---------- */
  applyStatic(); renderRows(); renderCV(); onActive(0);
  bindMontage(); bindPeek(); bindCase(); bindCursor(); bindMisc();
  route();
}

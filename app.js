/* luiza gueiros — interações
   O tesseract: um hipercubo tem oito células cúbicas, e a Luiza tem oito projetos.
   Cada célula guarda um projeto, com as fotografias nas faces. Ao rolar a página,
   o hipercubo gira na quarta dimensão e traz cada célula, uma a uma, para o centro. */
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
    document.documentElement.lang = lang === 'en' ? 'en' : 'pt';
    $$('[data-pt]').forEach(el => { el.textContent = el.dataset[lang] || el.dataset.pt; });
    $$('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    $('#count').textContent = pad(N) + ' ' + t(UI.projects);
    $('#email').dataset.cursor = t(UI.copy);
    $('#tess').dataset.cursor = t(UI.open);
    $('#ti-total').textContent = pad(N);
  }

  /* ---------- índice e CV ---------- */
  function renderRows() {
    $('#rows').innerHTML = P.map((p, i) => `
      <li class="row" data-i="${i}">
        <a href="#${esc(p.slug)}" data-cursor="${esc(t(UI.view))}">
          <span class="n">${pad(i + 1)}</span>
          <span class="t">${esc(p.title)}</span>
          <span class="d">${esc(t(p.discipline))} · ${esc(t(p.sector))}</span>
          <span class="y">${esc(p.year)}</span>
        </a>
      </li>`).join('');
    $('#t-nav').innerHTML = P.map((p, i) => `<li><button type="button" data-i="${i}"><span class="lbl">${esc(p.title)}</span> ${pad(i + 1)}</button></li>`).join('');
  }
  function renderCV() {
    const item = r => `<li><span class="when">${esc(pick(r[0]))}</span><div><b>${esc(pick(r[1]))}</b>${r[2] ? `<span class="org">${esc(r[2])}</span>` : ''}<p>${esc(pick(r[3]))}</p></div></li>`;
    $('#cv-exp').innerHTML = CV.exp.map(item).join('');
    $('#cv-edu').innerHTML = CV.edu.map(item).join('');
    $('#cv-skills').innerHTML = CV.skills.map(s => `<li>${esc(pick(s))}</li>`).join('');
    /* ferramentas e idiomas: texto fixo escrito aqui */
    $('#cv-tools').innerHTML = [
      'Adobe <small>InDesign · Photoshop · Illustrator · Lightroom</small>', 'Figma',
      (lang === 'en' ? 'Presentations' : 'Apresentação') + ' <small>PowerPoint · Keynote</small>',
      (lang === 'en' ? 'AI' : 'IA') + ' <small>ChatGPT · Claude · Midjourney</small>'
    ].map(s => `<li>${s}</li>`).join('');
    $('#cv-lang').innerHTML = [
      lang === 'en' ? 'Portuguese <small>native</small>' : 'Português <small>nativo</small>',
      lang === 'en' ? 'English <small>fluent</small>' : 'Inglês <small>fluente</small>',
      lang === 'en' ? 'Spanish <small>proficient</small>' : 'Espanhol <small>proficiente</small>'
    ].map(s => `<li>${s}</li>`).join('');
  }

  /* ---------- imagens ---------- */
  const cache = new Map();
  function load(name) {
    if (!cache.has(name)) {
      cache.set(name, new Promise((res, rej) => {
        const im = new Image();
        im.decoding = 'async';
        im.onload = () => res(im);
        im.onerror = rej;
        im.src = 'img/' + name + '.jpg';
      }));
    }
    return cache.get(name);
  }
  function lum(hex) {
    const n = parseInt(hex.slice(1), 16);
    return (0.2126 * (n >> 16 & 255) + 0.7152 * (n >> 8 & 255) + 0.0722 * (n & 255)) / 255;
  }
  /* a "passe-partout" de cada projeto: a cor mais clara da sua paleta */
  const mountOf = p => { const c = p.palette.map(x => x[0]).filter(h => lum(h) > .78).sort((a, b) => lum(b) - lum(a))[0]; return c || '#ecebeb'; };

  /* ---------- assinatura: peso variável reage ao cursor ---------- */
  function bindWordmark() {
    const wm = $('#wordmark');
    wm.querySelectorAll('.w-line').forEach(line => {
      const caret = line.querySelector('.caret');
      const txt = line.firstChild && line.firstChild.nodeType === 3 ? line.firstChild.textContent : '';
      if (!txt) return;
      line.firstChild.remove();
      const frag = document.createDocumentFragment();
      [...txt].forEach(ch => { const s = document.createElement('span'); s.className = 'ch'; s.setAttribute('aria-hidden', 'true'); s.textContent = ch; frag.appendChild(s); });
      line.insertBefore(frag, caret || null);
    });
    if (reduce) return;
    const chs = [...wm.querySelectorAll('.ch')].map(el => ({ el, w: 500, tw: 500 }));
    let mx = -9999, my = -9999, raf = 0, wave = 0;
    const tick = now => {
      raf = 0;
      const R = Math.max(140, innerWidth * .15);
      let busy = false;
      for (const c of chs) {
        if (wave) {
          const r = c.el.getBoundingClientRect();
          const ph = (now - wave) / 1600;
          const x = r.left / innerWidth;
          c.tw = ph < 1 ? 500 + 300 * Math.sin(Math.PI * clamp(ph * 2 - x, 0, 1)) : 500;
        } else if (mx > -9000) {
          const r = c.el.getBoundingClientRect();
          const d = Math.hypot(mx - (r.left + r.width / 2), my - (r.top + r.height / 2));
          c.tw = 330 + 520 * Math.exp(-(d / R) * (d / R));
        } else c.tw = 500;
        c.w += (c.tw - c.w) * .14;
        if (Math.abs(c.tw - c.w) > .6) busy = true; else c.w = c.tw;
        c.el.style.setProperty('--w', c.w.toFixed(0));
      }
      if (wave && now - wave > 1700) { wave = 0; busy = true; }
      if (busy) raf = requestAnimationFrame(tick);
    };
    const go = () => { if (!raf) raf = requestAnimationFrame(tick); };
    if (fine) {
      addEventListener('pointermove', e => {
        const r = wm.getBoundingClientRect();
        const near = e.clientY > r.top - 260 && e.clientY < r.bottom + 260;
        if (near) { mx = e.clientX; my = e.clientY; } else if (mx > -9000) { mx = my = -9999; }
        go();
      }, { passive: true });
    } else { wave = performance.now() + 500; go(); }
  }

  /* ---------- o tesseract ---------- */
  const T = { active: 0, s: 0, ok: false };
  function initTess() {
    const sec = $('#obra'), cv = $('#tess');
    const INTRO = .8, TAIL = .5;
    const steps = INTRO + (N - 1) + TAIL + 1;
    sec.style.setProperty('--steps', steps.toFixed(2));
    const flat = () => { sec.classList.add('flat'); $('#t-info').style.opacity = 0; };
    if (!window.THREE) { flat(); return; }
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: 'high-performance' }); }
    catch (e) { flat(); return; }
    T.ok = true;
    renderer.setClearColor(0x000000, 0);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, .1, 100);
    const group = new THREE.Group();
    scene.add(group);

    /* geometria em 4D */
    const D = 3.2, S = 3.3, SEG = 10;
    const V = [];
    for (let i = 0; i < 16; i++) V.push([i & 1 ? 1 : -1, i & 2 ? 1 : -1, i & 4 ? 1 : -1, i & 8 ? 1 : -1]);
    /* as oito células, na ordem dos projetos: +w, +x, +y, +z, -w, -x, -y, -z */
    const CELLS = [[3, 1], [0, 1], [1, 1], [2, 1], [3, -1], [0, -1], [1, -1], [2, -1]];
    const cellIndex = (a, s) => CELLS.findIndex(c => c[0] === a && c[1] === s);
    const EDGES = [];
    for (let i = 0; i < 16; i++) for (let b = 0; b < 4; b++) { const j = i ^ (1 << b); if (j > i) EDGES.push([i, j]); }

    const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';
    const FS = 'uniform sampler2D map; uniform float opacity; uniform mat3 uvm; varying vec2 vUv; void main(){ vec2 st = (uvm * vec3(vUv, 1.0)).xy; vec4 c = texture2D(map, st); gl_FragColor = vec4(c.rgb, c.a * opacity); }';
    const blank = new THREE.DataTexture(new Uint8Array([236, 235, 235, 255]), 1, 1, THREE.RGBAFormat);
    blank.needsUpdate = true;

    const texSize = Math.min(renderer.capabilities.maxTextureSize, (Math.min(innerWidth, innerHeight) < 700) ? 768 : 1024);
    const textures = P.map(() => [null, null, null]);
    const materials = []; /* {mat, cell, slot} */
    const faces = []; /* {geo, base4d[], mats:[...]} */
    const axes = [0, 1, 2, 3];
    for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) {
      const [k, l] = axes.filter(a => a !== i && a !== j);
      for (const sk of [-1, 1]) for (const sl of [-1, 1]) {
        const base = [], uv = [], idx = [];
        for (let y = 0; y <= SEG; y++) for (let x = 0; x <= SEG; x++) {
          const u = x / SEG, v = y / SEG, p = [0, 0, 0, 0];
          p[i] = u * 2 - 1; p[j] = v * 2 - 1; p[k] = sk; p[l] = sl;
          base.push(p); uv.push(u, v);
        }
        for (let y = 0; y < SEG; y++) for (let x = 0; x < SEG; x++) {
          const a = y * (SEG + 1) + x, b = a + 1, c = a + SEG + 1, d = c + 1;
          idx.push(a, b, d, a, d, c);
        }
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(base.length * 3), 3));
        geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
        geo.setIndex(idx);
        const f = { geo, base, mats: [] };
        /* cada face pertence a duas células: uma malha para cada, com a imagem do seu projeto */
        for (const [axis, sign, other] of [[k, sk, l], [l, sl, k]]) {
          const cell = cellIndex(axis, sign);
          const slot = [0, 1, 2, 3].filter(a => a !== axis).indexOf(other);
          const mat = new THREE.ShaderMaterial({
            uniforms: { map: { value: blank }, opacity: { value: 0 }, uvm: { value: new THREE.Matrix3() } },
            vertexShader: VS, fragmentShader: FS, transparent: true, side: THREE.DoubleSide, depthWrite: false
          });
          const mesh = new THREE.Mesh(geo, mat);
          mesh.frustumCulled = false;
          group.add(mesh);
          const m = { mat, mesh, cell, slot };
          materials.push(m); f.mats.push(m);
        }
        faces.push(f);
      }
    }

    /* arestas, vértices e as arestas da célula ativa a vinho */
    const ink = new THREE.Color(), wine = new THREE.Color('#733a3e');
    const edgeGeo = new THREE.BufferGeometry();
    edgeGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(EDGES.length * 6), 3));
    const edgeMat = new THREE.LineBasicMaterial({ color: ink, transparent: true, opacity: .32 });
    const edges = new THREE.LineSegments(edgeGeo, edgeMat); edges.frustumCulled = false; group.add(edges);
    const hiGeo = new THREE.BufferGeometry();
    hiGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(12 * 6), 3));
    const hiMat = new THREE.LineBasicMaterial({ color: wine, transparent: true, opacity: .9 });
    const hi = new THREE.LineSegments(hiGeo, hiMat); hi.frustumCulled = false; group.add(hi);
    const ptGeo = new THREE.BufferGeometry();
    ptGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(16 * 3), 3));
    const ptMat = new THREE.PointsMaterial({ color: ink, size: 3.5, sizeAttenuation: false, transparent: true, opacity: .7 });
    const pts = new THREE.Points(ptGeo, ptMat); pts.frustumCulled = false; group.add(pts);
    const readInk = () => { ink.set(getComputedStyle(document.body).color || '#121212'); edgeMat.color.copy(ink); ptMat.color.copy(ink); };
    readInk();

    /* orientação em 4D: quatro vetores-coluna, as imagens dos eixos */
    const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3];
    const W_IN = [0, 0, 0, -1];
    const rot = (u, v, th, x) => {
      const ux = dot(u, x), vx = dot(v, x), c = Math.cos(th) - 1, s = Math.sin(th);
      return [0, 1, 2, 3].map(i => x[i] + c * (u[i] * ux + v[i] * vx) + s * (v[i] * ux - u[i] * vx));
    };
    const KEYS = [[[-1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, -1]]];
    const PLANES = [];
    for (let k = 0; k < N - 1; k++) {
      const [a, s] = CELLS[k + 1];
      const u = KEYS[k][a].map(x => x * s);
      PLANES.push(u);
      KEYS.push(KEYS[k].map(col => rot(u, W_IN, Math.PI / 2, col)));
    }
    let cols = KEYS[0];

    /* texturas: cada fotografia a toda a face, sem margens, até à aresta */
    function makeTex(pi, slot) {
      const p = P[pi], im = p.images[slot % p.images.length];
      return load(im[0]).then(img => {
        const c = document.createElement('canvas'); c.width = c.height = texSize;
        const g = c.getContext('2d');
        const sc = Math.max(texSize / img.naturalWidth, texSize / img.naturalHeight);
        const w = img.naturalWidth * sc, h = img.naturalHeight * sc;
        g.imageSmoothingQuality = 'high';
        g.drawImage(img, (texSize - w) / 2, (texSize - h) / 2, w, h);
        const tex = new THREE.CanvasTexture(c);
        tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
        textures[pi][slot] = tex;
        materials.forEach(o => { if (o.cell === pi && o.slot === slot) o.mat.uniforms.map.value = tex; });
      }).catch(() => {});
    }
    const queue = [];
    for (let pi = 0; pi < N; pi++) for (let sl = 0; sl < 3; sl++) queue.push([pi, sl]);
    const fontsReady = (document.fonts && document.fonts.load) ? document.fonts.load('400 20px "Geist Mono"').catch(() => {}) : Promise.resolve();
    fontsReady.then(() => {
      let run = Promise.resolve();
      queue.forEach(([pi, sl]) => { run = run.then(() => makeTex(pi, sl)); });
    });

    /* tamanho e enquadramento */
    let W = 1, H = 1;
    function size() {
      W = cv.clientWidth || innerWidth; H = cv.clientHeight || innerHeight;
      renderer.setPixelRatio(Math.min(1.75, window.devicePixelRatio || 1));
      renderer.setSize(W, H, false);
      const asp = W / H;
      camera.aspect = asp;
      /* perto: o cubo do centro enche o ecrã e as fotografias saem pelas margens */
      const inner = S / (D + 1), fill = asp > 1 ? 1.02 : 1.08;
      camera.position.set(0, 0, inner / (Math.tan(15 * Math.PI / 180) * fill * Math.min(1, asp)));
      camera.near = .05;
      if (asp > 1.15) camera.setViewOffset(W, H, -W * .1, 0, W, H); else camera.clearViewOffset();
      camera.updateProjectionMatrix();
      camera.updateMatrixWorld();
    }
    size();

    /* desenho de cada frame */
    const tmp = new THREE.Vector3(), a0 = new THREE.Vector3(), a1 = new THREE.Vector3(), a2 = new THREE.Vector3();
    const project = (p, out, o) => {
      const x = p[0] * cols[0][0] + p[1] * cols[1][0] + p[2] * cols[2][0] + p[3] * cols[3][0];
      const y = p[0] * cols[0][1] + p[1] * cols[1][1] + p[2] * cols[2][1] + p[3] * cols[3][1];
      const z = p[0] * cols[0][2] + p[1] * cols[1][2] + p[2] * cols[2][2] + p[3] * cols[3][2];
      const w = p[0] * cols[0][3] + p[1] * cols[1][3] + p[2] * cols[2][3] + p[3] * cols[3][3];
      const k = S / (D - w);
      out[o] = x * k; out[o + 1] = y * k; out[o + 2] = z * k;
    };
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    let spin = 0, last = performance.now(), visible = true, raf = 0;

    function frame(now) {
      raf = 0;
      const dt = Math.min(.05, (now - last) / 1000); last = now;
      const vh = innerHeight;
      const s = clamp(-sec.getBoundingClientRect().top / vh, 0, steps - 1);
      T.s = s;
      const intro = smooth(0, INTRO, s);
      const tf = clamp(s - INTRO, 0, N - 1);
      let seg = Math.min(N - 2, Math.floor(tf)), f = tf - seg;
      if (tf >= N - 1) { seg = N - 2; f = 1; }
      const e = smooth(.18, .82, f);
      cols = KEYS[seg].map(col => rot(PLANES[seg], W_IN, e * Math.PI / 2, col));

      /* faces */
      for (const fc of faces) {
        const arr = fc.geo.attributes.position.array;
        for (let v = 0; v < fc.base.length; v++) project(fc.base[v], arr, v * 3);
        fc.geo.attributes.position.needsUpdate = true;
      }
      /* opacidade: quanto mais perto do centro (−w), mais visível */
      const act = CELLS.map(([a, sg]) => smooth(.42, .97, -cols[a][3] * sg));
      let best = 0;
      act.forEach((v, i) => { if (v > act[best]) best = i; });
      if (best !== T.active) { T.active = best; onActive(best); }
      for (const m of materials) {
        const o = act[m.cell] * (m.mat.uniforms.map.value === blank ? .35 : 1);
        m.mat.uniforms.opacity.value = o;
        m.mesh.visible = o > .004;
        const solid = o > .985;
        m.mat.transparent = !solid; m.mat.depthWrite = solid;
        m.mesh.renderOrder = solid ? 0 : 1;
      }
      /* arestas */
      const ea = edgeGeo.attributes.position.array;
      EDGES.forEach(([i, j], n) => { project(V[i], ea, n * 6); project(V[j], ea, n * 6 + 3); });
      edgeGeo.attributes.position.needsUpdate = true;
      const pa = ptGeo.attributes.position.array;
      V.forEach((p, n) => project(p, pa, n * 3));
      ptGeo.attributes.position.needsUpdate = true;
      const [ha, hs] = CELLS[best];
      const ha_ = hiGeo.attributes.position.array; let n = 0;
      EDGES.forEach(([i, j]) => { if (V[i][ha] === hs && V[j][ha] === hs && n < 12) { project(V[i], ha_, n * 6); project(V[j], ha_, n * 6 + 3); n++; } });
      hiGeo.attributes.position.needsUpdate = true;
      hiMat.opacity = .25 + .65 * act[best];

      /* rotação em 3D: um giro lento, o scroll e o cursor */
      if (!reduce) spin += dt * .07;
      mouse.x += (mouse.tx - mouse.x) * .06; mouse.y += (mouse.ty - mouse.y) * .06;
      group.rotation.set(-.32 + mouse.y * .22 + intro * .06, .6 + spin + s * .42 + mouse.x * .35, 0);
      const sc = .86 + .14 * intro;
      group.scale.setScalar(sc);
      group.updateMatrixWorld();

      /* orientação de cada imagem: sempre direita no ecrã, nunca espelhada */
      for (const fc of faces) {
        if (!fc.mats[0].mesh.visible && !fc.mats[1].mesh.visible) continue;
        const arr = fc.geo.attributes.position.array;
        a0.fromArray(arr, 0).applyMatrix4(group.matrixWorld).project(camera);
        a1.fromArray(arr, SEG * 3).applyMatrix4(group.matrixWorld).project(camera);
        a2.fromArray(arr, SEG * (SEG + 1) * 3).applyMatrix4(group.matrixWorld).project(camera);
        const Ux = a1.x - a0.x, Uy = a1.y - a0.y, Vx = a2.x - a0.x, Vy = a2.y - a0.y;
        let m;
        if (Math.abs(Ux) * (W / H) >= Math.abs(Vx) * (W / H)) {
          m = [Ux > 0 ? 1 : -1, 0, Ux > 0 ? 0 : 1, 0, Vy > 0 ? 1 : -1, Vy > 0 ? 0 : 1];
        } else {
          m = [0, Vx > 0 ? 1 : -1, Vx > 0 ? 0 : 1, Uy > 0 ? 1 : -1, 0, Uy > 0 ? 0 : 1];
        }
        for (const o of fc.mats) o.mat.uniforms.uvm.value.set(m[0], m[1], m[2], m[3], m[4], m[5], 0, 0, 1);
      }

      renderer.render(scene, camera);
      overlay(s, intro, tf, e, seg);
      if (visible) raf = requestAnimationFrame(frame);
    }
    T.kick = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };

    new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) T.kick(); }, { rootMargin: '100px' }).observe(sec);
    document.addEventListener('visibilitychange', () => { visible = !document.hidden; if (visible) T.kick(); });
    let rt = 0;
    addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { size(); T.kick(); }, 100); });
    if (fine) addEventListener('pointermove', e => { mouse.tx = e.clientX / innerWidth * 2 - 1; mouse.ty = e.clientY / innerHeight * 2 - 1; }, { passive: true });
    cv.addEventListener('click', () => { location.hash = P[T.active].slug; });
    T.retheme = readInk;
    T.kick();
  }

  /* texto sobreposto ao tesseract */
  const heroEl = $('#t-hero'), infoEl = $('#t-info'), navEl = $('#t-nav'), progEl = $('#t-prog');
  function overlay(s, intro, tf, e) {
    heroEl.style.opacity = String(1 - smooth(0, .55, s));
    heroEl.style.transform = `translateY(${-smooth(0, .8, s) * 40}px)`;
    const fade = Math.abs(e - .5) * 2;
    const vis = intro * (tf >= N - 1 ? 1 : (.15 + .85 * fade * fade));
    infoEl.style.opacity = String(vis);
    infoEl.style.transform = `translateY(${(1 - fade) * 14}px)`;
    infoEl.style.pointerEvents = vis > .5 ? 'auto' : 'none';
    navEl.classList.toggle('on', intro > .6);
    progEl.style.transform = `scaleX(${clamp(tf / (N - 1), 0, 1)})`;
  }
  function onActive(i) {
    const p = P[i];
    $('#ti-n').textContent = pad(i + 1);
    $('#ti-title').textContent = p.title;
    $('#ti-sub').textContent = [t(p.discipline), p.client, p.year].join(' · ');
    $('#ti-link').href = '#' + p.slug;
    $('#ti-open').href = '#' + p.slug;
    $$('#t-nav button').forEach(b => b.classList.toggle('on', b.dataset.i === String(i)));
  }
  function bindNav() {
    navEl.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      const sec = $('#obra');
      const y = sec.getBoundingClientRect().top + scrollY + (0.8 + (+b.dataset.i)) * innerHeight + 2;
      scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
    });
  }

  /* pré-visualização ao passar pelo índice */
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
    const meta = [[UI.client, p.client], [UI.sector, t(p.sector)], [UI.discipline, t(p.discipline)], [UI.date, t(p.date)], [UI.place, p.place]].filter(m => m[1]);
    let fig = 1;
    const gal = layout(p.images.slice(1)).map(([im, cls]) => {
      fig++;
      const cap = pick(im[3] + '|' + im[4]);
      return `<figure class="fig ${cls}"><div class="ph"><img src="img/${esc(im[0])}.jpg" width="${im[1]}" height="${im[2]}" alt="${esc(p.title + ' — ' + cap)}" loading="lazy" decoding="async"></div><figcaption class="meta">Fig. ${pad(fig)} — ${esc(cap)}</figcaption></figure>`;
    }).join('');
    const covCap = pick(cov[3] + '|' + cov[4]);
    return `
      <header class="c-head">
        <p class="c-n">${pad(pi + 1)} / ${pad(N)}</p>
        <h2 class="c-title" id="case-title">${esc(p.title)}<span class="caret" aria-hidden="true">_</span></h2>
        <ul class="leaders c-meta">${meta.map(m => `<li><span>${esc(t(m[0]))}</span><i></i><span>${esc(m[1])}</span></li>`).join('')}</ul>
      </header>
      <div class="c-cover"><img src="img/${esc(cov[0])}.jpg" width="${cov[1]}" height="${cov[2]}" alt="${esc(p.title + ' — ' + covCap)}"></div>
      <p class="meta dim" style="padding-top:8px">Fig. 01 — ${esc(covCap)}</p>
      <section class="c-intro">
        <p class="c-text">${esc(t(p.text))}</p>
        <div class="c-pal">
          <p class="meta pal-label">${esc(t(p.paletteOfficial ? UI.palOfficial : UI.palSampled))}</p>
          <div class="pal">${p.palette.map(c => {
            const light = lum(c[0]) > .55;
            return `<button type="button" class="sw-btn" data-hex="${esc(c[0])}" style="background:${esc(c[0])};color:${light ? '#121212' : '#f5f4f1'}">${c[1] ? `<b>${esc(c[1])}</b>` : ''}<span>${esc(c[0].toUpperCase())}</span></button>`;
          }).join('')}</div>
        </div>
      </section>
      <div class="gal">${gal}</div>
      <a class="c-next" href="#${esc(nx.slug)}"><span class="meta">${esc(t(UI.next))}_ ${pad((pi + 1) % N + 1)}</span><span class="nt">${esc(nx.title)}</span></a>`;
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
      document.title = P[pi].title + ' — luiza gueiros';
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
    document.title = 'luiza gueiros — design gráfico';
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    if (T.kick) T.kick();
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
    $$('.lang button').forEach(b => b.addEventListener('click', () => {
      lang = b.dataset.lang;
      try { localStorage.setItem('lg-lang', lang); } catch (err) {}
      applyStatic(); renderRows(); renderCV(); onActive(T.active);
      if (!caseEl.hidden) { const keep = current; current = -1; caseEl.hidden = true; openCase(keep); }
    }));
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
    $$('.sec-head, .cv-h').forEach(el => io.observe(el));
    const rethemed = () => { if (T.retheme) T.retheme(); };
    matchMedia('(prefers-color-scheme: dark)').addEventListener('change', rethemed);
    new MutationObserver(rethemed).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  }

  /* ---------- arranque ---------- */
  applyStatic(); renderRows(); renderCV(); onActive(0);
  bindWordmark(); bindNav(); bindPeek(); bindCase(); bindCursor(); bindMisc();
  try { initTess(); } catch (err) { $('#obra').classList.add('flat'); }
  route();
}

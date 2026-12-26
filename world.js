// O avesso — a second reading of the eight identities.
(()=>{
  const $=s=>document.querySelector(s), projects=window.SITE.projects;
  const root=document.documentElement, gate=$('#gate'), menu=$('#departure'), greeting=$('#greeting');
  const reverse=$('#reverse'), art=$('#art'), canvas=art.querySelector('canvas');
  const ctx=canvas.getContext('2d'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const words={
    pt:['o que me conta?','qual a boa?','o que te inspira?','alguma arte abaixo te despertou algo?','me mande uma msg aqui'],
    en:['what’s new?','what’s good?','what inspires you?','did anything below move you?','send me a message here'],
    zh:['最近怎么样？','有什么好玩的？','什么给你灵感？','下面的作品打动你了吗？','在这里给我留言吧']
  };
  const poems=[
    ['uma espiral aprende a derreter','a spiral learns to melt'],
    ['uma dobra vira abrigo','a fold becomes a shelter'],
    ['a cor escapa do frasco','colour escapes the bottle'],
    ['o rio põe a mesa','the river sets the table'],
    ['a voz desenha círculos','a voice draws circles'],
    ['a luz toca a pele','light touches skin'],
    ['o sol se parte em gomos','the sun splits into slices'],
    ['o espaço entre duas linhas','the space between two lines']
  ];
  let count=1, chinese=false;
  try{
    count=Number(localStorage.getItem('lg-visits')||0)+1;
    localStorage.setItem('lg-visits',String(count));
    chinese=localStorage.getItem('lg-board')==='zh';
  }catch{}
  let inverted=count%3===2, line=0, paused=reduced.matches, current=-1;
  const en=()=>root.lang==='en', tr=(pt,eng)=>en()?eng:pt;
  function flip(el,text){
    el.setAttribute('aria-label',text);
    el.replaceChildren(...Array.from(text,(c,i)=>{
      const slot=document.createElement('span');
      slot.textContent=c===' '?'\u00a0':c;
      slot.setAttribute('aria-hidden','true');
      slot.style.animationDelay=(i*17)+'ms';
      return slot;
    }));
  }
  function greet(){
    greeting.lang=chinese?'zh':root.lang;
    flip(greeting,words[greeting.lang][line]);
    $('#zh').setAttribute('aria-pressed',String(chinese));
  }
  setInterval(()=>{
    if(!paused&&!document.hidden&&!reduced.matches&&menu.hidden){
      line=(line+1)%5; greet();
    }
  },4300);
  function expand(open){
    menu.hidden=!open;
    greeting.setAttribute('aria-expanded',String(open));
    $('#bar').classList.toggle('expanded',open);
  }
  let timer;
  gate.onpointerenter=e=>{
    if(e.pointerType==='mouse') timer=setTimeout(()=>expand(true),170);
  };
  gate.onpointerleave=e=>{if(e.pointerType!=='mouse')return;clearTimeout(timer);if(!menu.matches(':focus-within'))expand(false)};
  greeting.onclick=()=>{clearTimeout(timer);expand(menu.hidden||matchMedia('(hover:hover)').matches)};
  gate.onfocusout=e=>{if(!gate.contains(e.relatedTarget))expand(false)};
  document.addEventListener('pointerdown',e=>{if(!gate.contains(e.target))expand(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){expand(false);greeting.focus()}});
  $('#languageHint').onclick=()=>{
    expand(false);
    $('.lang [data-lang]').focus();
    if(!reduced.matches) $('.lang').animate([{background:'#ff5025',color:'black'},{background:'transparent'}],1100);
  };
  $('.lang').addEventListener('click',e=>{
    if(!e.target.matches('[data-lang],#zh'))return;
    chinese=e.target.id==='zh'&&!chinese;
    try{localStorage.setItem('lg-board',chinese?'zh':'')}catch{}
    line=0; labels();
  });
  function labels(){
    $('#mode').setAttribute('aria-checked',String(inverted));
    $('#mode').setAttribute('aria-label',tr('Modo escuro','Dark mode'));
    greet();
    $('#visits').textContent=tr('visitas locais ','local visits ')+String(count).padStart(6,'0');
    $('#switch').textContent=inverted?tr('Voltar ao portfólio','Back to portfolio'):tr('Entrar no avesso','Enter the reverse');
    $('#return').textContent=tr('Portfólio','Portfolio');
    $('#hold').textContent=paused?tr('Animar','Play'):tr('Pausar','Pause');
    $('#note').textContent=tr('Role para explorar','Scroll to explore');
    if(current>=0)caption(current);
  }
  const slots=[3,1,4,1,0,2,0,0];
  const porcelainPrints=new Map();
  function printFor(i){
    if(porcelainPrints.has(i))return porcelainPrints.get(i);
    const im=photos[i];
    if(!im?.naturalWidth)return null;
    const sheet=document.createElement('canvas'),g=sheet.getContext('2d');
    const crop=Math.min(im.naturalWidth,im.naturalHeight);
    const res=Math.min(1200,Math.ceil(crop));
    sheet.width=sheet.height=res;
    const y=(im.naturalHeight-crop)/2;
    const sw=Math.min(im.naturalWidth,crop*aspect);
    g.drawImage(im,(im.naturalWidth-sw)/2,y,sw,crop,0,i===1?res*.105:0,res,res);
    g.globalCompositeOperation='color';
    g.fillStyle='rgba(36,85,174,.82)';g.fillRect(0,0,res,res);
    g.globalCompositeOperation='screen';
    g.fillStyle='#040c20';g.fillRect(0,0,res,res);
    porcelainPrints.set(i,sheet);
    if(porcelainPrints.size>3)porcelainPrints.delete(porcelainPrints.keys().next().value);
    return sheet;
  }
  const photos=projects.map((p,i)=>{
    const link=document.createElement('a'), image=new Image();
    link.href='#'+p.slug; image.alt=p.title;
    image.src='img/'+p.images[slots[i]][0]+'.jpg';
    link.append(image); $('#prints').append(link);
    image.onload=queue;
    return image;
  });
  function caption(i){
    current=i;
    const p=projects[i];
    $('#piece').textContent=p.title;
    $('#piece').href=art.href='#'+p.slug;
    art.setAttribute('aria-label',p.title);
    $('#movement').textContent=tr('AVESSO','REVERSE')+'   0'+(i+1)+' / 08';
    flip($('#verse'),poems[i][+en()]);
    photos.forEach((im,j)=>im.parentElement.classList.toggle('selected',i===j));
  }

  // Project a lattice of hinged porcelain squares through a Three.js camera.
  // The standing wave drives elevation, hinge angle and the ink contours.
  const camera=new Space.PerspectiveCamera(39,1,.1,100);
  camera.position.z=12; camera.updateMatrixWorld();
  const v=new Space.Vector3(), rot=new Space.Euler();
  let W,H,cols,rows,side,scroll=0,px=0,py=0,raf=0,last=0,clock=0,visible=false;
  function resize(){
    if(!inverted)return;
    W=art.clientWidth; H=art.clientHeight;
    if(!W||!H)return;
    const ratio=Math.min(2,devicePixelRatio);
    canvas.width=W*ratio;canvas.height=H*ratio;
    ctx.setTransform(ratio,0,0,ratio,0,0);
    camera.aspect=W/H;camera.updateProjectionMatrix();
    side=Math.ceil(Math.max(7,Math.min(W,H)/43,W/92,H/78));
    cols=Math.ceil(W/side/2)+2; rows=Math.ceil(H/side/2)+2;
    prepare();position();
  }
  function position(){
    if(!inverted)return;
    const box=reverse.getBoundingClientRect();
    visible=box.bottom>0&&box.top<innerHeight&&$('#case').hidden;
    const dist=box.height-$('.scene').offsetHeight;
    scroll=Math.min(7,Math.max(0,($('#bar').offsetHeight-box.top)/dist*7.45));
    if(Math.round(scroll)!==current)caption(Math.round(scroll));
    queue();
  }
  function queue(){
    if(inverted&&visible&&!raf)raf=requestAnimationFrame(draw);
  }
  // Paint one repeat at print resolution. Rotated corners meet on the grout.
  function porcelain(){
    const plate=document.createElement('canvas');
    plate.width=plate.height=1024;
    const g=plate.getContext('2d');
    g.scale(2,2);g.fillStyle='#08132e';g.fillRect(0,0,512,512);
    g.translate(256,256);
    function ink(path,color,w=0){
      const p=new Path2D(path);
      if(w){g.strokeStyle=color;g.lineWidth=w;g.stroke(p)}
      else{g.fillStyle=color;g.fill(p)}
    }
    function dot(x,y,r,color){
      g.beginPath();g.arc(x,y,r,0,2*PI);g.fillStyle=color;g.fill();
    }
    function repeat(n,fn){
      g.save();
      for(let k=0;k<n;k++){fn(k);g.rotate(2*PI/n)}
      g.restore();
    }
    function wash(x,y,X,Y){
      const b=g.createLinearGradient(x,y,X,Y);
      ['#173886','#376ac6','#98c5ff','#f0f5ff'].forEach((c,i)=>b.addColorStop(i/3,c));
      return b;
    }
    function leaf(x,y,a,l){
      g.save();g.translate(x,y);g.rotate(a);g.scale(l/100,l/100);
      ink('M0 0 Q22 -41 100 -12 Q55 23 0 0',wash(38,9,34,-23));
      ink('M0 0 Q34 -12 85 -12','#071937',1.6);g.restore();
    }
    function rose(x,y,r){
      g.save();g.translate(x,y);g.scale(r/100,r/100);
      for(let tier=0;tier<4;tier++){
        repeat(8-tier,k=>{
          g.save();g.scale(1,1+.055*sin(k*5+tier));
          ink('M-38 -49 C-69 -76 -15 -111 5 -98 C34 -108 68 -66 27 -49 Q0 -22 -38 -49',wash(0,-47,8,-100));
          ink('M-33 -61 Q-15 -95 23 -87','#f4fbff',1.7);
          g.restore();
        });
        g.rotate(.47);g.scale(.69,.69);
      }
      dot(0,0,55,'#0c2151');
      repeat(10,()=>dot(0,-42,7,'#e0ecff'));dot(0,0,18,'#aacfff');
      g.restore();
    }
    repeat(4,()=>{
      ink('M-256 -256 H256 M-256 -249 H256','#567ab2',1.3);
      ink('M-245 0 Q-185 -24 -176 -89 C-168 -180 -147 -208 -80 -218 Q-24 -224 0 -249','#648ccf',2);
      ink('M-250 0 Q-203 -26 -187 -105 C-167 -203 -130 -208 -84 -228 Q-47 -237 0 -254','#d1e6ff',1);
      for(let f of [-1,1]){
        g.save();g.scale(f,1);
        ink('M0 -64 C22 -141 132 -87 130 -155 C129 -206 37 -201 57 -149 C66 -128 99 -136 90 -157 C88 -163 77 -162 78 -156','#84b4fc',3);
        ink('M42 -111 Q149 -87 169 -19 Q179 23 139 22','#477dd1',2);
        leaf(26,-93,-1.15,66);leaf(93,-111,-.34,80);
        leaf(102,-109,.78,83);leaf(54,-107,.51,79);
        leaf(135,-84,.42,77);leaf(162,-50,-.35,64);
        leaf(130,-174,.05,53);leaf(127,-179,-1.93,44);
        leaf(42,-189,-.95,48);leaf(146,-54,1.8,47);
        for(let k=0;k<9;k++)dot(20+12*k,-77+4*k,3.6-k*.28,'#92baf0');
        dot(81,-155,5,'#e1f3ff');g.restore();
      }
      leaf(0,-79,-PI/2,92);
      rose(0,-204,36);rose(256,256,75);
      for(let j=0;j<8;j++)dot(186+j*8,-145-j*3,2.7,'#7297da');
    });
    rose(0,0,79);
    return plate;
  }

  // Cut the entire repeat into small samples, retaining the same image
  // coordinates for each sample as the surface ripples.
  let aspect=1,glaze,grid=[],scale=1,film;
  function prepare(){
    if(!glaze)glaze=porcelain();
    const size=side*2, w=(cols*2+1)*size,h=(rows*2+1)*size;
    film=document.createElement('canvas');film.width=w;film.height=h;
    const g=film.getContext('2d'), tile=size*26;
    const ox=(w/2-13*size)%tile-tile,oy=(h/2-13*size)%tile-tile;
    for(let y=oy;y<h;y+=tile)
      for(let x=ox;x<w;x+=tile)g.drawImage(glaze,x,y,tile,tile);
    scale=Math.min(W*.88,H*.94);
    aspect=Math.min(1.34,W/scale*1.05);porcelainPrints.clear();
    grid=[];
    for(let j=-rows;j<=rows;j++)for(let i=-cols;i<=cols;i++){
      const x=i*side/scale/aspect,y=j*side/scale,a=Math.atan2(y,x),r=Math.hypot(x,y);
      grid.push({i,j,x,y,r,a,sx:(i+cols)*size,sy:(j+rows)*size,
        border:r-.393-.038*cos(8*a)-.016*cos(4*a)});
    }
  }
  const {sin,cos,PI,abs}=Math;
  const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
  function draw(now){
    raf=0;
    if(!visible||!inverted||!W||!H)return;
    if(!paused&&now-last<32){queue();return}
    if(!paused)clock+=Math.min(65,now-last)*.00085;
    last=now;
    const p=reduced.matches?current:scroll, t=clock+p*PI;
    const unit=side*8.46/H, start=Math.floor(p), u=p-start;
    const prints=[printFor(start),start<7&&u>.04?printFor(start+1):null];
    const front=x=>sin(6*x-1.55*t+px*.5);
    const chars=$('#verse').children;
    for(let k=0;k<chars.length;k++){
      const b=front((k/Math.max(1,chars.length-1)-.5)*.92);
      chars[k].style.transform='translateY('+(b*.16)+'em) rotateX('+(b*11)+'deg)';
    }
    ctx.fillStyle='#050a16';ctx.fillRect(0,0,W,H);
    rot.set(.016*sin(t)+py*.06,.02*cos(t*.7)+px*.075,0);
    for(const cell of grid){
      const {i,j,x,y,r,a,border,sx,sy}=cell;
      const wave=front(x+abs(y)*.72)*.58+.42*cos(13*r-1.24*t+cos(4*a)*.6);
      const seam=border+.018*wave;
      const cut=smooth((u-.29-x*.4-.04*wave)/.42);
      const fade=4*cut*(1-cut);
      const swell=wave*(.27+.48*Math.exp(-abs(seam)*10));
      v.set(i*unit,-j*unit,swell*.42).applyEuler(rot);
      const depth=v.z;
      v.project(camera);
      const X=(v.x+1)*W/2,Y=(1-v.y)*H/2+side*swell*.88;
      if(X< -side||X>W+side||Y< -side||Y>H+side)continue;
      const width=side*12/(12-depth)*(.972-.05*wave*wave);
      const height=width*(1-.48*fade-.065*abs(wave));
      const left=X-width/2,top=Y-height/2;
      const photo=smooth(-seam*23+.5);
      if(photo<1||fade>.05){
        ctx.globalAlpha=.83+.15*wave;
        ctx.drawImage(film,sx,sy,side*2,side*2,left,top,width,height);
      }
      if(photo>0){
        const im=prints[+(cut>.5)];
        if(im){
          const crop=im.width;
          const f=side/scale*crop,fw=f/aspect;
          ctx.globalAlpha=photo*(1-fade*.94);
          ctx.drawImage(im,(crop-fw)/2+x*crop,(crop-f)/2+y*crop,fw,f,left,top,width,height);
        }
      }
      if(abs(seam)<.012||abs(seam-.044)<.006){
        ctx.globalAlpha=.69+.28*wave;ctx.fillStyle='#d4eaff';
        ctx.fillRect(left,top,width,height);
      }
    }
    ctx.globalAlpha=1;
    if(!paused)queue();
  }
  art.onpointermove=e=>{
    if(paused||e.pointerType==='touch')return;
    const b=art.getBoundingClientRect();px=(e.clientX-b.left)/W-.5;py=(e.clientY-b.top)/H-.5;
  };
  art.onpointerleave=()=>{px=py=0};
  $('#hold').onclick=()=>{paused=!paused;labels();queue()};
  function show(toggle){
    const target=inverted?Math.max(current,0):Number($('#ti-n').textContent)-1;
    if(toggle)inverted=!inverted;
    expand(false);root.classList.toggle('inverse',inverted);
    reverse.hidden=!inverted;$('#obra').hidden=inverted;
    if(toggle){
      history.replaceState(null,'',location.pathname+location.search);
      const section=inverted?reverse:$('#obra');
      const progress=inverted?target/7.45:(target+.65)/7.85;
      const delta=section.offsetHeight-section.firstElementChild.offsetHeight;
      scrollTo({top:target>0?progress*delta:0,behavior:'instant'});
      $('#mode').focus({preventScroll:true});
    }
    labels();window.dispatchEvent(new Event('resize'));
  }
  $('#mode').onclick=$('#return').onclick=$('#switch').onclick=()=>show(true);
  addEventListener('scroll',position,{passive:true});
  addEventListener('resize',resize);
  new MutationObserver(position).observe($('#case'),{attributes:true,attributeFilter:['hidden']});
  show(false);
})();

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
    $('.lang button').focus();
    if(!reduced.matches) $('.lang').animate([{background:'#ff5025',color:'black'},{background:'transparent'}],1100);
  };
  $('.lang').addEventListener('click',e=>{
    if(!e.target.matches('button'))return;
    chinese=e.target.id==='zh'&&!chinese;
    try{localStorage.setItem('lg-board',chinese?'zh':'')}catch{}
    line=0; labels();
  });
  function labels(){
    greet();
    $('#visits').textContent=tr('visitas locais ','local visits ')+String(count).padStart(6,'0');
    $('#switch').textContent=inverted?tr('Voltar ao portfólio','Back to portfolio'):tr('Entrar no avesso','Enter the reverse');
    $('#return').textContent=tr('Portfólio','Portfolio');
    $('#hold').textContent=paused?tr('Animar','Play'):tr('Pausar','Pause');
    $('#note').textContent=tr('Role para explorar','Scroll to explore');
    if(current>=0)caption(current);
  }
  const slots=[3,1,4,1,0,2,0,0];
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
    side=Math.max(29,Math.min(W,H)/14,W/34);
    cols=Math.ceil(W/side/2)+2; rows=Math.ceil(H/side/2)+2;
    position();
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
  const {sin,cos,PI,abs}=Math;
  function draw(now){
    raf=0;
    if(!visible||!inverted||!W||!H)return;
    if(!paused&&now-last<32){queue();return}
    if(!paused)clock+=Math.min(65,now-last)*.00045;
    last=now;
    const phase=(reduced.matches?current:scroll)*PI, t=clock+phase;
    const im=photos[current], size=Math.min(W*.82,H*.83), unit=side*8.46/H;
    ctx.fillStyle='#101010';ctx.fillRect(0,0,W,H);
    rot.set(.14*sin(t)+py*.23,.18*cos(t*.7)+px*.28,.065*sin(t*.6));
    const tiles=[];
    for(let j=-rows;j<=rows;j++)for(let i=-cols;i<=cols;i++){
      const x=i*side/size,y=j*side/size,r=Math.hypot(x,y),a=Math.atan2(y,x);
      const m=PI*(3+sin(phase*.5)),n=PI*(6+cos(phase*.7));
      const wave=cos(m*x)*cos(n*y)-cos(n*x)*cos(m*y);
      const level=wave*.64+.46*sin(15*r-t*2+sin(4*a+phase));
      v.set(i*unit,-j*unit,level*1.22).applyEuler(rot);
      const depth=v.z;
      v.project(camera);
      tiles.push({i,j,r,a,level,depth,X:(v.x+1)*W/2,Y:(1-v.y)*H/2});
    }
    tiles.sort((a,b)=>a.depth-b.depth);
    for(const {i,j,r,a,level,depth,X,Y} of tiles){
      const s=side*12/(12-depth)*.965;
      if(X< -s||X>W+s||Y< -s||Y>H+s)continue;
      const hinge=cos(level*1.27+.48*sin(t+r*6));
      ctx.save();ctx.translate(X,Y);ctx.rotate(.12*level+.06*sin(t));
      ctx.scale(1,Math.max(.038,abs(hinge)));
      ctx.beginPath();ctx.rect(-s/2,-s/2,s,s);ctx.clip();
      const pale=abs(level)<.24||hinge<0;
      ctx.fillStyle=pale?'#e7e6df':'#191919';ctx.fill();
      if(r<.435+.055*sin(4*a+t)&&im.naturalWidth){
        const crop=Math.min(im.naturalWidth,im.naturalHeight)*.96;
        const f=side/size*crop;
        ctx.drawImage(im,(im.naturalWidth-f)/2+i*f,(im.naturalHeight-f)/2+j*f,f,f,-s/2,-s/2,s,s);
      }else{
        ctx.strokeStyle=pale?'#141414':'#c1c1bc';
        ctx.lineWidth=s*(.032+.048*abs(level));
        if((i+j)%2)ctx.rotate(PI/2);
        for(let d=0;d<2;d++){
          ctx.rotate(PI);ctx.beginPath();
          ctx.arc(-s/2,-s/2,s*.5,0,PI/2);ctx.stroke();
          ctx.beginPath();ctx.arc(-s/2,-s/2,s*.31,0,PI/2);ctx.stroke();
        }
        if(abs(level)<.16){
          ctx.fillStyle='#111';ctx.font='bold '+s*.42+'px monospace';
          ctx.textAlign='center';ctx.fillText(projects[current].title[abs(i+j)%projects[current].title.length],0,s*.14);
        }
      }
      ctx.restore();
    }
    if(!paused)queue();
  }
  art.onpointermove=e=>{
    if(paused||e.pointerType==='touch')return;
    const b=art.getBoundingClientRect();px=(e.clientX-b.left)/W-.5;py=(e.clientY-b.top)/H-.5;
  };
  art.onpointerleave=()=>{px=py=0};
  $('#hold').onclick=()=>{paused=!paused;labels();queue()};
  function show(toggle){
    if(toggle)inverted=!inverted;
    expand(false);root.classList.toggle('inverse',inverted);
    reverse.hidden=!inverted;$('#obra').hidden=inverted;
    if(toggle){
      history.replaceState(null,'',location.pathname+location.search);
      scrollTo({top:0,behavior:'instant'});
      greeting.focus({preventScroll:true});
    }
    labels();window.dispatchEvent(new Event('resize'));
  }
  $('#return').onclick=$('#switch').onclick=()=>show(true);
  addEventListener('scroll',position,{passive:true});
  addEventListener('resize',resize);
  new MutationObserver(position).observe($('#case'),{attributes:true,attributeFilter:['hidden']});
  show(false);
})();

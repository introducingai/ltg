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
  let count=1;
  try{
    count=Number(localStorage.getItem('lg-visits')||0)+1;
    localStorage.setItem('lg-visits',String(count));

  }catch{}
  let inverted=count%3===2, line=0, paused=reduced.matches, current=-1;
  const tr=(pt,en,zh)=>({pt,en,zh})[root.lang];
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
  const salutations={
    pt:['olá, boa madrugada!','olá, bom dia!','olá, boa tarde!','olá, boa noite!','boa noite!'],
    en:['good night!','hello, good morning!','hello, good afternoon!','hello, good evening!','good night!'],
    zh:['夜深了，你好！','你好，早上好！','你好，下午好！','你好，晚上好！','晚安！']
  };
  const sample=$('.sample'),languages=['pt','en','zh'];
  const selected=()=>root.lang;
  const period=hour=>hour<5?0:hour<12?1:hour<18?2:hour<22?3:4;
  let scrolling=false,stopTimer,cycleTimer,travel=0,previousY=0,lastPaint=0;
  function greet(){
    if(scrolling)return;
    const lang=selected();
    greeting.lang=lang;
    const text=line===0?salutations[lang][period(new Date().getHours())]:words[lang][line%words[lang].length];
    if(greeting.getAttribute('aria-label')!==text)flip(greeting,text);

  }
  function cycle(){
    clearTimeout(cycleTimer);
    cycleTimer=setTimeout(()=>{
      if(!paused&&!document.hidden&&!reduced.matches&&menu.hidden){
        // Local greeting, four conversation starters, then the closing question.
        line=(line+1)%(words[selected()].length+1);
      }
      greet();cycle();
    },4300);
  }
  cycle();
  document.addEventListener('visibilitychange',()=>{if(!document.hidden){line=0;greet();cycle()}});
  function scrollQuestion(){
    const lang=languages[(languages.indexOf(selected())+Math.floor(travel/240))%3];
    if(greeting.lang!==lang||!scrolling){
      greeting.lang=lang;
      flip(greeting,words[lang][0]);
    }
  }
  let cursorX=0,cursorY=0;
  function weave(){
    const width=Math.min(360,Math.ceil(sample.clientWidth/7)+2);
    const glyphs='  .:/+*#%@',phase=scrollY*.016+cursorY*.071;
    const rows=[];
    for(let y=0;y<4;y++){
      let row='';
      for(let x=0;x<width;x++){
        const wave=Math.sin(x*.29+phase+y*.89)*Math.cos(x*.12-phase*.6-y*.75);
        const pulse=Math.exp(-Math.abs(x-cursorX)/8);
        const noise=sin(x*37+y*13+cursorY*.41);
        row+=glyphs[Math.round((wave*(1-pulse)+noise*pulse+1)*.5*(glyphs.length-1))];
      }
      rows.push(row);
    }
    sample.textContent=rows.join('\n');
  }
  function settle(){
    clearTimeout(stopTimer);
    if(!scrolling)return;
    scrolling=false;
    sample.textContent='';
    gate.classList.remove('rolling');
    greet();cycle();
  }
  function animateBoard(delta){
    travel+=Math.min(240,delta);
    const now=performance.now();
    scrollQuestion();
    if(!scrolling||now-lastPaint>48){
      gate.classList.add('rolling');
      weave();lastPaint=now;
    }
    scrolling=true;
    clearTimeout(stopTimer);stopTimer=setTimeout(settle,380);
  }
  addEventListener('scroll',()=>{
    if(menu.hidden||paused||reduced.matches)return;
    animateBoard(Math.abs(scrollY-previousY));previousY=scrollY;
  },{passive:true});
  gate.addEventListener('pointermove',e=>{
    if(menu.hidden||paused||reduced.matches||e.pointerType==='touch')return;
    const dy=e.clientY-cursorY;
    cursorY=e.clientY;
    if(dy<=0)return;
    cursorX=(e.clientX-sample.getBoundingClientRect().left)/7;
    animateBoard(dy*5);
  },{passive:true});
  function expand(open){
    if(open===!menu.hidden)return;
    menu.hidden=!open;
    greeting.setAttribute('aria-expanded',String(open));
    $('#bar').classList.toggle('expanded',open);
    if(open){
      previousY=scrollY;travel=0;cursorY=0;
    }else{
      settle();cycle();
    }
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
    settle();
    updatePortrait();
    line=0; labels();cycle();
  });
  function labels(){
    $('#mode').setAttribute('aria-checked',String(inverted));
    $('#mode').setAttribute('aria-label',tr('Modo escuro','Dark mode','深色模式'));
    greet();
    const visits=$('#visits'),digits=String(count).padStart(6,'0');
    const name=tr('Visitas','Visits','访问次数');
    visits.setAttribute('aria-label',name+' '+count);
    visits.replaceChildren(name,...Array.from(digits,(d,i)=>{
      const plate=document.createElement('b');
      plate.textContent=d;plate.style.animationDelay=i*65+'ms';return plate;
    }));
    photos.forEach((im,i)=>im.alt=root.lang==='zh'?projects[i].zhTitle:projects[i].title);
    $('#switch').textContent=inverted?tr('Voltar ao portfólio','Back to portfolio','返回作品集'):tr('Entrar no avesso','Enter the reverse','进入另一面');
    $('#return').textContent=tr('Portfólio','Portfolio','作品集');
    $('#hold').textContent=paused?tr('Animar','Play','播放'):tr('Pausar','Pause','暂停');
    $('#note').textContent=tr('Role para explorar','Scroll to explore','向下滚动，探索作品');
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
    $('#piece').textContent=root.lang==='zh'?p.zhTitle:p.title;
    $('#piece').href=art.href='#'+p.slug;
    art.setAttribute('aria-label',$('#piece').textContent);
    $('#movement').textContent=tr('AVESSO','REVERSE','另一面')+'   0'+(i+1)+' / 08';
    flip($('#verse'),tr(...poems[i],ZH.poems[i]));
    photos.forEach((im,j)=>im.parentElement.classList.toggle('selected',i===j));
  }

  const camera=new Space.PerspectiveCamera(39,1,.1,100);
  camera.position.z=12; camera.updateMatrixWorld();
  const v=new Space.Vector3();
  let W,H,scroll=0,px=0,py=0,raf=0,last=0,clock=0,visible=false;
  function resize(){
    if(!inverted)return;
    W=art.clientWidth; H=art.clientHeight;
    if(!W||!H)return;
    const ratio=Math.min(2,devicePixelRatio);
    canvas.width=W*ratio;canvas.height=H*ratio;
    ctx.setTransform(ratio,0,0,ratio,0,0);
    camera.aspect=W/H;camera.updateProjectionMatrix();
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
  // Paint a fourfold azulejo repeat. Lines cross the joints at half a tile.
  const {sin,cos,PI,abs}=Math;
  const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
  function azulejo(){
    const tile=document.createElement('canvas');
    tile.width=tile.height=512;
    const g=tile.getContext('2d');
    g.translate(256,256);
    g.fillStyle='#ede7d6';g.fillRect(-256,-256,512,512);
    function pen(path,c,w=0){
      const line=new Path2D(path);
      if(w){g.lineWidth=w;g.strokeStyle=c;g.stroke(line)}
      else{g.fillStyle=c;g.fill(line)}
    }
    const dark='#132d42',blue='#266183',ochre='#cb8338',cream='#f8f2e8';
    for(let k=0;k<4;k++){
      g.rotate(PI/2);
      pen('M0 -256 H256 V0 Q192 -19 160 -96 Q65 -89 0 -256',dark);
      pen('M25 -256 Q94 -113 162 -119 Q198 -38 256 -23',cream,5);
      pen('M76 -256 Q117 -175 188 -188 Q173 -119 256 -76 L256 -256',blue);
      pen('M158 -256 L256 -158 V-256',cream);
      pen('M197 -256 L256 -197 V-256',ochre);
      pen('M0 -42 C-46 -65 -78 -146 0 -221 C78 -146 46 -65 0 -42',blue);
      pen('M0 -83 Q-37 -123 0 -187 Q37 -123 0 -83',cream);
      pen('M42 -42 Q100 -63 127 -127 Q63 -100 42 -42',dark);
      pen('M0 0 L-59 -59 L0 -41 L59 -59 Z',dark);
      pen('M-256 -254 H256','#091d2b',5);
    }
    pen('M-29 0 L0 -29 L29 0 L0 29 Z',ochre);
    return tile;
  }

  // Individual stones share displaced vertices, like hand-laid calçada.
  function paving(g,w,h,module,ipanema){
    let seed=391;
    const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    const step=module/18;
    const row=y=>Array.from({length:Math.ceil(w/step)+5},(_,i)=>[
      (i-2+(rand()-.5)*.53)*step,(y+(rand()-.5)*.53)*step]);
    let prev=row(-1);
    g.fillStyle='#605e56';g.fillRect(0,0,w,h);
    for(let j=0;j<h/step+2;j++){
      const next=row(j);
      for(let i=1;i<next.length;i++){
        const x=(i-2.5)/18,y=(j-.5)/18;
        // Alternating rows of rounded links with narrow bridges.
        const band=Math.round(y-.22*Math.tanh(2.4*cos(2*PI*x))),dx=abs(x-Math.floor(x)-.5);
        const inset=(dx/.17)**3.2+(abs(y-band+.21)/.22)**3.2<1;

        const link=!!(band%2)!==inset;
        const black=ipanema
          ? link
          : sin(PI*(y*1.36+.37*sin(PI*x)+.047*sin(3*PI*x)))>0;
        const tone=Math.round((black?30:210)+(rand()-.5)*(black?28:41));
        g.fillStyle='rgb('+tone+','+(tone+(black?3:-1))+','+(tone+(black?5:-10))+')';
        g.beginPath();
        for(const [X,Y] of [prev[i-1],prev[i],next[i],next[i-1]])g.lineTo(X,Y);
        g.closePath();g.fill();g.lineWidth=step*.065;g.strokeStyle='#595852';g.stroke();
      }
      prev=next;
    }
  }
  let layers=[],rx,ry,depth,noise=[];
  function prepare(){
    const tile=azulejo(), ratio=Math.min(1.55,devicePixelRatio);
    rx=Math.min(W*.428,H*.69);ry=Math.min(H*.39,W*.35);
    depth=Math.min(rx,ry)*.065;
    const module=Math.max(75,Math.min(W*.25,H*.27,210))*ratio;
    layers=[0,1,2].map(n=>{
      const layer=document.createElement('canvas');
      layer.width=Math.ceil(W*1.2*ratio);layer.height=Math.ceil(H*1.2*ratio);
      const g=layer.getContext('2d'),w=layer.width,h=layer.height;
      if(n)paving(g,w,h,module,n===2);
      else{
        for(let x=w/2-Math.ceil(w/2/module)*module;x<w;x+=module)
          for(let y=h/2-Math.ceil(h/2/module)*module;y<h;y+=module)
            g.drawImage(tile,x,y,module+.4,module+.4);
      }
      return layer;
    });
    // Stable chips along the cut. Only the broad contour breathes.
    noise=Array.from({length:186},(_,i)=>sin(i*72.51)*.012+cos(i*1.85)*.008+(i%9===0?.022:0));
  }
  function aperture(t,p,shrink,points){
    const path=new Path2D();
    noise.forEach((chip,k)=>{
      const a=2*PI*k/noise.length;
      const dist=1+chip+.049*sin(3*a+p*.8)+.043*cos(5*a-t*.43)+.021*sin(11*a+t*.28);
      const x=cos(a),y=sin(a);
      const X=Math.sign(x)*abs(x)**.83*(rx-shrink)*dist,Y=Math.sign(y)*abs(y)**.86*(ry-shrink)*dist;
      path.lineTo(X,Y);points.push([X,Y]);
    });
    path.closePath();return path;
  }
  function wall(t,p){
    // The tide travels through Lisboa, Copacabana and Ipanema.
    const route=[0,1,2,0,1,2,0,1,2], phase=p+.29;
    const index=Math.floor(phase), progress=phase-index;
    const width=W*1.2,height=H*1.2;
    const x=-W*.1+sin(t*.44)*W*.028,y=-H*.1+cos(t*.48)*H*.022;
    ctx.drawImage(layers[route[index]],x,y,width,height);
    ctx.save();ctx.beginPath();ctx.moveTo(W,0);
    const stone=Math.max(4,Math.min(W,H)/68);
    for(let j=0;j<=H+stone;j+=stone){
      const edge=W*(1.14-1.28*progress+.075*sin(7*j/H+t)+.03*cos(14*j/H-t*.5));
      const X=stone*Math.round(edge/stone);
      ctx.lineTo(X,j);ctx.lineTo(X,j+stone);
    }
    ctx.lineTo(W,H+stone);ctx.closePath();ctx.clip();
    ctx.drawImage(layers[route[index+1]],x,y,width,height);ctx.restore();
    const shade=ctx.createRadialGradient(W/2,H/2,0,W/2,H/2,Math.hypot(W,H)*.53);
    shade.addColorStop(0,'rgba(4,11,18,.02)');shade.addColorStop(1,'rgba(4,11,18,.32)');
    ctx.fillStyle=shade;ctx.fillRect(0,0,W,H);
  }
  function draw(now){
    raf=0;
    if(!visible||!inverted||!W||!H)return;
    if(!paused&&now-last<32){queue();return}
    if(!paused)clock+=Math.min(65,now-last)*.00085;
    last=now;
    const p=reduced.matches?current:scroll,t=clock+p*PI;
    const start=Math.floor(p),u=p-start,cut=smooth((u-.34)/.32);
    const chars=$('#verse').children;
    for(let k=0;k<chars.length;k++){
      const b=sin(6*k/chars.length-1.55*t);
      chars[k].style.transform='translateY('+(b*.13)+'em) rotateX('+(b*9)+'deg)';
    }
    wall(t,p);
    ctx.save();ctx.translate(W/2,H*.47);
    // Offset the image plane behind the opening in perspective.
    v.set(px*.55+.13*sin(t*.65),py*.4+.08*cos(t*.5),-1.8).project(camera);
    const dx=v.x*W/2,dy=v.y*H/2;
    const rim=[],cutout=[],outer=aperture(t,p,0,rim);
    ctx.lineJoin='round';ctx.strokeStyle='#eee3cb';ctx.lineWidth=depth*.32;ctx.stroke(outer);
    ctx.clip(outer);
    const lip=ctx.createLinearGradient(0,-ry,0,ry);
    lip.addColorStop(0,'#312920');lip.addColorStop(.52,'#807363');lip.addColorStop(1,'#ddd0b9');
    ctx.fillStyle=lip;ctx.fillRect(-W,-H,W*2,H*2);
    const inner=aperture(t,p,depth,cutout);
    const ox=dx*.24,oy=depth*.35+dy*.24;
    rim.forEach(([x,y],k)=>{
      const j=(k+1)%rim.length;
      ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(...rim[j]);
      ctx.lineTo(cutout[j][0]+ox,cutout[j][1]+oy);
      ctx.lineTo(cutout[k][0]+ox,cutout[k][1]+oy);ctx.closePath();
      ctx.fillStyle=noise[k]>0?'#25180637':'#ffeed525';ctx.fill();
    });
    ctx.translate(ox,oy);
    ctx.clip(inner);
    ctx.fillStyle='#101010';ctx.fillRect(-W,-H,2*W,2*H);
    function picture(i,alpha){
      const im=photos[i];
      if(!im?.naturalWidth||!alpha)return;
      const fit=Math.max(2.2*rx/im.naturalWidth,2.22*ry/im.naturalHeight);
      const w=im.naturalWidth*fit,h=im.naturalHeight*fit;
      ctx.globalAlpha=alpha;
      ctx.drawImage(im,-w/2+dx*.58,-h/2+dy*.58+([0,.42,.47,.06,0,.18,0,0][i])*(h-2.2*ry),w,h);
      ctx.globalAlpha=1;
    }
    picture(start,1);picture(start+1,cut);
    // Feathered inner shadow follows the same chipped edge as the mortar.
    for(let i=1;i<=9;i++){
      ctx.lineWidth=depth*i*.65;ctx.strokeStyle='rgba(9,7,5,'+(.31/i**.66)+')';ctx.stroke(inner);
    }
    ctx.restore();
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
  // The three printed surfaces sit behind the portrait, which is cut away
  // along the lower and right edges without passing through Luiza's face.
  const frame=$('.p-frame'),portrait=frame.querySelector('img');
  const layer=document.createElement('canvas');
  layer.setAttribute('aria-hidden','true');
  frame.prepend(layer);
  let portraitFrame=0;
  function portraitCut(){
    portraitFrame=0;
    const b=frame.getBoundingClientRect();
    if(!b.width||!b.height||b.top>innerHeight||b.bottom<0)return;
    if(!layer.dataset.ready){
      layer.width=640;layer.height=800;
      const g=layer.getContext('2d'),tile=azulejo();
      for(let i=0;i<640;i+=128)for(let j=0;j<800;j+=128)g.drawImage(tile,i,j,128,128);
      for(const [y,ip] of [[420,false],[660,true]]){
        g.save();g.translate(0,y);g.beginPath();g.moveTo(0,800);
        for(let x=0;x<=640;x+=4)g.lineTo(x,30*sin(x/55)-x*.12);
        g.lineTo(640,800);g.clip();g.translate(0,-128);paving(g,640,800-y+128,134,ip);g.restore();
      }
      layer.dataset.ready='1';
    }
    const p=(reduced.matches ? .75:smooth((innerHeight-b.top)/(innerHeight*.78+b.height*.22)));
    const phase=p*3+(inverted?PI:0),edge=['0% 0%'];
    for(let y=0;y<=100;y+=2){
      const inset=y<40?3+3*Math.floor(y/12):12+5*sin(y*.18+phase);
      edge.push((100-p*inset)+'% '+y+'%');
    }
    for(let x=80;x>=0;x-=2){
      const inset=(9+4*Math.tanh(2*sin(x*.23+phase)))*Math.min(1,x/17,(82-x)/17);
      edge.push(x+'% '+(100-p*inset)+'%');
    }
    portrait.style.clipPath='polygon('+edge.join(',')+')';
  }
  function updatePortrait(){
    if(!portraitFrame)portraitFrame=requestAnimationFrame(portraitCut);
  }
  addEventListener('scroll',updatePortrait,{passive:true});
  addEventListener('resize',updatePortrait);
  portrait.addEventListener('load',updatePortrait);
  $('.resume').addEventListener('toggle',updatePortrait);
  if('ResizeObserver' in window)new ResizeObserver(updatePortrait).observe(frame);
  show(false);
})();

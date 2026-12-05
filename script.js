var t=document.getElementById('title');
t.textContent='';
'Алдияр'.split('').forEach(function(c, i){
  var s=document.createElement('span');
  s.textContent=c;
  s.style.animationDelay=(.5+i*.09)+'s';
  t.appendChild(s)
});
var st=document.getElementById('steam');
var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches, sn=rm?0:(window.innerWidth<600?10:22);
for(var i=0;i<sn;i++){
  var e=document.createElement('i');
  e.style.left=Math.random()*100+'%';
  e.style.animationDuration=(6+Math.random()*7)+'s';
  e.style.animationDelay=(-Math.random()*10)+'s';
  st.appendChild(e)
}
var w=['Восточная кухня', 'Китайская кухня', 'Европейская кухня', 'Lounge bar', 'Плов', 'Лагман', 'Бешбармак', 'Манты'];
for(var a=w.length-1;a>0;a--){
  var b=Math.floor(Math.random()*(a+1)), q=w[a];
  w[a]=w[b];
  w[b]=q
}
var h='';
for(var k=0;k<3;k++)w.forEach(function(x){h+='<span>'+x+' ✦</span>'});
document.getElementById('mq').innerHTML=h+h;
var P={
  "Бешбармак": "images/beshbarmak.webp",
  "Манты": "images/manty.webp",
  "Плов": "images/plov.webp",
  "Лагман": "images/lagman.webp"
};
var D=[
  [
    'Бешбармак',
    'Главное блюдо казахского стола. Название значит «пять пальцев»: его по традиции едят руками. Нежное мясо, тонкие пласты теста и наваристый бульон.',
    ['баранина или говядина', 'тесто', 'лук', 'бульон', 'зелень'],
    'Мясо варят несколько часов на медленном огне. В готовом бульоне отваривают пласты теста, выкладывают их на блюдо, сверху кладут нарезанное мясо и лук, ошпаренный бульоном.'
  ],
  [
    'Манты',
    'Сочные паровые пельмени с рубленым мясом и луком. Тесто тонкое, а внутри много ароматного сока.',
    ['баранина или говядина', 'лук', 'тесто', 'жир', 'зира', 'чёрный перец'],
    'Мясо рубят ножом вместе с луком и жиром, заворачивают в тесто и готовят на пару в мантышнице около 40 минут. Подают со сметаной или острым соусом.'
  ],
  [
    'Плов',
    'Рассыпчатый рис с мясом, морковью и специями. Золотистый, ароматный, готовится в казане для всей компании.',
    ['рис', 'мясо', 'морковь', 'лук', 'чеснок', 'зира', 'масло'],
    'В раскалённом казане обжаривают мясо с луком, добавляют морковь и специи и томят зирвак. Затем кладут рис, заливают водой и доводят под крышкой на слабом огне.'
  ],
  [
    'Лагман',
    'Густое блюдо с тянутой лапшой и мясным соусом из овощей. Сытное, пряное и яркое по цвету.',
    ['лапша ручной вытяжки', 'говядина', 'перец', 'морковь', 'картофель', 'томаты', 'зелень'],
    'Мясо с овощами тушат в казане до густого соуса. Лапшу вытягивают вручную, отваривают отдельно и подают, поливая горячим соусом.'
  ]
];
var track=document.getElementById('track'), vp=document.getElementById('vp'), dots=document.getElementById('dots'), N=D.length, pos=0, busy=false;
function mk(i, cl){
  var d=D[i], s=document.createElement('article');
  s.className='slide';
  if(cl)s.setAttribute('aria-hidden', 'true');
  s.innerHTML='<div class="card"><img alt="'+d[0]+'" src="'+P[
    d[0]
  ]+'" draggable="false"><div class="tx"><h3>'+d[0]+'</h3><p>'+d[1]+'</p><h4>Ингредиенты</h4><div class="chips">'+d[2].map(function(x){return '<span>'+x+'</span>'}).join('')+'</div><h4>Как готовим</h4><p>'+d[3]+'</p></div></div>';
  return s
}
track.appendChild(mk(N-1, 1));
D.forEach(function(d, i){
  track.appendChild(mk(i));
  var b=document.createElement('button');
  b.setAttribute('aria-label', d[0]);
  b.onclick=function(){go(i)};
  dots.appendChild(b)
});
track.appendChild(mk(0, 1));
function set(p, anim){
  track.classList.toggle('nt', !anim);
  track.style.transform='translateX('+(-(p+1)*100)+'%)';
  if(!anim)void track.offsetWidth
}
function mark(){
  var c=((pos%N)+N)%N;
  for(var k=0;k<track.children.length;k++)track.children[k].classList.toggle('act', k===pos+1);
  for(k=0;k<N;k++)dots.children[k].setAttribute('aria-current', k===c)
}
function go(p){
  if(busy)return;
  busy=true;
  pos=p;
  set(pos, true);
  mark();
  setTimeout(function(){
    if(pos>=N)pos=0;
    else if(pos<0)pos=N-1;
    set(pos, false);
    mark();
    busy=false
  }, 640)
}
set(0, false);
mark();
document.getElementById('prev').onclick=function(){go(pos-1)};
document.getElementById('next').onclick=function(){go(pos+1)};
vp.addEventListener('keydown', function(e){
  if(e.key==='ArrowRight')go(pos+1);
  if(e.key==='ArrowLeft')go(pos-1)
});
var dn=false, sx=0, dx=0;
vp.addEventListener('pointerdown', function(e){
  if(busy||(e.pointerType==='mouse'&&e.button))return;
  dn=true;
  sx=e.clientX;
  dx=0;
  track.classList.add('nt');
  vp.classList.add('drag');
  try{vp.setPointerCapture(e.pointerId)}catch(_){}
});
vp.addEventListener('pointermove', function(e){
  if(!dn)return;
  dx=e.clientX-sx;
  track.style.transform='translateX(calc('+(-(pos+1)*100)+'% + '+dx+'px))'
});
function up(){
  if(!dn)return;
  dn=false;
  vp.classList.remove('drag');
  var th=Math.min(80, vp.clientWidth*.2), d=dx;
  dx=0;
  if(d<-th)go(pos+1);
  else if(d>th)go(pos-1);
  else set(pos, true)
}
vp.addEventListener('pointerup', up);
vp.addEventListener('pointercancel', up);
var rv=document.querySelectorAll('.rv');
if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(a){
    a.forEach(function(e){
      if(e.isIntersecting){
        e.target.classList.add('on');
        io.unobserve(e.target)
      }
    })
  }, {threshold:.15});
  rv.forEach(function(e){io.observe(e)})
}else{
  rv.forEach(function(e){e.classList.add('on')})
}
    
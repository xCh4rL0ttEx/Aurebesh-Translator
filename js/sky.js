/* draws the planets and stars behind the page */
(function(){
  'use strict';
  var LINE='#3b2c52',PURPLE='#c084fc',LILAC='#c4b5fd',DIM='#6d5a8c';

  /* each ring is [width, height, dashes], each moon is [size, colour, seconds per lap] */
  var planets=[
    {x:1280,y:250,tilt:-16,size:10,glow:14,
      rings:[[110,46],[190,80,'3 6'],[280,118],[380,160,'2 8']],
      moons:[[5,PURPLE,14],[4,LILAC,26],[6,DIM,42],[3,PURPLE,64]]},
    {x:260,y:700,tilt:12,size:7,glow:11,
      rings:[[90,38],[170,71,'3 6'],[260,109]],
      moons:[[5,LILAC,11],[4,PURPLE,23],[6,DIM,38]]}
  ];

  /* dashed lines between stars */
  var lines=[
    '420,60 480,100 560,70 640,120 720,90',
    '1180,830 1250,790 1330,840 1400,800 1480,850',
    '60,330 120,290 190,340 150,410',
    '760,760 830,720 900,770 980,730'
  ];

  /* x, y, size */
  var stars=[
    [420,60,2.2],[480,100,2.6],[560,70,2.6],[640,120,2.2],[720,90,2.2],[1180,830,1.8],[1250,790,1.8],[1330,840,1.8],
    [1400,800,1.4],[1480,850,2.2],[60,330,2.6],[120,290,2.2],[190,340,2.6],[150,410,2.2],[760,760,1.4],[830,720,1.4],
    [900,770,2.6],[980,730,1.8],[683,174,2.2],[828,686,1.8],[118,94,2.6],[1117,116,2.6],[768,616,1.4],[138,539,1.4],
    [459,58,2.2],[196,464,2.2],[876,91,2.2],[512,112,2.6],[1148,454,2.6],[141,866,1.4],[1178,146,1.4],[477,665,2.2],
    [1304,616,2.6],[146,610,1.4],[1219,426,1.4],[121,246,2.2],[115,590,2.6],[292,316,2.2],[878,167,2.6],[1127,140,2.2],
    [1189,335,1.4],[1167,855,2.6],[1416,205,2.2],[231,615,1.8],[1189,674,1.4],[404,401,2.6],[219,580,1.4],[1478,84,1.8],
    [1175,81,2.2],[1287,230,1.8],[1036,716,1.8],[1108,457,2.6]
  ];

  function add(parent,tag,attrs){
    var e=document.createElementNS('http://www.w3.org/2000/svg',tag);
    Object.keys(attrs).forEach(function(k){if(attrs[k]!=null)e.setAttribute(k,attrs[k])});
    return parent.appendChild(e);
  }

  /* one lap around a ring */
  function lap(p,ring){
    var w=ring[0],h=ring[1];
    return 'M'+(p.x-w)+','+p.y+' a'+w+','+h+' 0 1,0 '+w*2+',0 a'+w+','+h+' 0 1,0 -'+w*2+',0';
  }

  var sky=document.createElement('div');
  sky.className='sky';
  sky.setAttribute('aria-hidden','true');
  var svg=add(sky,'svg',{viewBox:'0 0 1600 900',preserveAspectRatio:'xMidYMid slice'});

  planets.forEach(function(p){
    var g=add(svg,'g',{transform:'rotate('+p.tilt+' '+p.x+' '+p.y+')',fill:'none',stroke:LINE,'stroke-width':1});
    p.rings.forEach(function(r){add(g,'ellipse',{cx:p.x,cy:p.y,rx:r[0],ry:r[1],'stroke-dasharray':r[2]})});
    p.moons.forEach(function(m,i){
      var c=add(g,'circle',{r:m[0],fill:m[1],stroke:'none'});
      add(c,'animateMotion',{dur:m[2]+'s',repeatCount:'indefinite',path:lap(p,p.rings[i])});
    });
  });
  planets.forEach(function(p){
    add(svg,'circle',{'class':'halo',cx:p.x,cy:p.y,r:p.glow});
    add(svg,'circle',{cx:p.x,cy:p.y,r:p.size,fill:PURPLE});
  });
  lines.forEach(function(l){add(svg,'polyline',{points:l,fill:'none',stroke:'#4a3866','stroke-width':1,'stroke-dasharray':'4 5'})});
  stars.forEach(function(s,i){
    /* each star twinkles at a different time */
    add(svg,'circle',{'class':'star',cx:s[0],cy:s[1],r:s[2]}).style.animationDelay=(i*.37%3.6).toFixed(1)+'s';
  });

  document.body.prepend(sky);
})();

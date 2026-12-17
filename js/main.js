(function(){
  'use strict';
  function $(id){return document.getElementById(id)}
  function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}

  var A=window.Aurebesh,DATA=window.AUREBESH_LETTERS;
  var SAMPLE='Hello there';

  /* Toast */
  var toastEl=$('toast'),toastT;
  function toast(m){toastEl.textContent=m;toastEl.classList.add('show');clearTimeout(toastT);toastT=setTimeout(function(){toastEl.classList.remove('show')},2600)}

  /* Pages */
  var pages=Array.from(document.querySelectorAll('.page')),links=Array.from(document.querySelectorAll('.site-nav a'));
  function route(){
    var id=location.hash.slice(1);
    if(!pages.some(function(p){return p.id===id}))id='translate';
    pages.forEach(function(p){p.classList.toggle('on',p.id===id)});
    links.forEach(function(a){if(a.hash==='#'+id)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
    window.scrollTo(0,0);
  }
  addEventListener('hashchange',route);
  route();

  /* Translate */
  var input=$('input'),joined=$('joined'),output=$('output'),names=$('names'),tokens=[];
  function draw(box,list,cls){
    box.textContent='';
    list.forEach(function(t){
      var s=el('span',cls,t.text);
      if(t.name)s.title=t.name+' ('+t.text.toUpperCase()+')';
      box.appendChild(s);
    });
  }
  function update(){
    var empty=!input.value.trim();
    tokens=A.split(empty?SAMPLE:input.value,joined.checked);
    draw(output,tokens,empty?'sample':'');
    output.classList.toggle('separate',!joined.checked);
    output.setAttribute('aria-label',empty?'Nothing to translate yet':'Aurebesh for: '+input.value);
    names.textContent=empty?'The name of each letter shows here.':A.names(tokens);
    $('save').disabled=$('copy').disabled=empty;
  }
  input.addEventListener('input',update);
  joined.addEventListener('change',update);
  $('clear').addEventListener('click',function(){input.value='';update();input.focus()});
  $('copy').addEventListener('click',function(){
    if(!navigator.clipboard){toast('Couldn’t copy, select the names instead');return}
    navigator.clipboard.writeText(A.names(tokens)).then(function(){toast('Letter names copied')},function(){toast('Couldn’t copy, select the names instead')});
  });

  /* Save as picture */
  var SIZE=64,FONT=SIZE+'px "Aurebesh AF","Space Grotesk",sans-serif',WIDE=1200,PAD=80;
  function wrap(g,list){
    var lines=[],line=[],w=0,word=[],wordW=0;
    function endWord(){line=line.concat(word);w+=wordW;word=[];wordW=0}
    function endLine(){lines.push(line);line=[];w=0}
    list.forEach(function(t){
      if(t.text==='\n'){endWord();endLine();return}
      var m=g.measureText(t.text).width;
      if(/\s/.test(t.text)){endWord();line.push({text:' ',w:m});w+=m;return}
      if(wordW+m>WIDE-PAD*2)endWord();
      if(w+wordW+m>WIDE-PAD*2&&line.length)endLine();
      word.push({text:t.text,w:m});wordW+=m;
    });
    endWord();endLine();
    return lines;
  }
  function picture(){
    var c=document.createElement('canvas'),g=c.getContext('2d');
    g.font=FONT;
    var lines=wrap(g,tokens),lh=SIZE*1.6;
    c.width=WIDE;c.height=Math.round(PAD*2+lines.length*lh);
    if(c.height>16000)return null;
    g.fillStyle='#0f0b14';g.fillRect(0,0,c.width,c.height);
    for(var i=0;i<c.height/6;i++){
      g.fillStyle='rgba(233,213,255,'+(Math.random()*.4+.08)+')';
      g.beginPath();g.arc(Math.random()*c.width,Math.random()*c.height,Math.random()*1.6+.4,0,7);g.fill();
    }
    g.strokeStyle='rgba(196,181,253,.35)';g.lineWidth=2;
    g.strokeRect(24,24,c.width-48,c.height-48);g.strokeRect(31,31,c.width-62,c.height-62);
    var ink=g.createLinearGradient(PAD,0,c.width-PAD,0);
    ink.addColorStop(0,'#a5b4fc');ink.addColorStop(.5,'#c084fc');ink.addColorStop(1,'#f472b6');
    g.font=FONT;g.textBaseline='middle';g.fillStyle=ink;g.shadowColor='rgba(244,114,182,.45)';g.shadowBlur=24;
    lines.forEach(function(line,n){
      var x=PAD;
      line.forEach(function(t){g.fillText(t.text,x,PAD+lh*(n+.5));x+=t.w});
    });
    return c;
  }
  $('save').addEventListener('click',function(){
    document.fonts.load(FONT,'a').then(function(){
      var c=picture();
      if(!c){toast('That’s too long for one picture');return}
      c.toBlob(function(b){
        if(!b){toast('Couldn’t make the picture');return}
        var a=el('a');a.href=URL.createObjectURL(b);a.download='aurebesh.png';
        document.body.appendChild(a);a.click();a.remove();
        setTimeout(function(){URL.revokeObjectURL(a.href)},10000);
        toast('Picture saved');
      });
    }).catch(function(){toast('Couldn’t make the picture')});
  });

  /* Alphabet and keys */
  function tile(tag,text,name,showText){
    var t=el(tag,'tile');
    t.appendChild(el('span','aurebesh',text)).setAttribute('aria-hidden','true');
    if(showText)t.appendChild(el('b',null,text.toUpperCase()));
    if(name)t.appendChild(el('small',null,name));
    return t;
  }
  function each(list,box){Object.keys(list).forEach(function(k){$(box).appendChild(tile('div',k,list[k],true))})}
  each(DATA.letters,'letters');
  each(DATA.joined,'pairs');
  '0123456789'.split('').forEach(function(n){$('numbers').appendChild(tile('div',n,'',true))});

  /* Read */
  var typed=[];
  function showRead(){
    var text=typed.map(function(t){return t.text}).join('');
    $('english').textContent=typed.length?text:'Tap a symbol to start.';
    $('english').classList.toggle('empty',!typed.length);
    draw($('spelled'),typed,'');
    $('back').disabled=$('reset').disabled=!typed.length;
  }
  function press(text,name){typed.push({text:text,name:name});showRead()}
  [DATA.letters,DATA.joined].forEach(function(list){
    Object.keys(list).forEach(function(k){
      var b=tile('button',k,list[k],false);b.type='button';
      b.setAttribute('aria-label',list[k]+', '+k.toUpperCase());
      b.addEventListener('click',function(){press(k,list[k])});
      $('keys').appendChild(b);
    });
  });
  '0123456789'.split('').forEach(function(n){
    var b=tile('button',n,'',false);b.type='button';b.setAttribute('aria-label',n);
    b.addEventListener('click',function(){press(n,'')});
    $('keys').appendChild(b);
  });
  $('space').addEventListener('click',function(){press(' ','')});
  $('back').addEventListener('click',function(){typed.pop();showRead()});
  $('reset').addEventListener('click',function(){typed=[];showRead()});

  /* Install button and offline copy */
  var installer=null,installBtn=$('install');
  addEventListener('beforeinstallprompt',function(e){e.preventDefault();installer=e;installBtn.hidden=false});
  addEventListener('appinstalled',function(){installBtn.hidden=true;toast('Installed')});
  installBtn.addEventListener('click',function(){if(installer){installer.prompt();installer=null;installBtn.hidden=true}});
  if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(function(){});

  update();showRead();
})();

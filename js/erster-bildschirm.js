/* Unterseiten am Handy und Tablet: Bild und Text stehen auf dem ersten Bildschirm ganz da, der Rest beginnt darunter */
(function(){
 var h=document.querySelector('.sp-hero');if(!h)return;
 var b=h.querySelector('.sp-media .fr'),c=h.querySelector('.sp-cta'),t=[['--l',h.querySelector('.lead')],['--f',h.querySelector('.sp-facts')],['--c',h.classList.contains('mit')&&h.querySelector('.crumbs')]],w=0;
 var bb=document.querySelector('main.blog .bl-hero,main.blog .bl-img'),karte=bb&&(bb.closest('.bl-card')||bb);
 function hoehe(v){var p=document.createElement('div');p.style.cssText='position:absolute;visibility:hidden;width:1px;height:100vh;height:100'+v;document.body.appendChild(p);var x=p.offsetHeight;p.remove();return x}
 function oben(e){return e.getBoundingClientRect().top+window.pageYOffset}
 function unten(e){return oben(e)+e.offsetHeight}
 function ordnen(){
  w=innerWidth;['--bild','--l','--f','--c'].forEach(function(v){h.style.removeProperty(v)});if(bb)bb.style.cssText='';
  if(w>1080)return;
  var s=hoehe('svh'),l=hoehe('lvh');
  if(b&&w<=760){
   var lead=t[0][1],min=w<480?290:400,frei=s-18-(unten(lead)-unten(b))-oben(b);
   if(frei<min)frei=s-26-(unten(c)-unten(b))-oben(b);
   h.style.setProperty('--bild',Math.min(Math.max(frei,220),b.offsetWidth*(b.classList.contains('quad')?.974:1.25))+'px');
  }
  t.forEach(function(x){if(!x[1])return;var y=oben(x[1]);if(y+x[1].offsetHeight>s-8&&y<l+20)h.style.setProperty(x[0],parseFloat(getComputedStyle(x[1]).marginTop)+l+24-y+'px')});
  if(bb){
   var voll=bb.offsetWidth,vh=bb.offsetHeight,platz=s-18-oben(bb),f=w<=760?platz-(unten(karte)-unten(bb)):platz;if(f<190)f=platz;
   if(f>=140&&(w<=760||f<vh))bb.style.cssText='aspect-ratio:auto;max-height:none;height:'+Math.min(f,voll*1.25)+'px'+(w>760&&bb.classList.contains('bl-hero')?';width:'+Math.min(voll,f*Math.max(voll/vh,1.1))+'px;margin-left:auto;margin-right:auto':'');
  }
 }
 ordnen();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(ordnen);
 addEventListener('resize',function(){if(innerWidth!==w)ordnen()});
})();

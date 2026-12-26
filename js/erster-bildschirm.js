/* Unterseiten am Handy und Tablet: Bild und Text stehen auf dem ersten Bildschirm ganz da, der Rest blendet sich beim Scrollen ein */
(function(){
 var h=document.querySelector('.sp-hero');if(!h)return;
 var b=h.querySelector('.sp-media .fr'),c=h.querySelector('.sp-cta'),t=[['--l',h.querySelector('.lead')],['--f',h.querySelector('.sp-facts')],['--c',h.classList.contains('mit')&&h.querySelector('.crumbs')]],w=0,auf=0;
 var bb=document.querySelector('main.blog .bl-hero,main.blog .bl-img'),karte=bb&&(bb.closest('.bl-card')||bb);
 function hoehe(v){var p=document.createElement('div');p.style.cssText='position:absolute;visibility:hidden;width:1px;height:100vh;height:100'+v;document.body.appendChild(p);var x=p.offsetHeight;p.remove();return x}
 /* iPhone: unter der schwebenden Safari-Leiste ist noch ein Stück Seite zu sehen */
 function ende(l){var S=window.screen;return innerWidth<=760&&Math.abs(S.width-innerWidth)<3?Math.max(l+24,S.height-(S.height>=780?46:10)):l+24}
 function zeig(){if(window.pageYOffset<7)return;removeEventListener('scroll',zeig);auf=1;document.querySelectorAll('.spaet').forEach(function(e){e.classList.add('spaet-da');e.classList.remove('spaet')})}
 function spaeter(e,ja){e.classList.toggle('spaet',!!ja&&!auf)}
 function oben(e){return e.getBoundingClientRect().top+window.pageYOffset}
 function unten(e){return oben(e)+e.offsetHeight}
 function ordnen(){
  w=innerWidth;['--bild','--p','--voll'].forEach(function(v){h.style.removeProperty(v)});if(bb)bb.style.cssText='';
  if(w>1080){t.forEach(function(x){if(x[1])spaeter(x[1])});return}
  var s=hoehe('svh'),l=hoehe('lvh'),u=ende(l);h.style.setProperty('--voll',u-(l+24>=u?24:0)+'px');
  if(b&&w<=760){
   var lead=t[0][1],min=w<480?230:400,frei=s-18-(unten(lead)-unten(b))-oben(b);
   if(frei<min)frei=s-26-(unten(c)-unten(b))-oben(b);
   h.style.setProperty('--bild',Math.min(Math.max(frei,180),b.offsetWidth*(b.classList.contains('quad')?1.06:1.25))+'px');
  }
  if(w<=760&&!document.querySelector('main.blog')){
   var letzte=b?t[0][1]:(t[1][1]||c),luft=letzte?s-16-unten(letzte):0;
   if(luft>0)h.style.setProperty('--p',Math.min(luft/(b?3:4),b?24:40)+'px');
  }
  t.forEach(function(x){if(!x[1])return;var y=oben(x[1]);spaeter(x[1],(b&&w<=760&&x[0]!=='--l'||y+x[1].offsetHeight>s-8)&&y<u)});
  if(bb){
   var voll=bb.offsetWidth,vh=bb.offsetHeight,platz=s-18-oben(bb),f=w<=760?platz-(unten(karte)-unten(bb)):platz;if(f<190)f=platz;
   if(f>=140&&(w<=760||f<vh))bb.style.cssText='aspect-ratio:auto;max-height:none;height:'+Math.min(f,voll*1.25)+'px'+(w>760&&bb.classList.contains('bl-hero')?';width:'+Math.min(voll,f*Math.max(voll/vh,1.1))+'px;margin-left:auto;margin-right:auto':'');
  }
 }
 ordnen();addEventListener('scroll',zeig,{passive:true});zeig();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(ordnen);
 addEventListener('resize',function(){if(innerWidth!==w)ordnen()});
})();

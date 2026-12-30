/* Sleep First — site-wide dark mode. Hosted; referenced per page (or site) via <script src>. */
(function(){
  var path=(location.pathname||'').toLowerCase().replace(/\/$/,'')||'/';
  if(/cart|checkout|order|payment|login|booking|calendar/.test(path)) return;
  if(path==='/' || path==='/home') return;           /* homepage themed at page level */
  if(document.getElementById('sf-dark-style')) return; /* idempotent */

  var DEEP='#0f1830', CARD='#17224a';
  var css=''
   + 'html.sf-dark, html.sf-dark body{ background:#0f1830 !important; }'
   + 'html.sf-dark .bgCover{ box-shadow:inset 0 0 0 2000px rgba(13,20,42,.82) !important; }'
   + 'html.sf-dark .c-section :is(.c-heading,.c-text,h1,h2,h3,h4,h5,h6,p,li,blockquote,label){ color:#e8eef9 !important; }'
   + 'html.sf-dark .c-section :is(.c-heading,.c-text) :is(span,strong,b,em,font){ color:inherit !important; }'
   + 'html.sf-dark .c-section a:not([class*="button"]):not([class*="btn"]):not(.cbutton){ color:#e8eef9 !important; }'
   + 'html.sf-dark [data-sfd-white] :is(.c-heading,.c-text,h1,h2,h3,h4,h5,h6,p,li,blockquote,label,a,span,strong,b,em,font){ color:#15203f !important; }'
   + 'html.sf-dark #section-TVzfTBgGGa, html.sf-dark #section-E5W-LAL8iG{ background-color:#0f1830 !important; border-top:1px solid rgba(120,150,220,.14) !important; }'
   + 'html.sf-dark #section-TVzfTBgGGa a, html.sf-dark #section-E5W-LAL8iG a{ color:#aeb9d6 !important; }'
   + 'html.sf-dark #section-TVzfTBgGGa a:hover, html.sf-dark #section-E5W-LAL8iG a:hover{ color:#fff !important; }'
   + 'html.sf-dark #button-Ztn1h2S_5z_btn, html.sf-dark #button-Ztn1h2S_5z_btn *{ color:#1d295a !important; }'
   + 'html.sf-dark .blog-column-container{ background-color:#17224a !important; border:1px solid rgba(120,150,220,.18) !important; border-radius:14px !important; overflow:hidden !important; }'
   + 'html.sf-dark .blog-item-description, html.sf-dark .compact-more-button, html.sf-dark .blog-item-category{ display:none !important; }';
  var st=document.createElement('style'); st.id='sf-dark-style'; st.textContent=css;
  (document.head||document.documentElement).appendChild(st);

  function rgb(bg){ var m=bg&&bg.match(/[\d.]+/g); if(!m) return null; var r=+m[0],g=+m[1],b=+m[2],a=(m[3]!==undefined?+m[3]:1); return {a:a,L:(0.2126*r+0.7152*g+0.0722*b)/255}; }
  function isCard(el){ var cs=getComputedStyle(el); return cs.borderRadius!=='0px' || cs.boxShadow!=='none'; }
  function apply(){
    document.documentElement.classList.add('sf-dark');
    var secs=document.querySelectorAll('.c-section');
    for(var i=0;i<secs.length;i++){ var s=secs[i]; if(s.getAttribute('data-sfd'))continue; var cs=getComputedStyle(s);
      if(cs.backgroundImage!=='none' && cs.backgroundImage.indexOf('url')>-1){ s.setAttribute('data-sfd','1'); continue; }
      var c=rgb(cs.backgroundColor); if(c && c.a>=0.5 && c.L>0.55){ s.style.setProperty('background-color',DEEP,'important'); s.setAttribute('data-sfd','1'); } }
    var rows=document.querySelectorAll('.c-row, .c-column');
    for(var j=0;j<rows.length;j++){ var e=rows[j]; if(e.getAttribute('data-sfd'))continue; var ec=getComputedStyle(e);
      if(ec.backgroundImage!=='none' && ec.backgroundImage.indexOf('url')>-1) continue;
      var cc=rgb(ec.backgroundColor); var light=cc&&cc.a>=0.5&&cc.L>0.6; var styled=isCard(e); var media=e.querySelector('img, svg');
      if(!styled && !light) continue;
      if(media){ e.style.setProperty('background-color','#ffffff','important'); e.style.setProperty('border','1px solid rgba(20,30,60,.08)','important'); if(ec.borderRadius==='0px') e.style.setProperty('border-radius','14px','important'); e.setAttribute('data-sfd','1'); e.setAttribute('data-sfd-white','1'); }
      else { e.style.setProperty('background-color',CARD,'important'); e.setAttribute('data-sfd','1'); } }
  }
  function run(){ try{ apply(); }catch(e){} }
  if(document.readyState!=='loading') run(); else document.addEventListener('DOMContentLoaded',run);
  window.addEventListener('load',run);
  [400,1000,2000,3500].forEach(function(d){ setTimeout(run,d); });
  var seen=0, obs=new MutationObserver(function(){ var n=document.querySelectorAll('.c-section').length; if(n!==seen){ seen=n; run(); } });
  obs.observe(document.documentElement,{childList:true,subtree:true});
  setTimeout(function(){ obs.disconnect(); }, 9000);
})();

/* ============ DÉMARRAGE ============ */
{
  const vol=$('#vol');vol.value=Player.vol;vol.oninput=()=>Player.setVol(+vol.value);
  $('.vol').insertAdjacentHTML('afterbegin',I.vol);
  $('.nojs')?.remove();paintLevel();initCursor();Analytics.init();
  if(PATH_MODE){
    /* anciens liens en # : on bascule vers la vraie adresse */
    const lh=decodeURIComponent(location.hash.slice(1));if(lh&&!document.getElementById(lh))history.replaceState(null,'',href(lh));
    linkify(document.querySelector('.top'));linkify(document.querySelector('.site-foot'));
    addEventListener('popstate',render);
    document.addEventListener('click',e=>{if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
      const a=e.target.closest('a[href]');if(!a||a.target||a.hasAttribute('download'))return;
      const raw=a.getAttribute('href');let r;
      if(raw.startsWith('#'))r=raw.slice(1);
      else if(a.origin===location.origin&&a.pathname.startsWith(BASE))r=pathToRoute(decodeURIComponent(a.pathname).slice(BASE.length))+a.search;
      else return;
      e.preventDefault();if(r===curRoute()){scrollForRoute(routeBare(r),true);return}navTo(r)});
  }else{addEventListener('hashchange',render);
    /* même rubrique recliquée : on y retourne au lieu de ne rien faire */
    document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const r=decodeURIComponent(a.getAttribute('href').slice(1));if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();if(r===curRoute())scrollForRoute(routeBare(r),true);else navTo(r)})}
  render();
}

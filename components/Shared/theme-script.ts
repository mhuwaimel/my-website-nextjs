// Applied before hydration so theme never flash on first paint.
export const noFlashScript = `
(function(){try{
  var t=localStorage.getItem('pref-theme');
  var html=document.documentElement;
  if(t==='dark'){html.classList.add('dark');html.setAttribute('data-theme','dark');}
  else if(t==='light'){html.setAttribute('data-theme','light');}
}catch(e){}})();
`;

(function(){
  var k='rawaq-theme',t=null;
  try{t=localStorage.getItem(k)}catch(e){}
  var dark=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.classList.toggle('dark',dark);
  document.documentElement.style.colorScheme=dark?'dark':'light';
})();

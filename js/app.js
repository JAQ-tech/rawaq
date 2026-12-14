(function(){
  var D=window.RAWAQ,I=window.RAWAQ_ICONS;
  var state={school:D.schools[0].id,cat:'all',q:''};
  var $=function(s){return document.querySelector(s)};
  var grid=$('#sections'),empty=$('#empty'),count=$('#count');

  function norm(s){
    return String(s||'').toLowerCase()
      .replace(/[\u064B-\u065F\u0670\u0640]/g,'')
      .replace(/[\u0622\u0623\u0625\u0671]/g,'\u0627')
      .replace(/\u0649/g,'\u064A').replace(/\u0629/g,'\u0647')
      .replace(/\s+/g,' ').trim();
  }
  function svg(key,cls){
    return '<svg class="'+(cls||'h-7 w-7')+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(I[key]||'')+'</svg>';
  }
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function school(){return D.schools.filter(function(s){return s.id===state.school})[0]}
  function nAr(n){return n===1?'تطبيق واحد':n===2?'تطبيقان':n+(n>10?' تطبيقاً':' تطبيقات')}

  function card(a,cat,i){
    var soon=a.status==='soon';
    var chip=soon?'<span class="chip c-chip chip-soon"><span class="h-1.5 w-1.5 rounded-full bg-gold-500"></span>قريباً</span>':'<span class="chip c-chip chip-on"><span class="h-1.5 w-1.5 rounded-full bg-brand-500"></span>متاح</span>';
    var tag=a.tag?'<span class="rounded-md bg-slate-100 px-1.5 py-0.5 text-[11px] font-bold text-slate-600 dark:bg-white/10 dark:text-slate-300" dir="ltr">'+esc(a.tag)+'</span>':'';
    var foot=soon
      ?'<span class="c-foot flex items-center gap-1.5 text-sm font-bold text-slate-400 dark:text-slate-500">'+svg('clock','h-4 w-4')+'سيُتاح قريباً</span>'
      :'<span class="c-foot flex items-center gap-1.5 text-sm font-bold text-brand-700 dark:text-brand-300">فتح التطبيق<span class="transition group-hover:-translate-x-1">'+svg('arrow','h-4 w-4')+'</span></span>';
    var by=(a.by||'').trim();
    var credit=by?'<span class="c-credit flex shrink-0 flex-col items-end text-left leading-tight"><span class="c-credit-l whitespace-nowrap text-[10px] font-medium text-slate-400 dark:text-slate-400">برمجة وتصميم</span><span class="c-credit-n whitespace-nowrap text-[11px] font-semibold text-gold-600 dark:text-gold-300">'+esc(by)+'</span></span>':'';
    foot='<span class="c-footrow mt-auto flex items-end justify-between gap-1.5 pt-1">'+foot+credit+'</span>';
    var inner='<div class="c-head flex items-start gap-3">'
      +'<span class="tile c-tile bg-gradient-to-br '+cat.tone+(soon?' opacity-60':'')+'">'+svg(a.icon,'c-ico h-7 w-7')+'</span>'
      +'<div class="min-w-0 flex-1"><div class="flex flex-wrap items-center gap-x-2 gap-y-1"><h3 class="c-title text-lg font-extrabold leading-tight text-brand-900 dark:text-white">'+esc(a.name)+'</h3>'+tag+'</div>'
      +'<div class="mt-1.5">'+chip+'</div></div></div>'
      +'<p class="c-desc text-sm leading-7 text-slate-600 dark:text-slate-300">'+esc(a.desc)+'</p>'
      +'<p class="c-aud text-xs font-medium text-slate-500 dark:text-slate-400">'+esc(a.aud)+'</p>'+foot;
    var st=' style="--i:'+i+'"';
    if(soon)return '<div class="app-card" aria-disabled="true"'+st+'>'+inner+'</div>';
    return '<a class="app-card group" href="'+esc(a.url)+'"'+st+' aria-label="فتح تطبيق '+esc(a.name)+'">'+inner+'</a>';
  }

  function render(){
    var s=school(),q=norm(state.q),n=0,i=0,html='';
    D.categories.forEach(function(c){
      if(state.cat!=='all'&&state.cat!==c.id)return;
      var list=s.apps.filter(function(a){
        if(a.cat!==c.id)return false;
        if(!q)return true;
        return norm([a.name,a.desc,a.aud,a.tag,c.name].join(' ')).indexOf(q)>-1;
      });
      if(!list.length)return;
      n+=list.length;
      html+='<section class="mt-10" aria-labelledby="h-'+c.id+'"><div class="mb-4 flex items-end justify-between gap-3 border-b border-brand-900/10 pb-3 dark:border-white/10"><div><h2 id="h-'+c.id+'" class="text-xl font-extrabold text-brand-900 sm:text-2xl dark:text-white">'+esc(c.name)+'</h2><p class="mt-0.5 text-sm text-slate-500 dark:text-slate-400">'+esc(c.hint)+'</p></div><span class="shrink-0 rounded-full bg-brand-100 px-3 py-1 text-xs font-bold text-brand-800 dark:bg-brand-900/70 dark:text-brand-200">'+nAr(list.length)+'</span></div>'
        +'<div class="grid grid-cols-2 gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3">'+list.map(function(a){return card(a,c,i++)}).join('')+'</div></section>';
    });
    grid.innerHTML=html;
    empty.classList.toggle('hidden',n>0);
    count.textContent=nAr(n);
  }

  function chips(){
    var box=$('#cats');
    var all=[{id:'all',name:'الكل'}].concat(D.categories);
    box.innerHTML=all.map(function(c){return '<button type="button" class="pill" data-cat="'+c.id+'" aria-pressed="'+(c.id===state.cat)+'">'+esc(c.name)+'</button>'}).join('');
    box.addEventListener('click',function(e){
      var b=e.target.closest('button');if(!b)return;
      state.cat=b.getAttribute('data-cat');
      Array.prototype.forEach.call(box.children,function(x){x.setAttribute('aria-pressed',x===b)});
      render();
    });
  }

  function stats(){
    var s=school();
    $('#stat-apps').textContent=s.apps.length;
    $('#stat-live').textContent=s.apps.filter(function(a){return a.status!=='soon'}).length;
    $('#stat-cats').textContent=D.categories.length;
    $('#school-name').textContent=s.name;
    
    var pe=$('#school-principal');
    if(pe){pe.classList.toggle('hidden',!s.principal);$('#principal-name').textContent=s.principal||''}
  }

  function schools(){
    if(D.schools.length<2)return;
    var sel=$('#school-pick');sel.classList.remove('hidden');
    sel.innerHTML=D.schools.map(function(s){return '<option value="'+esc(s.id)+'">'+esc(s.name)+'</option>'}).join('');
    sel.addEventListener('change',function(){state.school=sel.value;stats();render()});
  }

  var input=$('#search'),clear=$('#clear'),timer;
  input.addEventListener('input',function(){
    clearTimeout(timer);
    timer=setTimeout(function(){state.q=input.value;clear.classList.toggle('hidden',!input.value);render()},80);
  });
  clear.addEventListener('click',function(){input.value='';state.q='';clear.classList.add('hidden');input.focus();render()});
  document.addEventListener('keydown',function(e){
    if(e.key==='/'&&document.activeElement!==input){e.preventDefault();input.focus()}
    if(e.key==='Escape'&&document.activeElement===input&&input.value){clear.click()}
  });

  var tb=$('#theme');
  function icon(){var d=document.documentElement.classList.contains('dark');tb.innerHTML=svg(d?'sun':'moon','h-5 w-5');tb.setAttribute('aria-label',d?'الوضع الفاتح':'الوضع الداكن')}
  tb.addEventListener('click',function(){
    var d=!document.documentElement.classList.contains('dark');
    document.documentElement.classList.toggle('dark',d);
    document.documentElement.style.colorScheme=d?'dark':'light';
    try{localStorage.setItem('rawaq-theme',d?'dark':'light')}catch(e){}
    icon();
  });
  $('#s-ico').innerHTML=svg('search','h-5 w-5');
  icon();chips();schools();stats();render();
  if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})})}
})();

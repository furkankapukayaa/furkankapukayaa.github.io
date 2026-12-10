(function () {
  'use strict';
  var form = document.getElementById('archive-search');
  if (!form) return;
  // Keep the mobile archive near the top; disclosure sections remain user-expandable.
  var compact = window.matchMedia('(max-width: 760px)');
  function adapt(){document.querySelectorAll('.blog-sidebar details').forEach(function(d){d.open=!compact.matches;});}
  adapt(); if(compact.addEventListener)compact.addEventListener('change',adapt); else if(compact.addListener)compact.addListener(adapt);
  var input = form.querySelector('input[type=search]'), clear = document.getElementById('archive-clear'), list = document.getElementById('archive-results'), status = document.getElementById('archive-status'), pager = document.getElementById('archive-pager');
  var initial = Array.prototype.slice.call(list.children).map(function (e) { return e.cloneNode(true); });
  var initialStatus = status.textContent, initialPager = pager.innerHTML, catalogue, pending, generation = 0, size = 24;
  var defaultCategory=form.dataset.defaultCategory||'', archiveBase=form.dataset.archiveBase||'', assetBase=form.dataset.assetBase||'../';
  var params = new URLSearchParams(location.search), category = params.get('kategori') || defaultCategory, current = Math.max(1, parseInt(params.get('sayfa'), 10) || 1);
  var norm = function (s) { return String(s || '').replace(/İ/g,'i').replace(/I/g,'ı').toLowerCase().replace(/[çğıöşüâîû]/g,function(c){return {'ç':'c','ğ':'g','ı':'i','ö':'o','ş':'s','ü':'u','â':'a','î':'i','û':'u'}[c];}).replace(/[^a-z0-9#.+ ]/g,' ').replace(/\s+/g,' ').trim(); };
  function node(tag, text, cls) { var n = document.createElement(tag); if (text) n.textContent = text; if (cls) n.className = cls; return n; }
  function load() {
    if (catalogue) return Promise.resolve(catalogue);
    if (!pending) pending = fetch(assetBase+'assets/data/'+(form.dataset.catalog==='drafts'?'blog-drafts.json?v=20261210v2':'blog-catalog.json?v=20261210v2'), {credentials:'same-origin'}).then(function(r){if(!r.ok) throw Error('catalogue');return r.json();}).then(function(j){catalogue=j.map(function(r){r.nt=norm(r.t);r.nh=norm((r.h||'')+' '+r.t+' '+r.d);return r;});return catalogue;}).catch(function(e){pending=null;throw e;});
    return pending;
  }
  function url() { var p = new URLSearchParams(); if(input.value.trim())p.set('q',input.value.trim());if(category&&category!==defaultCategory)p.set('kategori',category);if(current>1)p.set('sayfa',current);history.replaceState(null,'',location.pathname+(p.toString()?'?'+p.toString():'')+location.hash); }
  function restore() { list.replaceChildren(); initial.forEach(function(e){list.appendChild(e.cloneNode(true));});status.textContent=initialStatus;pager.hidden=false;pager.innerHTML=initialPager; }
  function item(r) {
    var li=node('li','','post'), a=node('a'); if(!/^[a-z0-9-]+\.html$/.test(r.u))return null; a.href=archiveBase+r.u;
    if(r.img && /^assets\/images\/blog\/[a-z0-9\/-]+\.webp$/.test(r.img)){var cover=node('span','','post__cover post__cover--'+(r.c==='gundem'?'ai':r.c)),img=node('img');img.src=assetBase+r.img;img.alt='';img.width=600;img.height=315;img.loading='lazy';img.decoding='async';cover.append(img);a.append(cover);}
    var meta=node('span','','post__meta');meta.append(node('span',r.k),node('span',r.status==='inceleme'?'Uygulama rehberi':r.status==='taslak'?'Editoryal taslak':r.status==='temel'?'Temel rehber · inceleme bekliyor':'Rehber / açıklama'));
    a.append(meta,node('h3',r.t),node('p',r.d),node('span','Yazıyı oku','post__more'));li.appendChild(a);return li;
  }
  function button(label, target, disabled, active) { var b=node('button',label);b.type='button';b.disabled=disabled;if(active)b.setAttribute('aria-current','page');b.addEventListener('click',function(){current=target;run();});pager.appendChild(b); }
  function run() {
    var id=++generation, q=input.value.trim(), terms=norm(q).split(' ').filter(Boolean);clear.hidden=!q&&category===defaultCategory&&current===1;url();
    if(!q&&category===defaultCategory&&current===1){restore();return;}
    status.textContent='Arşiv aranıyor…';load().then(function(data){
      if(id!==generation)return;
      var rows=data.filter(function(r){return (!category||r.c===category)&&terms.every(function(t){return r.nh.indexOf(t)!==-1;});});
      if(q)rows.sort(function(a,b){return Number(b.nt.indexOf(norm(q))!==-1)-Number(a.nt.indexOf(norm(q))!==-1) || Number(a.status==='temel')-Number(b.status==='temel');});
      var pages=Math.max(1,Math.ceil(rows.length/size));current=Math.min(current,pages);url();list.replaceChildren();pager.replaceChildren();
      rows.slice((current-1)*size,current*size).forEach(function(r){var e=item(r);if(e)list.appendChild(e);});
      status.textContent=rows.length+' sonuç'+(q?' · '+q:'')+' · Sayfa '+current+'/'+pages+(rows.length?'':' · Başka bir arama deneyin.');pager.hidden=pages<2;
      if(pages>1){button('Önceki',current-1,current===1,false);var nums=[1];for(var i=Math.max(2,current-2);i<=Math.min(pages-1,current+2);i++)nums.push(i);if(pages>1)nums.push(pages);nums.forEach(function(n){button(String(n),n,false,n===current);});button('Sonraki',current+1,current===pages,false);}
    }).catch(function(){if(id===generation){restore();status.textContent='Arşiv araması yüklenemedi. Kategorilerden veya teknoloji serilerinden devam edebilirsiniz.';}});
  }
  input.value=params.get('q')||'';form.addEventListener('submit',function(e){e.preventDefault();category=defaultCategory;current=1;run();});clear.addEventListener('click',function(){input.value='';category=defaultCategory;current=1;run();input.focus();});if(input.value||category!==defaultCategory||current>1)run();
}());

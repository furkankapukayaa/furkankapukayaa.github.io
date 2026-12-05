(function(){
 'use strict';
 var live=location.protocol==='https:' && location.hostname==='kapukaya.dev', key='fk_consent_v5', max=180*86400, mem=Object.create(null), GA="G-N2JTL8F60Q";
 function get(){if(!live)return null;try{var item=document.cookie.split(';').map(function(x){return x.trim();}).find(function(x){return x.indexOf(key+'=')===0;});if(!item)return null;var v=JSON.parse(decodeURIComponent(item.slice(key.length+1)));return v.v===5&&typeof v.functional==='boolean'&&typeof v.analytics==='boolean'&&Date.now()>=v.t&&Date.now()-v.t<max*1000?v:null;}catch(e){return null;}}
 function allowed(){var v=get();return !!(v&&v.functional);}
 function analytics(){var v=get();return !!(v&&v.analytics);}
 function expire(n){document.cookie=n+'=; Max-Age=0; Path=/; Secure; SameSite=Lax';document.cookie=n+'=; Max-Age=0; Path=/; Domain=kapukaya.dev; Secure; SameSite=Lax';}
 function clearLocal(){if(!live)return;try{for(var i=localStorage.length-1;i>=0;i--){var k=localStorage.key(i);if(/^fk-/.test(k))localStorage.removeItem(k);}}catch(e){}mem=Object.create(null);}
 function clearGa(){if(!live)return;try{document.cookie.split(';').forEach(function(x){var n=x.split('=')[0].trim();if(/^(_ga(?:_|$)|_gid$|_gat|_gcl_|__gads|__gpi|__eoi)/.test(n))expire(n);});}catch(e){}}
 function set(f,a){if(!live)return;window['ga-disable-'+GA]=!a;if(!f)clearLocal();if(!a)clearGa();document.cookie=key+'='+encodeURIComponent(JSON.stringify({v:5,functional:!!f,analytics:!!a,t:Date.now()}))+'; Max-Age='+max+'; Path=/; Secure; SameSite=Lax';}
 if(live){try{expire('fk_consent_v4');localStorage.removeItem('fk-consent');localStorage.removeItem('fk-form-sent');}catch(e){}}
 window['ga-disable-'+GA]=!analytics();if(!allowed())clearLocal();if(!analytics())clearGa();
 window.FKConsent={get:get,set:set,allowed:allowed,analytics:analytics,live:live,ga:GA};
 window.FKStorage={getItem:function(k){if(allowed())try{return localStorage.getItem(k);}catch(e){}return Object.prototype.hasOwnProperty.call(mem,k)?mem[k]:null;},setItem:function(k,v){if(allowed())try{localStorage.setItem(k,String(v));return;}catch(e){}mem[k]=String(v);},removeItem:function(k){delete mem[k];if(live)try{localStorage.removeItem(k);}catch(e){}}};
})();
(function() {
  var d = document.documentElement;
  if (window.top !== window.self) {
    var same = false;
    try {
      same = window.top.location.hostname === location.hostname;
    } catch (e) {
      same = false;
    }
    if (!same) {
      d.style.display = 'none';
      try {
        window.top.location = window.self.location.href;
      } catch (e) {}
      return;
    }
  }
  var a = {};
  try {
    a = JSON.parse(window.FKStorage.getItem('fk-a11y') || '{}') || {};
  } catch (e) {}
  if (a.size) d.setAttribute('data-a11y-size', a.size);
  if (a.contrast) d.classList.add('a11y-contrast');
  if (a.links) d.classList.add('a11y-links');
  if (a.motion) d.classList.add('a11y-motion');
})();

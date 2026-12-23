/* Unified choice for optional analytics. Existing project and counter IDs retained. */
(function () {
  'use strict';
  const tag = document.currentScript;
  const hasMetrika = tag.hasAttribute('data-metrika');
  const hasHit = tag.hasAttribute('data-hit');
  const KEY = "andronova_analytics_consent", YES = "yes", NO = "no";
  const ID = 114233206;
  let choice, loaded = false;
  try { choice = localStorage.getItem(KEY); } catch (_) {}
  const policy = new URL('privacy.html', tag.src).href;
  function load() {
    if (loaded) return;
    loaded = true;
    if (hasMetrika && ID && !window.ym) {
      window.ym = function () { (window.ym.a = window.ym.a || []).push(arguments); };
      window.ym.l = Date.now();
      const script = document.createElement('script');
      script.async = true;
      script.src = 'https://mc.yandex.ru/metrika/tag.js?id=' + ID;
      document.head.appendChild(script);
      window.ym(ID, 'init', {"clickmap":true,"trackLinks":true,"accurateTrackBounce":true});
    }
    if (hasHit) {
      const endpoint = 'https://lead-relay.leestygpt.workers.dev/hit';
      const body = JSON.stringify({s:"andronova-pm",p:location.pathname || '/',r:document.referrer,consent:true});
      try { if (!navigator.sendBeacon || !navigator.sendBeacon(endpoint,body)) fetch(endpoint,{method:'POST',body,keepalive:true,mode:'no-cors'}).catch(()=>{}); } catch (_) {}
    }
  }
  const style = document.createElement('style');
  style.textContent = ":root{--ac-color:#9e5945}#analytics-consent{position:fixed;left:12px;right:12px;bottom:12px;z-index:2147483640;margin:auto;max-width:760px;padding:14px 16px;background:#fff;color:#17202a;border:1px solid #d5dadf;border-radius:10px;box-shadow:0 6px 26px #0002;font:15px/1.45 system-ui,sans-serif;box-sizing:border-box}#analytics-consent p{margin:0 0 10px}#analytics-consent a{color:inherit;text-decoration:underline}#analytics-consent button,#analytics-settings{font:600 14px/1.2 system-ui,sans-serif;padding:9px 13px;border:1px solid var(--ac-color);background:#fff;color:var(--ac-color);border-radius:8px;cursor:pointer;margin:4px}#analytics-consent button[data-choice=yes]{background:var(--ac-color);color:#fff}#analytics-settings{position:fixed;bottom:9px;left:9px;z-index:10000;font-size:12px;padding:6px 8px;box-shadow:0 2px 6px #0002}#analytics-consent[hidden],#analytics-settings[hidden]{display:none!important}@media(max-width:480px){#analytics-consent{padding:10px 12px}#analytics-consent button{margin:3px}}";
  document.head.appendChild(style);
  const panel = document.createElement('div'); panel.id = 'analytics-consent'; panel.setAttribute('role','region');panel.setAttribute('aria-label','Выбор использования cookie');
  const text = document.createElement('p');text.append('Мы используем необходимые cookie и локальное хранилище для работы сайта. По вашему выбору можем собирать статистику посещений. ');
  const a=document.createElement('a');a.href=policy;a.textContent='Политика конфиденциальности';text.append(a);panel.append(text);
  const opts=document.createElement('div');for(const [v,t] of [['yes','Принять'],['no','Только необходимые']]){const b=document.createElement('button');b.type='button';b.dataset.choice=v;b.textContent=t;opts.append(b);}panel.append(opts);
  const settings=document.createElement('button');settings.id='analytics-settings';settings.type='button';settings.textContent='Настройки cookie';settings.setAttribute('aria-label','Изменить выбор использования cookie');
  document.body.append(panel,settings);
  const show=()=>{panel.hidden=false;settings.hidden=true;};const hide=()=>{panel.hidden=true;settings.hidden=false;};settings.addEventListener('click',show);
  panel.addEventListener('click',e=>{const v=e.target.closest('button')?.dataset.choice;if(!v)return;const previous=choice;choice=v==='yes'?YES:NO;try{localStorage.setItem(KEY,choice);}catch(_){}hide();if(v==='yes')load();else if(previous===YES&&loaded){for(const cookie of document.cookie.split(';')){const name=cookie.split('=')[0].trim();if(name.startsWith('_ym_'))document.cookie=name+'=; Max-Age=0; path=/';}location.reload();}});
  if(choice===YES){hide();load();}else if(choice===NO)hide();else show();
})();

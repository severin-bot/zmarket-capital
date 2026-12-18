/* Cookieless visitor statistics (PostHog EU). No cookies or local storage; loaded after the page is ready. */
(function(){
  if(navigator.doNotTrack==='1'||window.doNotTrack==='1'||navigator.globalPrivacyControl) return;
  if(!/(^|\.)zmarketcapital\.com$/.test(location.hostname)) return;
  function boot(){
    !function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="init capture register register_once unregister identify reset get_distinct_id opt_in_capturing opt_out_capturing".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
    posthog.init('phc_mi2gYV76vXZykZa2V8bozuB2jEQEjcmAYyNpJjXxXDLH',{
      api_host:'https://eu.i.posthog.com',
      cookieless_mode:'always',
      person_profiles:'identified_only',
      capture_pageview:true,
      capture_pageleave:true,
      disable_session_recording:true,
      disable_surveys:true,
      advanced_disable_feature_flags:true
    });
  }
  function later(){ ('requestIdleCallback' in window)?requestIdleCallback(boot,{timeout:3000}):setTimeout(boot,1500); }
  if(document.readyState==='complete') later(); else window.addEventListener('load', later);
})();

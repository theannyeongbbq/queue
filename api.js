var API_URL='https://script.google.com/macros/s/AKfycbzE0al95gG0t1Ch-8kBIAQEI36swyxsuioMnNm7-Xm04vVuWbHGpNdD9l9Qvo2XHq2n/exec';
/* ---- content you can change without touching the pages ---- */
var PROMOS=['photos/1.jpg','photos/2.jpg','photos/3.jpg','photos/4.jpg'];   // price + promotions (TV slides and phone gallery)
var MENU={th:'photos/5.jpg',en:'photos/6.jpg'};                              // buffet menu poster per language
var TV_SLIDES=PROMOS.concat([MENU.th,MENU.en]);
var SLIDE_SECONDS=9;
/* ----------------------------------------------------------- */
function api(fn,args,ok,fail){fetch(API_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({fn:fn,args:args||[]})})
  .then(function(r){return r.json()}).then(function(j){if(j.ok){if(ok)ok(j.data)}else if(fail)fail({message:j.error})}).catch(function(e){if(fail)fail(e)})}
function qp(k){var m=new RegExp('[?&]'+k+'=([A-Za-z0-9]{1,64})(&|$)').exec(location.search);return m?m[1]:''}
function $(i){return document.getElementById(i)}

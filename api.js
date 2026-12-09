var API_URL='https://script.google.com/macros/s/AKfycbzE0al95gG0t1Ch-8kBIAQEI36swyxsuioMnNm7-Xm04vVuWbHGpNdD9l9Qvo2XHq2n/exec';
function api(fn,args,ok,fail){fetch(API_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({fn:fn,args:args||[]})})
  .then(function(r){return r.json()}).then(function(j){if(j.ok){if(ok)ok(j.data)}else if(fail)fail({message:j.error})}).catch(function(e){if(fail)fail(e)})}
function qp(k){var m=new RegExp('[?&]'+k+'=([A-Za-z0-9]{1,64})(&|$)').exec(location.search);return m?m[1]:''}
function $(i){return document.getElementById(i)}
/* optional brand assets: logo.png and photos/1.jpg ... photos/8.jpg (missing files are skipped) */
function loadPhotos(cb){var ok=[],left=8;for(var i=1;i<=8;i++)(function(n){var im=new Image();im.onload=function(){ok.push([n,im.src]);fin()};im.onerror=fin;im.src='photos/'+n+'.jpg'})(i);
  function fin(){if(--left===0){ok.sort(function(a,b){return a[0]-b[0]});cb(ok.map(function(x){return x[1]}))}}}

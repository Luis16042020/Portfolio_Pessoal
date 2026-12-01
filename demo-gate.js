/* The trial begins on the first actual match, not while reading the tutorial. */
(()=>{
const app=globalThis.naoExploda,key='lc-demo-deadline';let deadline=0,ended=false;
try{deadline=Number(localStorage.getItem(key))||0;if(localStorage.getItem('lc-demo-ended')==='1')deadline=1}catch{}
function notify(type,remaining){if(parent!==window)parent.postMessage({type,remaining},location.origin)}
function expire(){if(ended)return;ended=true;try{localStorage.setItem('lc-demo-ended','1')}catch{}app.destroy();document.body.innerHTML='<main style="padding:40px 24px;text-align:center;color:white;font:18px/1.6 system-ui"><h1>O tempo acabou.</h1><p>Para continuar jogando, adquira Não Exploda na Google Play.</p><a style="color:#d8ff62" target="_blank" rel="noopener" href="https://play.google.com/store/apps/details?id=com.lcgameworks.naoexploda">Adquirir na Google Play</a></main>';notify('demo-ended',0);clearInterval(timer)}
const originalStart=app.game.start.bind(app.game);app.game.start=()=>{if(ended)return;if(!deadline){deadline=Date.now()+30000;try{localStorage.setItem(key,String(deadline))}catch{}}if(Date.now()>=deadline){expire();return}originalStart()};
function check(){if(!deadline||ended)return;const remaining=Math.max(0,Math.ceil((deadline-Date.now())/1000));notify('demo-tick',remaining);if(remaining===0)expire()}
const timer=setInterval(check,100);document.addEventListener('visibilitychange',check);window.addEventListener('focus',check);document.addEventListener('pointerdown',e=>{if(deadline&&Date.now()>=deadline){e.stopImmediatePropagation();e.preventDefault();expire()}},true);check();
})();

/* Botón «Instalar» y modo sin internet */
{
const T={es:['Instalar la app','Para instalarla en iPhone o iPad: toca el botón Compartir y elige «Agregar a inicio».'],
en:['Install the app','To install it on iPhone or iPad: tap the Share button and choose “Add to Home Screen”.'],
pt:['Instalar o app','Para instalar no iPhone ou iPad: toque no botão Compartilhar e escolha “Adicionar à Tela de Início”.'],
fr:["Installer l’appli",'Pour l’installer sur iPhone ou iPad : touche le bouton Partager et choisis « Sur l’écran d’accueil ».'],
de:['App installieren','Auf iPhone oder iPad: Tippe auf „Teilen“ und wähle „Zum Home-Bildschirm“.'],
it:['Installa l’app','Su iPhone o iPad: tocca il pulsante Condividi e scegli “Aggiungi alla schermata Home”.'],
zh:['安装应用','在 iPhone 或 iPad 上安装：点按“分享”按钮，然后选择“添加到主屏幕”。'],
ja:['アプリをインストール','iPhoneやiPadでは、共有ボタンをタップして「ホーム画面に追加」を選んでください。'],
ar:['تثبيت التطبيق','للتثبيت على iPhone أو iPad: اضغط زر المشاركة ثم اختر «إضافة إلى الشاشة الرئيسية».'],
ru:['Установить приложение','На iPhone или iPad: нажмите кнопку «Поделиться» и выберите «На экран „Домой“».']};
const b=document.createElement('button');b.id='instalar';b.hidden=true;document.querySelector('.ctrl').append(b);
const tx=i=>(T[document.querySelector('#idioma').value]||T.es)[i];
const pintar=()=>{b.textContent=tx(0)};
document.querySelector('#idioma').addEventListener('change',pintar);
new MutationObserver(pintar).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
const app=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
let pedido=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();pedido=e;pintar();b.hidden=false});
addEventListener('appinstalled',()=>{b.hidden=true});
if(ios&&!app){pintar();b.hidden=false}
b.onclick=async()=>{if(pedido){pedido.prompt();const r=await pedido.userChoice;pedido=null;if(r.outcome==='accepted')b.hidden=true}else alert(tx(1))};
if('serviceWorker' in navigator){
  const antes=!!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(antes&&performance.now()<15000)location.reload()});
  navigator.serviceWorker.register('sw.js',{updateViaCache:'none'});
  if(app&&navigator.storage&&navigator.storage.persist)navigator.storage.persist();
}
}

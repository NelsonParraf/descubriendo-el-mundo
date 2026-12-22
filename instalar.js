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
const G={
"es": "Abre el menú del navegador (⋮ o …) y elige «Instalar aplicación» o «Agregar a la pantalla de inicio». Si no aparece, abre esta página en Chrome o Edge.",
"en": "Open the browser menu (⋮ or …) and choose “Install app” or “Add to Home screen”. If you don’t see it, open this page in Chrome or Edge.",
"pt": "Abra o menu do navegador (⋮ ou …) e escolha “Instalar aplicativo” ou “Adicionar à tela inicial”. Se não aparecer, abra esta página no Chrome ou no Edge.",
"fr": "Ouvre le menu du navigateur (⋮ ou …) et choisis « Installer l’application » ou « Ajouter à l’écran d’accueil ». Si tu ne le vois pas, ouvre cette page dans Chrome ou Edge.",
"de": "Öffne das Browsermenü (⋮ oder …) und wähle „App installieren“ oder „Zum Startbildschirm hinzufügen“. Falls es fehlt, öffne diese Seite in Chrome oder Edge.",
"it": "Apri il menu del browser (⋮ o …) e scegli “Installa app” o “Aggiungi a schermata Home”. Se non compare, apri questa pagina in Chrome o Edge.",
"zh": "打开浏览器菜单（⋮ 或 …），选择“安装应用”或“添加到主屏幕”。如果没有这个选项，请用 Chrome 或 Edge 打开本页。",
"ja": "ブラウザーのメニュー（⋮ または …）を開き、「アプリをインストール」または「ホーム画面に追加」を選んでください。表示されないときは、ChromeかEdgeでこのページを開いてください。",
"ar": "افتح قائمة المتصفح (⋮ أو …) واختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية». إذا لم يظهر الخيار، فافتح هذه الصفحة في Chrome أو Edge.",
"ru": "Откройте меню браузера (⋮ или …) и выберите «Установить приложение» или «Добавить на главный экран». Если такого пункта нет, откройте эту страницу в Chrome или Edge."
};
const app=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const lengua=()=>{const l=document.querySelector('#idioma').value;return T[l]?l:'es'};
/* arriba, junto al título, para que se vea en cualquier pantalla; solo se esconde dentro de la app ya instalada */
const b=document.createElement('button');b.id='instalar';b.hidden=!!app;
b.style.cssText='font:inherit;font-weight:600;min-height:44px;padding:10px 18px;border:0;border-radius:12px;background:#ffc93c;color:#07101f;cursor:pointer;flex:0 0 auto';
if(app)b.style.display='none';
document.querySelector('header h1').after(b);
const d=document.createElement('dialog');d.id='comoInstalar';
d.style.cssText='max-width:420px;border:1px solid #22365c;border-radius:16px;background:#0e1b33;color:#eef3ff;padding:22px;font:inherit;line-height:1.55';
d.innerHTML='<p style="margin:0 0 16px"></p><button style="font:inherit;font-weight:600;min-height:44px;padding:8px 22px;border:0;border-radius:12px;background:#ffc93c;color:#07101f;cursor:pointer">OK</button>';
d.addEventListener('click',e=>{if(e.target===d||e.target.tagName==='BUTTON')d.close()});document.body.append(d);
const pintar=()=>{b.textContent=T[lengua()][0]};pintar();
document.querySelector('#idioma').addEventListener('change',pintar);
new MutationObserver(pintar).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
let pedido=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();pedido=e});
addEventListener('appinstalled',()=>{b.style.display='none'});
/* en Android, fuera de Chrome la instalación suele fallar sin avisar (visto en Xiaomi): el botón abre la página en Chrome */
const android=/Android/.test(navigator.userAgent);
const otro=android&&(/MiuiBrowser|HuaweiBrowser|HeyTapBrowser|VivoBrowser|Firefox|OPR\/|OPT\/|DuckDuckGo|FBAN|FBAV|Instagram|WhatsApp|; wv\)/.test(navigator.userAgent)||!!navigator.brave);
const esperar=ms=>new Promise(r=>setTimeout(r,ms));
const ayuda=()=>{d.querySelector('p').textContent=ios?T[lengua()][1]:G[lengua()];if(!d.open)d.showModal()};
b.onclick=async()=>{
  if(otro){location.href='intent://'+location.host+location.pathname+'#Intent;scheme=https;package=com.android.chrome;end';await esperar(2000);if(!document.hidden)ayuda();return}
  if(!ios)for(let i=0;i<15&&!pedido;i++)await esperar(200);   // Chrome puede tardar un momento en ofrecer la instalación
  if(pedido){const p=pedido;pedido=null;p.prompt();await p.userChoice;return}
  ayuda();
};
if('serviceWorker' in navigator){
  const antes=!!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(antes&&performance.now()<15000)location.reload()});
  navigator.serviceWorker.register('sw.js',{updateViaCache:'none'});
  if(app&&navigator.storage&&navigator.storage.persist)navigator.storage.persist();
}
}

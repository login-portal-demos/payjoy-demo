
const API="https://api.pingone.com/v1/environments/2a806ef3-d67a-40a5-843c-a372f190fcd6";
const T={en:{demoB:"Demo",demo:"with fictional data - prepared by SDG with Ping Identity. Not the real PayJoy app.",n1:"Home",n2:"Payments",n3:"PayJoy Card",n4:"My phone",n5:"Help",hola:"Hi",sub:"We believe in you. Here is where you stand today.",logout:"Sign out",authT:"Session verified",next:"Next phone payment",due:"Due Friday, December 26, 11:59 p.m.",paid:"11 of 26 payments made",nolate:"No late fees",payNow:"Pay now",getRef:"Get payment code",cardH:"Your PayJoy Card",avail:"Available",limit:"Credit limit",q1:"Payment code",q2:"Withdraw cash",q3:"View card PIN",q4:"Security & passkeys",mov:"Recent activity",m1:"Phone payment - OXXO",m1d:"Dec 12 · Reference 7731",m2:"PayJoy Card purchase - Pharmacy",m2d:"Dec 9 · Mastercard •4821",m3:"Phone top-up",m3d:"Dec 5 · PayJoy Card",m4:"Phone payment - Transfer",m4d:"Nov 28 · SPEI",phoneH:"My phone",phoneS:"26 payments, every 14 days",phoneOk:"Up to date · unlocked",where:"Where to pay",spei:"Bank transfer",techT:"How was this session verified?",techD:"PingOne DaVinci issued OIDC tokens for this session. View the technical detail for the engineering team.",techB:"View technical detail",foot:"Concept demo. Account data is fictional. The sign-in and session are real in PingOne.",mpT:"Pay $249.00",mpD:"In the real app you would pick a transfer or digital method. This is a demo, no payment is processed.",mrT:"Your payment code",mrD:"Show it at the register at OXXO, 7-Eleven, Walmart or Farmacias del Ahorro.",mrN:"Fictional code for the demo.",mcT:"Withdraw cash",mcD:"With your PayJoy Card you can withdraw at ATMs and BBVA branches. Demo, no money moves.",mkT:"View PIN",mkD:"Here PingOne could ask for a step-up (Face ID or passkey) before showing sensitive data. No real PIN in the demo.",mhT:"Help",mhD:"Demo screen prepared by SDG with Ping Identity.",addPk:"Add a passkey (Face ID / Touch ID)",n6:"Security",sBack:"← Back to home",sH:"Security & account",sSub:"Manage how you sign in to PayJoy. Protected by PingOne.",sM:"Verification methods",sLoad:"Loading…",sAddPk:"Add a passkey (Face ID / Touch ID)",sAddOther:"Add another method",sPopHint:"Adding a passkey opens a secure PingOne page.",sP:"My profile",sGiven:"First name",sFamily:"Last name",sPhone:"Mobile",sSave:"Save changes",sPw:"Change password",sCur:"Current password",sNew:"New password",sConf:"Confirm new password",sPwBtn:"Update password",sS:"Devices & sessions",popT:"Finish in PingOne",popD:"We opened a secure PingOne page to register your passkey. When you are done, come back to this tab and we will refresh the list.",aT:"Add a method",aD:"Choose how you want to confirm it is you.",aEm:"Email code",aEmS:"We send you a code when you sign in",aTo:"Authenticator app",aToS:"Google Authenticator, Microsoft Authenticator and others",aEmL:"Email",aSend:"Send code",aOpen:"Open authenticator app",aKey:"Setup key:",aCode:"Verification code",aVerify:"Verify and add",tbCard:"Card",iT:"Install PayJoy on your phone",iBtn:"Install",popDone:"Done, refresh",popReopen:"Open again",delT:"Remove this method?",delYes:"Remove",cancel:"Cancel",stepT:"Confirm it is you",stepD:"For your security, sign in again before changing your password or removing a verification method.",stepGo:"Confirm identity",techH:"Technical detail",techV:"ID token signature verified with PingOne public keys (JWKS). Auth Code + PKCE flow.",close:"Close",mu1:"My profile",mu1s:"Name, email and phone",mu2:"Passkeys",mu2s:"Sign in with no code or password",mu3:"Verification methods",mu3s:"SMS, WhatsApp, email and more",aWa:"WhatsApp",aWaS:"Coming soon in this demo",mu4:"Change password",mu4s:"Update your password",mu5:"Devices & sessions",mu5s:"See where you are signed in",mu6:"Sign out",mu7:"Managed by PingOne",ok:"Got it"}};
const ES={};document.querySelectorAll('[data-t]').forEach(e=>ES[e.dataset.t]=e.textContent);
let lang="es";
function setLang(l){lang=l;const d=l==="en"?T.en:ES;document.querySelectorAll('[data-t]').forEach(e=>{if(d[e.dataset.t])e.textContent=d[e.dataset.t]});document.getElementById('lang').textContent=l==="en"?"ES":"EN";document.documentElement.lang=l;renderAuth();if(secLoaded){loadDevices();loadSessions();}}
document.getElementById('lang').onclick=()=>setLang(lang==="es"?"en":"es");

function b64u(s){s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';return decodeURIComponent(escape(atob(s)));}
const ENV="2a806ef3-d67a-40a5-843c-a372f190fcd6", HOME="https://login-portal-demos.github.io/payjoy-demo/", CLIENT_ID="99db16f8-32a8-4ea4-802e-1bc5f72a92bb";
const AS="https://auth.pingone.com/"+ENV+"/as";
const SCOPES="openid profile email p1:create:device p1:read:user p1:update:user p1:read:device p1:delete:device p1:update:device p1:reset:userPassword p1:read:sessions p1:delete:sessions";
const ss={get:k=>{try{return sessionStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{sessionStorage.setItem(k,v)}catch(e){}},del:k=>{try{sessionStorage.removeItem(k)}catch(e){}},clear:()=>{try{sessionStorage.clear()}catch(e){}}};
function rnd(n){const a=new Uint8Array(n);crypto.getRandomValues(a);return btoa(String.fromCharCode(...a)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');}
async function sha256b64u(s){const d=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return btoa(String.fromCharCode(...new Uint8Array(d))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');}
const ls={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},del:k=>{try{localStorage.removeItem(k)}catch(e){}}};
const SMS_POLICY="3e907c326d9b0a2d48cb9d7250597810";
const _dq=(new URLSearchParams(location.search).get('demo')||'').toLowerCase();
if(_dq==='sms'||_dq==='future'){if(ls.get('pj_demo')!==_dq){try{sessionStorage.clear()}catch(e){}}ls.set('pj_demo',_dq);try{history.replaceState(null,'',location.pathname)}catch(e){}}
const DEMO=ls.get('pj_demo')==='sms'?'sms':'future';
function txSweep(){try{const now=Date.now();Object.keys(localStorage).filter(k=>k.indexOf('pj_tx_')===0).forEach(k=>{let t=0;try{t=JSON.parse(localStorage.getItem(k)).t}catch(e){}if(!t||now-t>15*60*1000)localStorage.removeItem(k);});}catch(e){}}
async function startLogin(opt){opt=opt||{};
  const ver=rnd(48),state=rnd(24),nonce=rnd(24);
  const keepRetry=ss.get('pj_retry');ss.clear();if(keepRetry)ss.set('pj_retry',keepRetry);txSweep();
  ss.set('pj_ver',ver);ss.set('pj_state',state);ss.set('pj_nonce',nonce);if(opt.ret)ss.set('pj_ret',opt.ret);
  ls.set('pj_tx_'+state,JSON.stringify({ver:ver,nonce:nonce,ret:opt.ret||'',t:Date.now()}));
  const p=new URLSearchParams({client_id:CLIENT_ID,response_type:'code',scope:SCOPES,redirect_uri:HOME,state:state,nonce:nonce,code_challenge:await sha256b64u(ver),code_challenge_method:'S256',prompt:'login'});
  if(DEMO==='sms')p.set('acr_values',SMS_POLICY);
  if(opt.stepup)p.set('max_age','0');
  location.replace(AS+'/authorize?'+p.toString());
}
async function verifyIdToken(t,nonce){
  const [h64,p64,s64]=t.split('.');const hdr=JSON.parse(b64u(h64)),pl=JSON.parse(b64u(p64));
  if(hdr.alg!=='RS256')throw new Error('alg');
  const jw=await (await fetch(AS+'/jwks')).json();const k=(jw.keys||[]).find(x=>x.kid===hdr.kid);if(!k)throw new Error('kid');
  const key=await crypto.subtle.importKey('jwk',{kty:k.kty,n:k.n,e:k.e,alg:'RS256',ext:true},{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},false,['verify']);
  const sig=Uint8Array.from(atob(s64.replace(/-/g,'+').replace(/_/g,'/').padEnd(Math.ceil(s64.length/4)*4,'=')),c=>c.charCodeAt(0));
  const ok=await crypto.subtle.verify('RSASSA-PKCS1-v1_5',key,sig,new TextEncoder().encode(h64+'.'+p64));
  if(!ok)throw new Error('signature');
  const now=Date.now()/1000;
  if(pl.iss!==AS)throw new Error('iss');
  if(!(pl.aud===CLIENT_ID||(Array.isArray(pl.aud)&&pl.aud.includes(CLIENT_ID))))throw new Error('aud');
  if(!pl.exp||pl.exp<now-60)throw new Error('exp');
  if(pl.nonce!==nonce)throw new Error('nonce');
  return pl;
}
async function handleCallback(qs){
  if(qs.get('error'))throw new Error(qs.get('error_description')||qs.get('error'));
  const rs=qs.get('state')||'';let tx=null;try{tx=JSON.parse(ls.get('pj_tx_'+rs)||'null')}catch(e){}
  if(tx&&Date.now()-tx.t>15*60*1000)tx=null;
  if(!tx&&rs&&rs===ss.get('pj_state'))tx={ver:ss.get('pj_ver'),nonce:ss.get('pj_nonce'),ret:ss.get('pj_ret')||''};
  if(!rs||!tx){const e=new Error('state');e.code='state';throw e;}
  ls.del('pj_tx_'+rs);const ver=tx.ver,nonce=tx.nonce;if(tx.ret)ss.set('pj_ret',tx.ret);
  const r=await fetch(AS+'/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({grant_type:'authorization_code',code:qs.get('code'),redirect_uri:HOME,client_id:CLIENT_ID,code_verifier:ver})});
  const j=await r.json();if(!r.ok)throw new Error(j.error_description||j.error||('token '+r.status));
  const c=await verifyIdToken(j.id_token,nonce);
  const ret=ss.get('pj_ret');ss.clear();txSweep();
  ss.set('pj_claims',JSON.stringify(c));ss.set('pj_idt',j.id_token);ss.set('pj_at',j.access_token);ss.set('pj_verified','1');if(ret)ss.set('pj_open',ret);
}
const qs0=new URLSearchParams(location.search);
const CALLBACK=qs0.has('code')||qs0.has('error');
let claims=null;
function valid(c){return c&&c.exp&&c.exp*1000>Date.now()&&ss.get('pj_verified')==='1';}
function toLogin(o){startLogin(o);}
if(CALLBACK){
  handleCallback(qs0).then(()=>location.replace(HOME)).catch(e=>{
    if(e.code==='state'){let c=null;try{c=JSON.parse(ss.get('pj_claims')||'null')}catch(x){}
      if(valid(c)){location.replace(HOME);return;}
      const lastTry=+(ss.get('pj_retry')||0);if(Date.now()-lastTry>120000){ss.set('pj_retry',String(Date.now()));startLogin();return;}}
    ss.clear();document.body.style.visibility='visible';
    document.body.innerHTML='';const d=document.createElement('div');d.style.cssText='max-width:520px;margin:80px auto;font:16px system-ui;padding:20px';
    const h=document.createElement('h2');h.textContent='No pudimos completar el inicio de sesión / Sign-in could not be completed';
    const p=document.createElement('p');p.textContent=e.code==='state'?'Tu inicio de sesión expiró o se abrió en otra pestaña. / Your sign-in expired or opened in another tab.':'('+e.message+')';const b=document.createElement('button');b.textContent='Intentar de nuevo / Try again';b.onclick=()=>startLogin();
    d.append(h,p,b);document.body.appendChild(d);});
}else{
  try{claims=JSON.parse(ss.get('pj_claims')||'null')}catch(e){}
  if(!valid(claims)){claims=null;toLogin();}else{document.body.style.visibility='visible';}
}
addEventListener('pageshow',e=>{if(CALLBACK)return;let c=null;try{c=JSON.parse(ss.get('pj_claims')||'null')}catch(x){} if(!valid(c))toLogin();});
const name=claims&&(claims.given_name||(claims.name||'').split(' ')[0]||(claims.email||'').split('@')[0]);
if(name){document.getElementById('name').textContent=name;document.getElementById('av').textContent=name[0].toUpperCase();document.getElementById('cname').textContent=name.toUpperCase();}
if(name){document.getElementById('av2').textContent=name[0].toUpperCase();document.getElementById('mName').textContent=[claims.given_name,claims.family_name].filter(Boolean).join(' ')||name;}
if(claims&&claims.email)document.getElementById('mMail').textContent=claims.email;

function demoUI(en){
  const m=document.getElementById('demoMode');if(m){m.textContent=DEMO==='sms'?(en?' · Version: SMS + passkey (requested)':' · Versión: SMS + passkey (solicitado)'):(en?' · Version: future of MFA (passkey + face)':' · Versión: el futuro del MFA (passkey + rostro)');}
}
if(DEMO==='sms'){try{const mf=document.querySelector('link[rel=manifest]');if(mf)mf.setAttribute('href','manifest-sms.webmanifest');const at=document.querySelector('link[rel=apple-touch-icon]');if(at)at.setAttribute('href','apple-touch-icon-sms.png');const t=document.querySelector('meta[name=apple-mobile-web-app-title]');if(t)t.setAttribute('content','PayJoy SMS');}catch(e){}}
function renderAuth(){
  const en=lang==="en";const d=document.getElementById('authD'),c=document.getElementById('chips');c.innerHTML="";
  const tt=document.querySelector('[data-t=authT]');if(!claims){tt.textContent=en?"Not signed in":"Sin sesión activa";d.textContent=en?"Sign in through the demo link to see a live PingOne session. Showing sample data.":"Inicia sesión con el link de la demo para ver una sesión real de PingOne. Mostrando datos de ejemplo.";document.querySelector('.auth .ic').textContent="!";demoUI(en);return;}
  const amr=claims.amr||[];const L=[];
  const map={pwd:en?"Password":"Contraseña",email:en?"Email code":"Código por email",sms:"SMS",fido:en?"Passkey / Face ID":"Passkey / Face ID",fido2:"Passkey / Face ID",passkey:"Passkey",hwk:en?"Passkey (Face ID / Touch ID)":"Passkey (Face ID / Touch ID)",face:en?"Face (PingOne Recognize)":"Rostro (PingOne Recognize)",sms:en?"SMS code":"Código por SMS",mfa:en?"Multi-factor":"Multifactor",otp:en?"Email code":"Código por email",whatsapp:"WhatsApp"};
  amr.forEach(a=>{const k=String(a).toLowerCase();L.push(map[k]||a)});
  L.forEach(x=>{const s=document.createElement('span');s.className='chip';s.textContent=x;c.appendChild(s)});
  const when=claims.auth_time?new Date(claims.auth_time*1000).toLocaleString(en?'en-US':'es-MX',{dateStyle:'medium',timeStyle:'short'}):'';
  const has=r=>amr.some(a=>r.test(String(a)));
  const how=has(/^face$/i)?(en?"with your face":"con tu rostro"):has(/fido|passkey|^hwk$/i)?(en?"with a passkey":"con passkey"):has(/^sms$/i)?(en?"with a code by SMS":"con un código por SMS"):has(/^(otp|email)$/i)?(en?"with a code by email":"con un código por email"):has(/^mfa$/i)?(en?"with two steps":"en dos pasos"):"";
  demoUI(en);
  d.textContent=(en?"Signed in "+how+" through PingOne":"Iniciaste sesión "+how+" con PingOne")+(when?" · "+when:"");
}
renderAuth();


/* ---------- Security page ---------- */
const $=id=>document.getElementById(id);
const L=()=>lang==="en";
const tx=(es,en)=>L()?en:es;
const uid=claims&&claims.sub;
async function api(path,opt={}){
  const at=ss.get('pj_at'); if(!at) throw new Error(tx('Tu sesión no tiene permiso. Vuelve a iniciar sesión.','Your session lacks permission. Please sign in again.'));
  const r=await fetch(API+path,{...opt,headers:{'Authorization':'Bearer '+at,...(opt.headers||{})}});
  if(r.status===204) return null;
  let j=null; try{j=await r.json()}catch(e){}
  if(!r.ok){const d=j&&((j.details&&j.details[0]&&j.details[0].message)||j.message); const e=new Error(d||('HTTP '+r.status)); e.status=r.status; throw e;}
  return j;
}
function show(v){$('home').hidden=v!=='home';$('sec').hidden=v!=='sec';$('navHome').classList.toggle('on',v==='home');$('navSec').classList.toggle('on',v==='sec');scrollTo(0,0);}
let secLoaded=false;
function openSec(part){show('sec');if(!secLoaded){secLoaded=true;loadAll();}const m={profile:'s-profile',passkey:'s-methods',mfa:'s-methods',methods:'s-methods',password:'s-password',sessions:'s-sessions'}[part];if(m)setTimeout(()=>$(m).scrollIntoView({behavior:'smooth',block:'start'}),60);}
$('navSec').onclick=e=>{e.preventDefault();openSec();};
$('navHome').onclick=e=>{e.preventDefault();show('home');};
$('secBack').onclick=()=>show('home');
if(ss.get('pj_open')==='sec'){ss.del('pj_open');setTimeout(()=>openSec('methods'),0);}
function loadAll(){loadDevices();loadProfile();loadSessions();}

const DEV={EMAIL:['✉','Email','Email'],SMS:['SMS','SMS','SMS'],VOICE:['☎','Llamada de voz','Voice call'],TOTP:['#','App autenticadora','Authenticator app'],FIDO2:['⚿','Passkey','Passkey'],PLATFORM:['⚿','Passkey','Passkey'],SECURITY_KEY:['⚿','Llave de seguridad','Security key'],MOBILE:['▯','App móvil','Mobile app'],WHATSAPP:['W','WhatsApp','WhatsApp'],OATH_TOKEN:['#','Token','Token']};
async function loadDevices(){
  const box=$('devList');box.innerHTML='<div class="load">'+tx('Cargando…','Loading…')+'</div>';
  try{
    const j=await api('/users/'+uid+'/devices');
    const list=((j&&j._embedded&&j._embedded.devices)||[]).filter(d=>!d.status||d.status==='ACTIVE');
    box.innerHTML='';
    let ph='';try{const u=await api('/users/'+uid);ph=u.mobilePhone||(/^\+/.test(u.username||'')?u.username:'');}catch(e){}
    const syn=(icn,ttl,sub)=>{const r=document.createElement('div');r.className='dev';const i=document.createElement('div');i.className='di';i.textContent=icn;const t=document.createElement('div');t.className='dt';const b=document.createElement('b');b.textContent=ttl;const s=document.createElement('small');s.textContent=sub;t.append(b,s);r.append(i,t);box.appendChild(r);};
    if(ph&&!list.some(d=>d.type==='SMS'))syn('SMS',tx('Código por SMS','SMS code'),ph.replace(/^(\+\d{2})\d+(\d{4})$/,'$1 ••• ••• $2')+' · '+tx('Te enviamos un código al iniciar sesión','We text you a code when you sign in'));
    syn('W','WhatsApp',tx('Próximamente en esta demo','Coming soon in this demo'));box.lastChild.style.opacity='.5';
    if(DEMO!=='sms')syn('☺',tx('Rostro (PingOne Recognize)','Face (PingOne Recognize)'),tx('Inicia sesión con tu rostro, sin código. Se activa al crear tu cuenta y tu foto nunca se guarda.','Sign in with your face, no code. Turned on when you create your account, and your photo is never stored.'));
    if(!list.length){if(box.children.length)return;box.innerHTML='<div class="load">'+tx('Aún no tienes métodos de verificación.','No verification methods yet.')+'</div>';return;}
    list.forEach((d,i)=>{
      const meta=DEV[d.type]||['•',d.type,d.type];
      const row=document.createElement('div');row.className='dev';
      const ic=document.createElement('div');ic.className='di';ic.textContent=meta[0];
      const t=document.createElement('div');t.className='dt';
      const b=document.createElement('b');b.textContent=d.nickname||(L()?meta[2]:meta[1]);
      if(i===0){const g=document.createElement('span');g.className='tag';g.textContent=tx('Predeterminado','Default');b.appendChild(g);}
      const pend=d.status&&d.status!=='ACTIVE';if(pend){const g=document.createElement('span');g.className='tag warn';g.textContent=tx('Sin terminar','Not finished');b.appendChild(g);}
      const sm=document.createElement('small');
      const dn=(d.displayName&&!/^fidoPolicy\./.test(d.displayName))?d.displayName:'';const detail=d.email||d.phone||dn||((d.type==='FIDO2'||d.type==='PLATFORM')?(pend?tx('El registro no se completó. Quítalo y vuelve a intentarlo.','Setup was not completed. Remove it and try again.'):tx('Se desbloquea con Face ID, Touch ID o el PIN de tu dispositivo','Unlocks with Face ID, Touch ID or your device PIN')):'');
      const when=d.createdAt?new Date(d.createdAt).toLocaleDateString(L()?'en-US':'es-MX',{dateStyle:'medium'}):'';
      sm.textContent=[detail,when?tx('Agregado ','Added ')+when:''].filter(Boolean).join(' · ');
      t.append(b,sm);
      row.append(ic,t);
      if(i>0&&list.length>1){const acts=document.createElement('div');acts.className='dacts';const mk=document.createElement('button');mk.className='mk';mk.textContent=tx('Hacer predeterminado','Make default');mk.onclick=()=>makeDefault(d.id,list,mk);const rm=document.createElement('button');rm.className='rm';rm.textContent=tx('Quitar','Remove');rm.onclick=()=>askDelete(d,b.firstChild.textContent);acts.append(mk,rm);row.appendChild(acts);}
      box.appendChild(row);
      if(i===list.length-1){const n=document.createElement('div');n.className='load';n.textContent=tx('Tu método predeterminado no se puede quitar. Siempre necesitas al menos una forma de iniciar sesión.','Your default method cannot be removed. You always need at least one way to sign in.');box.appendChild(n);}
    });
  }catch(e){box.innerHTML='';const m=document.createElement('div');m.className='msg err';m.textContent=tx('No se pudieron cargar tus métodos: ','Could not load your methods: ')+e.message;box.appendChild(m);}
}
let pendingDel=null;
function needStepUp(){const age=Date.now()/1000-((claims&&claims.auth_time)||0);if(age<300)return false;$('m-step').classList.add('on');return true;}
$('stepGo').onclick=()=>startLogin({stepup:true,ret:'sec'});
function askDelete(d,label){if(needStepUp())return;pendingDel=d;$('delD').textContent=tx('Quitarás "'+label+'" de tu cuenta. Puedes volver a agregarlo después.','You will remove "'+label+'" from your account. You can add it again later.');$('m-del').classList.add('on');}
$('delYes').onclick=async()=>{if(!pendingDel)return;const b=$('delYes');b.disabled=true;try{await api('/users/'+uid+'/devices/'+pendingDel.id,{method:'DELETE'});$('m-del').classList.remove('on');loadDevices();}catch(e){$('delD').textContent=tx('No se pudo quitar: ','Could not remove: ')+e.message;}finally{b.disabled=false;}};

let popWin=null,popTimer=null;
function openPop(){
  const url="https://apps.pingone.com/"+ENV+"/myaccount/#mfa";
  const w=480,h=760,l=Math.max(0,(screen.width-w)/2),t=Math.max(0,(screen.height-h)/2);
  popWin=window.open(url,'pjsecure','width='+w+',height='+h+',left='+l+',top='+t+',resizable=yes,scrollbars=yes');
  $('m-pop').classList.add('on');
  clearInterval(popTimer);popTimer=setInterval(()=>{if(!popWin||popWin.closed){clearInterval(popTimer);$('m-pop').classList.remove('on');loadDevices();}},800);
}
$('addPasskey').style.display='none';{const ph=document.querySelector('.pinghint');if(ph)ph.style.display='none';}$('addOther').onclick=openAdd;$('popReopen').onclick=openPop;
async function makeDefault(id,list,btn){btn.disabled=true;
  const order=[id].concat(list.map(x=>x.id).filter(x=>x!==id)).map(x=>({id:x}));
  try{await api('/users/'+uid+'/devices',{method:'POST',headers:{'Content-Type':'application/vnd.pingidentity.devices.reorder+json'},body:JSON.stringify({order})});loadDevices();}
  catch(e){btn.disabled=false;btn.textContent=tx('No se pudo','Could not update');}
}
/* in-page enrollment: email + authenticator app */
let addDev=null;
function addShow(step){['addChoose','addEmailF','addTotpF','addOtpF'].forEach(x=>$(x).hidden=!step.includes(x));}
function openAdd(){addDev=null;$('addMsg').className='msg';$('addMsg').textContent='';$('aOtp').value='';$('aEmail').value=(claims&&claims.email)||'';addShow(['addChoose']);$('m-add').classList.add('on');}
async function closeAdd(){const d=addDev;addDev=null;$('m-add').classList.remove('on');if(d){try{await api('/users/'+uid+'/devices/'+d.id,{method:'DELETE'})}catch(e){}}}
function addErr(e){const m=$('addMsg');m.className='msg err';m.textContent=e.message||String(e);}
$('optEmail').onclick=()=>{addShow(['addEmailF']);$('aEmail').focus();};
$('addEmailF').onsubmit=async e=>{e.preventDefault();$('addMsg').textContent='';
  try{addDev=await api('/users/'+uid+'/devices',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({type:'EMAIL',email:$('aEmail').value.trim(),status:'ACTIVATION_REQUIRED'})});
    const m=$('addMsg');m.className='msg';m.textContent=tx('Te enviamos un código a ','We sent a code to ')+$('aEmail').value.trim();addShow(['addOtpF']);$('aOtp').focus();}
  catch(err){addErr(err);}};
$('optTotp').onclick=async()=>{$('addMsg').textContent='';
  try{addDev=await api('/users/'+uid+'/devices',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({type:'TOTP',status:'ACTIVATION_REQUIRED'})});
    const uri=addDev.keyUri||'';const sec=(uri.match(/secret=([^&]+)/)||[])[1]||addDev.secret||'';
    $('totpKey').textContent=sec.replace(/(.{4})/g,'$1 ').trim();$('totpOpen').href=uri;
    try{const q=qrcode(0,'M');q.addData(uri);q.make();$('qrImg').src=q.createDataURL(5,2);}catch(x){$('qrImg').hidden=true;}
    addShow(['addTotpF','addOtpF']);const m=$('addMsg');m.className='msg';m.textContent=tx('Escanea el código con tu app y escribe el código de 6 dígitos que muestra.','Scan the code with your app, then enter the 6-digit code it shows.');}
  catch(err){addErr(err);}};
$('addOtpF').onsubmit=async e=>{e.preventDefault();if(!addDev)return;
  try{await api('/users/'+uid+'/devices/'+addDev.id,{method:'POST',headers:{'Content-Type':'application/vnd.pingidentity.device.activate+json'},body:JSON.stringify({otp:$('aOtp').value.trim()})});
    addDev=null;$('m-add').classList.remove('on');loadDevices();}
  catch(err){addErr(err);}};
$('addCancel').onclick=closeAdd;
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&$('m-pop').classList.contains('on')){clearInterval(popTimer);$('m-pop').classList.remove('on');loadDevices();}});

$('popDone').onclick=()=>{try{popWin&&popWin.close()}catch(e){};clearInterval(popTimer);$('m-pop').classList.remove('on');loadDevices();};

async function loadProfile(){
  $('pEmail').value=(claims&&claims.email)||'';
  try{const u=await api('/users/'+uid);$('pGiven').value=(u.name&&u.name.given)||'';$('pFamily').value=(u.name&&u.name.family)||'';$('pEmail').value=u.email||'';$('pPhone').value=u.mobilePhone||(/^\+/.test(u.username||'')?u.username:'');}
  catch(e){const m=$('profMsg');m.className='msg err';m.textContent=tx('No se pudo cargar tu perfil: ','Could not load your profile: ')+e.message;}
}
$('profForm').onsubmit=async e=>{e.preventDefault();const m=$('profMsg');m.className='msg';m.textContent=tx('Guardando…','Saving…');
  const phone=$('pPhone').value.replace(/[\s()-]/g,'');
  if(phone&&!/^\+\d{8,15}$/.test(phone)){m.className='msg err';m.textContent=tx('Usa formato internacional, por ejemplo +5255…','Use international format, for example +1619…');return;}
  try{await api('/users/'+uid,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:{given:$('pGiven').value.trim(),family:$('pFamily').value.trim()},mobilePhone:phone||null})});
    m.className='msg ok';m.textContent=tx('Cambios guardados.','Changes saved.');
    const g=$('pGiven').value.trim();if(g){$('name').textContent=g;$('av').textContent=g[0].toUpperCase();$('av2').textContent=g[0].toUpperCase();$('mName').textContent=(g+' '+$('pFamily').value.trim()).trim();$('cname').textContent=g.toUpperCase();}
  }catch(err){m.className='msg err';m.textContent=err.message;}};

$('pwForm').onsubmit=async e=>{e.preventDefault();if(needStepUp())return;const m=$('pwMsg');m.className='msg';
  if($('pwNew').value!==$('pwConf').value){m.className='msg err';m.textContent=tx('Las contraseñas nuevas no coinciden.','The new passwords do not match.');return;}
  m.textContent=tx('Actualizando…','Updating…');
  try{await api('/users/'+uid+'/password',{method:'PUT',headers:{'Content-Type':'application/vnd.pingidentity.password.reset+json'},body:JSON.stringify({currentPassword:$('pwCur').value,newPassword:$('pwNew').value})});
    m.className='msg ok';m.textContent=tx('Contraseña actualizada.','Password updated.');$('pwForm').reset();
  }catch(err){m.className='msg err';m.textContent=err.message;}};

async function loadSessions(){
  const box=$('sesList');
  try{
    const j=await api('/users/'+uid+'/sessions');
    const list=(j&&j._embedded&&j._embedded.sessions)||[];
    box.innerHTML='';
    if(!list.length){box.innerHTML='<div class="load">'+tx('No hay sesiones activas.','No active sessions.')+'</div>';return;}
    list.forEach(s=>{
      const row=document.createElement('div');row.className='dev';
      const ic=document.createElement('div');ic.className='di';ic.textContent='▭';
      const t=document.createElement('div');t.className='dt';
      const b=document.createElement('b');
      const br=(s.browser&&[s.browser.name,s.browser.version].filter(Boolean).join(' '))||tx('Navegador','Browser');
      const os=(s.operatingSystem&&s.operatingSystem.name)||(s.device&&s.device.type)||'';
      b.textContent=[br,os].filter(Boolean).join(' · ');
      const cur=claims&&claims.sid&&s.id===claims.sid;
      if(cur){const g=document.createElement('span');g.className='tag';g.textContent=tx('Este dispositivo','This device');b.appendChild(g);}
      const sm=document.createElement('small');
      const loc=s.location&&[s.location.city,s.location.country].filter(Boolean).join(', ');
      const last=s.lastSignOn&&s.lastSignOn.at?new Date(s.lastSignOn.at):(s.createdAt?new Date(s.createdAt):null);
      sm.textContent=[loc,last?tx('Último acceso ','Last active ')+last.toLocaleString(L()?'en-US':'es-MX',{dateStyle:'medium',timeStyle:'short'}):''].filter(Boolean).join(' · ');
      t.append(b,sm);row.append(ic,t);
      if(!cur){const rm=document.createElement('button');rm.className='rm';rm.textContent=tx('Cerrar sesión','Sign out');rm.onclick=async()=>{rm.disabled=true;try{await api('/users/'+uid+'/sessions/'+s.id,{method:'DELETE'});loadSessions();}catch(e){rm.textContent=e.message;}};row.appendChild(rm);}
      box.appendChild(row);
    });
  }catch(e){box.innerHTML='';const m=document.createElement('div');m.className='msg err';m.textContent=tx('No se pudieron cargar tus sesiones: ','Could not load your sessions: ')+e.message;box.appendChild(m);}
}

document.getElementById('techBtn').onclick=()=>{const t=document.getElementById('techTbl');t.innerHTML='';
  const rows=[['iss',claims.iss],['sub',claims.sub],['aud',[].concat(claims.aud).join(', ')],['amr',(claims.amr||[]).join(', ')],['acr',claims.acr],['auth_time',claims.auth_time&&new Date(claims.auth_time*1000).toLocaleString()],['exp',claims.exp&&new Date(claims.exp*1000).toLocaleString()],['sid',claims.sid]];
  rows.forEach(([k,v])=>{if(!v)return;const tr=document.createElement('tr');const a=document.createElement('td');a.textContent=k;a.style.cssText='font-weight:700;padding:6px 12px 6px 0;vertical-align:top';const b=document.createElement('td');b.textContent=v;b.style.cssText='padding:6px 0;word-break:break-all;font-family:ui-monospace,Menlo,monospace;font-size:13px';tr.append(a,b);t.appendChild(tr);});
  document.getElementById('m-tech').classList.add('on');};
document.getElementById('logout').onclick=()=>{const idt=ss.get('pj_idt');ss.clear();location.replace("https://auth.pingone.com/"+ENV+"/as/signoff?"+(idt?"id_token_hint="+encodeURIComponent(idt)+"&":"")+"post_logout_redirect_uri="+encodeURIComponent(HOME));};
const goSec=e=>{e&&e.preventDefault();openSec('methods');};
document.getElementById('secBtn').onclick=goSec;
const av=document.getElementById('av'),menu=document.getElementById('menu');
const setMenu=o=>{menu.classList.toggle('on',o);av.setAttribute('aria-expanded',o);if(o)menu.querySelector('.mi').focus();};
av.onclick=e=>{e.stopPropagation();setMenu(!menu.classList.contains('on'));};
document.addEventListener('click',e=>{if(!menu.contains(e.target))setMenu(false);});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){setMenu(false);av.focus();}});
menu.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{setMenu(false);openSec(b.dataset.go);});
document.getElementById('logout2').onclick=()=>document.getElementById('logout').click();document.getElementById('addPk').style.display='none';
document.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>document.getElementById(b.dataset.open).classList.add('on'));
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>b.closest('.modal').classList.remove('on'));
document.querySelectorAll('.modal').forEach(m=>m.onclick=e=>{if(e.target===m)m.classList.remove('on')});
/* ---------- installable app ---------- */
try{if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');}catch(e){}
const $$=id=>document.getElementById(id);
function tabOn(id){document.querySelectorAll('.tb').forEach(b=>b.classList.toggle('on',b.id===id));}
$$('tbHome').onclick=()=>{show('home');tabOn('tbHome');};
$$('tbSec').onclick=()=>{openSec('methods');tabOn('tbSec');};
const _show=show;show=function(v){_show(v);tabOn(v==='sec'?'tbSec':'tbHome');};
const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const isIOS=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
let deferredInstall=null,instOff=false;try{instOff=localStorage.getItem('pj_inst_off')==='1'}catch(e){}
function instText(){$$('iD').textContent=deferredInstall?tx('Ábrela como app, sin la barra del navegador.','Open it like an app, without the browser bar.'):tx('Toca Compartir y luego "Agregar a pantalla de inicio".','Tap Share, then "Add to Home Screen".');}
function instShow(){if(standalone||instOff||!matchMedia('(max-width:860px)').matches)return;if(!isIOS&&!deferredInstall)return;instText();$$('iBtn').hidden=!deferredInstall;$$('inst').hidden=false;}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredInstall=e;instShow();});
$$('iBtn').onclick=async()=>{if(!deferredInstall)return;deferredInstall.prompt();try{await deferredInstall.userChoice}catch(e){}deferredInstall=null;$$('inst').hidden=true;};
$$('iX').onclick=()=>{$$('inst').hidden=true;try{localStorage.setItem('pj_inst_off','1')}catch(e){}};
addEventListener('appinstalled',()=>{$$('inst').hidden=true;});
setTimeout(instShow,1500);
const _setLang=setLang;setLang=function(l){_setLang(l);if(!$$('inst').hidden)instText();};


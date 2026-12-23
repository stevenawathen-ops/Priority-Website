// One button, "Message us": a phone opens a text to the company line, a computer opens an email.
// A tablet opens a text too; if nothing opens (some tablets can't text), the box also offers email. Why each rule is here: NOTES, "Every phone".
(function(){
var d=document,h=d.documentElement,ua=navigator.userAgent,TEL='+18134214787';
var touch=matchMedia('(pointer:coarse)').matches,points=navigator.maxTouchPoints||0;
var small=Math.min(screen.width,screen.height),big=Math.max(screen.width,screen.height);
var phoneShape=small<600||big/small<1.28;                 // a phone, or a fold opened flat (nearly square; tablets are longer)
var apple=/iPhone|iPod|iPad/.test(ua)||(/Macintosh/.test(ua)&&points>1);   // iPads, and iPhones asking for the desktop site, call themselves a Mac
var kind='pc';
if(/iPhone|iPod/.test(ua))kind='phone';
else if(/iPad/.test(ua))kind='tab';
else if(/Macintosh/.test(ua)&&points>1)kind=small<600?'phone':'tab';
else if(/Android/.test(ua))kind=/Mobile/.test(ua)||phoneShape?'phone':'tab';
else if(/Linux/.test(ua)&&!/CrOS/.test(ua)&&touch)kind=phoneShape?'phone':'tab';   // an Android asking for the desktop site calls itself Linux
else if(/Mobile/.test(ua))kind='phone';
var inApp=/FBAN|FBAV|FB_IAB|Instagram|TikTok|musical_ly|BytedanceWebview|Snapchat|LinkedInApp|Pinterest|; wv\)/.test(ua);   // the browser inside another app can block the texting app
h.classList.add('js',kind);
function smsLink(body){return 'sms:'+TEL+(body?(apple?'&':'?')+'body='+encodeURIComponent(body):'')}   // iPhone wants &body, Android wants ?body
d.querySelectorAll('a.msg.p').forEach(function(a){a.href=smsLink(a.dataset.bo)});
var timer;
function box(id){var x=d.getElementById(id);if(!x.open)x.showModal?x.showModal():x.setAttribute('open','')}
function fill(a){
 d.querySelectorAll('[data-go=sms]').forEach(function(x){x.href=smsLink(a.dataset.bo)});
 d.querySelectorAll('[data-go=mail]').forEach(function(x){x.href=a.parentNode.querySelector('.msg.c').href});
 d.querySelectorAll('[data-go=gmail]').forEach(function(x){x.href='https://mail.google.com/mail/?view=cm&fs=1&to='+encodeURIComponent(a.dataset.to)+'&su='+encodeURIComponent(a.dataset.su)+'&body='+encodeURIComponent(a.dataset.bo)});
}
d.addEventListener('click',function(e){
 var a=e.target.closest('a.msg');
 if(a){ // the link itself opens the texting or email app; the box is there for devices where nothing opens
  fill(a);
  if(a.classList.contains('c'))box('mailbox');
  else if(inApp){e.preventDefault();box('textbox')}
  else{clearTimeout(timer);timer=setTimeout(function(){if(d.visibilityState==='visible'&&d.hasFocus())box('textbox')},1800)}
  return}
 var c=e.target.closest('[data-copy]');
 if(c){var done=function(){c.textContent='Copied'},alt=function(){var r=d.createRange(),s=getSelection();r.selectNodeContents(c.closest('dialog').querySelector('.addr'));s.removeAllRanges();s.addRange(r);try{if(d.execCommand('copy'))done()}catch(_){}};
  if(navigator.clipboard)navigator.clipboard.writeText(c.dataset.copy).then(done,alt);else alt();return}
 if(e.target.closest('.x')||e.target.nodeName==='DIALOG')e.target.closest('dialog').close();
});
d.addEventListener('visibilitychange',function(){if(d.hidden)clearTimeout(timer)});
var bar=d.querySelector('.bar'),io=window.IntersectionObserver&&new IntersectionObserver(function(es){es.forEach(function(x){if(x.target.offsetParent)bar.classList.toggle('on',!x.isIntersecting)})});
window.watchButtons=function(){
 // the button that stays at the bottom starts the message the same way as the page's own button
 ['p','c'].forEach(function(k){var m=d.querySelector('main:not([hidden]) .hero .msg.'+k),b=bar.querySelector('.msg.'+k);if(m){b.href=m.href;b.dataset.bo=m.dataset.bo}});
 if(!io)return;io.disconnect();d.querySelectorAll('main:not([hidden]) .hero .msg').forEach(function(m){io.observe(m)})};
watchButtons();
})();

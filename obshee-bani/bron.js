// Заявка в баню. Страница задаёт window.BRON(c) -> {line,total,note,msg}
{
const $=i=>document.getElementById(i),q=s=>[...document.querySelectorAll(s)];
const iso=t=>new Date(t-t.getTimezoneOffset()*6e4).toISOString().slice(0,10);
const day=s=>new Date(s+'T12:00').toLocaleDateString('ru-RU',{weekday:'long',day:'numeric',month:'long'});
window.pl=(n,a,b,c)=>n+' '+(n%10==1&&n%100!=11?a:[2,3,4].includes(n%10)&&![12,13,14].includes(n%100)?b:c);
window.tg=n=>n.toLocaleString('ru-RU')+' ₸';
const now=new Date();$('a').min=iso(now);$('a').value=iso(now);
const num=(i,d)=>$(i)?Math.max(1,Math.floor(+$(i).value||d)):d;
function upd(){
 const a=$('a').value||iso(now),wd=new Date(a+'T12:00').getDay(),c={a,day:day(a),v:(wd==2?'во ':'в ')+day(a),wd,t:$('t').value||'18:00',h:num('h',2),g:num('g',2),z:q('[name=z]:checked')[0],x:q('[name=x]:checked').map(i=>i.value)};
 const r=window.BRON(c);$('line').textContent=r.line;$('total').textContent=r.total;$('inc').textContent=r.note;$('msg').textContent=r.msg;$('ok').textContent='';
}
$('form').addEventListener('input',upd);
$('form').addEventListener('submit',e=>{e.preventDefault();$('ok').textContent='Это пробная версия, ничего не отправлено. На готовом сайте здесь откроется WhatsApp бани с этой заявкой.'});
upd();
const bar=$('bar');if(bar)new IntersectionObserver(e=>bar.classList.toggle('off',e[0].isIntersecting)).observe($('bron'));
}

// Общая логика заявки. Страница задаёт window.BRON(ctx) -> {line,total,note,msg}
const $=i=>document.getElementById(i),iso=t=>new Date(t-t.getTimezoneOffset()*6e4).toISOString().slice(0,10),add=(s,k)=>{const t=new Date(s+'T12:00');t.setDate(t.getDate()+k);return iso(t)};
const pl=(n,a,b,c)=>n+' '+(n%10==1&&n%100!=11?a:[2,3,4].includes(n%10)&&![12,13,14].includes(n%100)?b:c),day=s=>new Date(s+'T12:00').toLocaleDateString('ru-RU',{day:'numeric',month:'long'}),tg=n=>n.toLocaleString('ru-RU')+' ₸';
const now=new Date(),today=iso(now);$('a').min=today;$('a').value=add(today,((5-now.getDay()+7)%7)||7);$('b').value=add($('a').value,1);
function upd(){
 const a=$('a').value||today;$('b').min=add(a,1);if(!$('b').value||$('b').value<=a)$('b').value=add(a,1);
 const b=$('b').value,n=Math.round((new Date(b)-new Date(a))/864e5),q=s=>[...document.querySelectorAll(s)];
 const r=window.BRON({a,b,n,nights:Array.from({length:n},(_,i)=>new Date(add(a,i)+'T12:00').getDay()),dom:q('[name=dom]:checked')[0],x:q('[name=x]:checked'),num:i=>Math.max(0,Math.floor(+$(i).value||0))});
 $('nights').textContent=r.line;$('total').textContent=r.total;$('inc').textContent=r.note;$('msg').textContent=r.msg;$('ok').textContent='';
}
$('form').addEventListener('input',upd);$('form').addEventListener('submit',e=>{e.preventDefault();$('ok').textContent=window.OK||'Это пробная версия, ничего не отправлено. На готовом сайте здесь откроется WhatsApp базы с этой заявкой.'});upd();
new IntersectionObserver(e=>$('bar').classList.toggle('off',e[0].isIntersecting)).observe($('bron'));

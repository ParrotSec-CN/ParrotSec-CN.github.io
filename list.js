'use strict';
const $=q=>document.querySelector(q), $$=q=>document.querySelectorAll(q)
const params=new URLSearchParams(location.search), form=$('form'), input=form.elements.q
const get=k=>params.get(k)||''
function link(changes={}) {
 const q=new URLSearchParams(params)
 q.delete('page')
 for(const [key,v] of Object.entries(changes)){
   if(!v || (key==='page'&&v===1))q.delete(key)
   else q.set(key,v)
 }
 return 'archive.html'+(q.size?'?'+q:'')
}
const category=Number(get('cat'))||0, year=get('year'), sort=get('sort')||'hot', author=get('author')
const query=get('q').trim(), terms=query.toLowerCase().split(/\s+/).filter(Boolean)
input.value=query
$('.mobilecat').value=category
$('#year').value=year
$('.mobilecat').onchange=e=>location.href=link({cat:+e.target.value})
$('#year').onchange=e=>location.href=link({year:e.target.value})
$$('[data-cat]').forEach(a=>{
 a.classList.toggle('on',+a.dataset.cat===category)
 a.href=link({cat:+a.dataset.cat})
})
$$('[data-sort]').forEach(a=>{
 a.classList.toggle('on',a.dataset.sort===sort)
 a.href=link({sort:a.dataset.sort})
})
function matches(t){
 if(category&&t.cat!==category || year&&!t.date.startsWith(year))return false
 if(!author&&!query)return true
 const title=[t.title,...(t.tags||[])].join(' ').toLowerCase()
 const hit=fullText[t.id].find(([n,name,text])=>{
    if(author&&name.toLowerCase()!==author.toLowerCase())return false
    const body=(name+' '+text).toLowerCase()
    return terms.every(term=>title.includes(term)||body.includes(term))
 })
 if(hit)t.hit=hit
 return !!hit
}
const list=topics.filter(matches)
list.sort((a,b)=>{
 const chronological=a.date.localeCompare(b.date)||a.id-b.id
 return sort==='new'?-chronological:sort==='old'?chronological:b.count-a.count||chronological
})
const size=10, last=Math.max(1,Math.ceil(list.length/size))
const page=Math.min(last,Math.max(1,parseInt(get('page'),10)||1))
const frame=list.slice((page-1)*size,page*size)
const summary=$('#summary')
if(author||query||year||category||!list.length){
 const clear=document.createElement('a')
 clear.href='archive.html'
 clear.textContent='清除筛选'
 summary.append((author?'作者 '+author+' · ':'')+(query?'“'+query+'” · ':'')+(list.length?list.length+' 个主题':'没有匹配的主题')+'　',clear)
}
const results=$('#results')
results.innerHTML=frame.map(t=>t.html).join('')
frame.forEach((t,i)=>{
 if(!t.hit)return
 const [n,name,text]=t.hit
 const row=results.children[i], detail=document.createElement('div')
 if(n>1)row.href=t.path+'#p'+n
 const pos=terms.map(q=>text.toLowerCase().indexOf(q)).find(x=>x>=0)||0
 const start=Math.max(0,pos-25)
 detail.className='excerpt'
 detail.textContent='#'+n+' '+name+'　'+(start?'…':'')+text.slice(start,start+100)+(text.length>start+100?'…':'')
 row.querySelector('.subject').append(detail)
})
$('.shuffle').disabled=!list.length
$('.shuffle').onclick=()=>location.href=list[Math.floor(Math.random()*list.length)].path
function pageLink(i,text){
 const a=document.createElement('a')
 a.href=link({page:i})
 a.textContent=text||i
 if(i===page){a.className='on';a.setAttribute('aria-current','page')}
 $('.pages').append(a)
}
if(page>1)pageLink(page-1,'‹ 上一页')
let prev=0
if(last>1)for(let i=1;i<=last;i++){
 if(i===1||i===last||Math.abs(i-page)<=1||i<=Math.min(4,6-page)||i>last-Math.max(0,4-(last-page))){
  if(prev && i-prev>1)$('.pages').append('…')
  pageLink(i)
  prev=i
 }
}
if(page<last)pageLink(page+1,'下一页 ›')

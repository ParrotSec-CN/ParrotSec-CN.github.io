try {document.documentElement.dataset.theme = localStorage.getItem('parrot-theme') || 'dark'} catch {}
document.addEventListener('DOMContentLoaded',()=>{
 const $=s=>document.querySelector(s), mode=$('.mode'), dialog=$('dialog[aria-label="查看原图"]')
 function theme(){
   const dark=document.documentElement.dataset.theme!=='light'
   mode.title=dark?'切换到浅色':'切换到深色'
   mode.setAttribute('aria-label',mode.title)
   mode.querySelector('use').setAttribute('href',dark?'#sun':'#moon')
 }
 mode.onclick=()=>{
   const root=document.documentElement
   root.dataset.theme=root.dataset.theme==='light'?'dark':'light'
   try{localStorage.setItem('parrot-theme',root.dataset.theme)}catch{}
   theme()
 }
 theme()
 if(!dialog)return
 const big=dialog.querySelector('img')
 document.addEventListener('click',e=>{
   const a=e.target.closest('a.photo')
   if(!a || e.metaKey || e.ctrlKey || e.shiftKey || !dialog.showModal)return
   e.preventDefault()
   big.src=dialog.querySelector('a').href=a.href
   big.alt=a.querySelector('img')?.alt||'原图'
   big.className=''
   dialog.showModal()
 })
 big.onclick=()=>big.classList.toggle('zoom')
 dialog.onclick=e=>{if(e.target===dialog || e.target.closest('button'))dialog.close()}
})

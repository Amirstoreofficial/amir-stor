/* Product 26: JS-driven float that bypasses conflicting stylesheet animation rules. */
(()=>{'use strict';
 const selector='#productGrid .product-card[data-product-detail="1022"] .product-visual img.product-photo';
 let frame=0,startedAt=0,items=[];
 const period=3800,amplitude=8;
 function sync(){
  const found=[...document.querySelectorAll(selector)];
  items=found;
  if(items.length&&!frame){startedAt=performance.now();frame=requestAnimationFrame(tick);}
  if(!items.length&&frame){cancelAnimationFrame(frame);frame=0;}
 }
 function tick(now){
  frame=0;
  if(document.visibilityState==='hidden'){items.forEach(img=>img.style.setProperty('transform','translate3d(0,0,0)','important'));return;}
  const phase=((now-startedAt)%period)/period;
  const offset=-amplitude*(.5-.5*Math.cos(phase*Math.PI*2));
  items=items.filter(img=>img.isConnected);
  for(const img of items){
   img.style.setProperty('transform','translate3d(0,'+offset.toFixed(2)+'px,0)','important');
  }
  if(items.length)frame=requestAnimationFrame(tick);
 }
 document.addEventListener('visibilitychange',()=>{
  if(document.visibilityState==='visible')sync();
  else if(frame){cancelAnimationFrame(frame);frame=0;items.forEach(img=>img.style.setProperty('transform','translate3d(0,0,0)','important'));}
 });
 const grid=document.getElementById('productGrid');
 if(grid)new MutationObserver(sync).observe(grid,{childList:true,subtree:true});
 sync();
 window.addEventListener('load',sync,{once:true});
})();
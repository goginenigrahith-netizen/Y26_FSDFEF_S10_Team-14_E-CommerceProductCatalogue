/* Wishlist page */
function renderWish(){
  const g=$('#grid'),l=wish.map(byId).filter(Boolean);
  $('#wishTxt').textContent=l.length?l.length+' saved piece'+(l.length===1?'':'s')+'. Tap a heart again to remove it.':'';
  if(!l.length){g.innerHTML='<div class="empty">Nothing saved yet.<br><a class="btn solid" href="shop.html" style="margin-top:26px"><span>Browse the shop</span><span class="arr">→</span></a></div>';return}
  fillGrid(g,l);
}
window.onWishChange=()=>setTimeout(renderWish,350);
renderWish();

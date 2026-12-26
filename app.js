const cart=[];const list=document.getElementById('cart');const total=document.getElementById('total');
document.querySelectorAll('[data-add]').forEach(b=>b.addEventListener('click',()=>{cart.push({n:b.dataset.add,p:+b.dataset.price});render();}));
function render(){list.innerHTML=cart.map(i=>`<li>${i.n} — ${i.p} €</li>`).join('')||'<li>Sin selección</li>';
total.textContent=cart.reduce((s,i)=>s+i.p,0)+' €';}render();
document.getElementById('form').addEventListener('submit',e=>{e.preventDefault();
document.getElementById('msg').textContent='Gracias, '+document.getElementById('nombre').value+'. Solicitud registrada (demo).';});

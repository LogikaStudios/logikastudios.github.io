const board=document.querySelector('#board'),next=document.querySelector('#next'),hint=document.querySelector('#hint'),result=document.querySelector('#result')
const rounds=[['b2','a4','c3','d2'],['d4','b3','c3','a4'],['a1','c2','a3','b2'],['c3','a2','b4','c1'],['b4','d3','c4','a1']]
let n=0
function draw(){
 const [start,answer,...others]=rounds[n]
 board.replaceChildren();result.textContent='';next.disabled=true;hint.disabled=false
 document.querySelector('#round').textContent='Reto '+(n+1)+' de '+rounds.length
 next.textContent=n===rounds.length-1?'Volver a jugar':'Siguiente reto'
 for(let i=0;i<16;i++){
 const sq='abcd'[i%4]+(4-Math.floor(i/4)),option=[answer,...others].includes(sq)
 const el=document.createElement(option?'button':'div')
 el.className='cell '+((i+Math.floor(i/4))%2?'dark':'')
 if(sq===start)el.innerHTML='<img src="media/CB.png" alt="Caballo en '+start+'">'
 if(option){el.textContent=sq;el.onclick=()=>{
 if(sq===answer){
 el.classList.add('win');result.textContent='¡Correcto! De '+start+' a '+answer+' hay un salto en L.'+(n===4?' Has completado los cinco retos.':'')
 for(const b of board.querySelectorAll('button'))b.disabled=true
 hint.disabled=true;next.disabled=false
 }else{el.classList.add('miss');el.disabled=true;result.textContent='A '+sq+' no llega en un salto. Prueba otra casilla.'}
 }}
 board.append(el)
 }
 hint.onclick=()=>result.textContent='Desde '+start+', busca una casilla en la columna '+answer[0].toUpperCase()+'.'
}
next.onclick=()=>{n=(n+1)%rounds.length;draw();board.querySelector('button').focus()}
draw()

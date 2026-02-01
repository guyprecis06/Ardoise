canvas=document.querySelector('canvas')
ctx=canvas.getContext('2d')
let lastX=0
 let lastY=0
 canvas.addEventListener('touchstart',(e)=>{
   lastX=e.offsetX
   lastY=e.offsetY
 })
canvas.addEventListener('touchmove',(e)=>{
  ctx.beginPath()
  ctx.moveTo(lastX,lastY)
  ctx.lineTo(e.touches[0].clientX-(window.innerWidth-380)/2,e.touches[0].clientY-(window.innerHeight-500)/2)
  ctx.linwWidth=3
  ctx.strokeStyle='white'
  ctx.stroke()
  lastX=e.touches[0].clientX-(window.innerWidth-380)/2
  lastY=e.touches[0].clientY-(window.innerHeight-500)/2
})
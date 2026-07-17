const s=document.getElementById('streak');
const p=document.getElementById('progress');
const t=document.getElementById('progressText');
let streak=Number(localStorage.getItem('streak'))||0;
function render(){s.textContent=streak;p.value=streak;t.textContent=`${streak} / 30 Days`;localStorage.setItem('streak',streak);}
render();
document.getElementById('checkBtn').onclick=()=>{if(streak<30)streak++;render();};
document.getElementById('urgeBtn').onclick=()=>{alert('Take a 10 minute walk, drink water, and come back.');};

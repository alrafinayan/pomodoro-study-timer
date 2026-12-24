let seconds=25*60,running=false,focus=true,cycles=0,timer=null;
const $=id=>document.getElementById(id);
function draw(){$("clock").textContent=`${String(Math.floor(seconds/60)).padStart(2,"0")}:${String(seconds%60).padStart(2,"0")}`;
 $("mode").textContent=focus?"Focus time":"Break time";
 $("cycles").textContent=`Completed focus sessions: ${cycles}`;}
function beep(){try{const ctx=new AudioContext();const o=ctx.createOscillator();o.frequency.value=880;o.connect(ctx.destination);o.start();o.stop(ctx.currentTime+0.4);}catch{}}
function tick(){if(seconds>0){seconds--;draw();return;}
 beep();if(focus){cycles++;focus=false;seconds=(cycles%4===0?15:5)*60;}else{focus=true;seconds=25*60;}draw();}
$("start").onclick=()=>{if(!running){running=true;timer=setInterval(tick,1000);}};
$("pause").onclick=()=>{running=false;clearInterval(timer);};
$("reset").onclick=()=>{running=false;clearInterval(timer);focus=true;seconds=25*60;draw();};
draw();

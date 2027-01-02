/**
 * Runs as soon as the loader is read, before the rest of the site's scripts arrive, so the
 * count starts straight away instead of waiting on a black screen.
 */
const runCount = `(function(){
var d=document,l=d.currentScript.previousElementSibling,line=l.querySelector('.loader-line'),label=l.querySelector('.loader-label'),count=l.querySelector('.loader-count'),video=l.querySelector('video'),start=0;
video.muted=true;var p=video.play();if(p)p.catch(function(){});
function step(now){
if(!start)start=now;
var t=Math.min((now-start)/1500,1),n=Math.round((1-Math.pow(1-t,2.2))*100);
line.style.width=label.style.left=n+'%';count.textContent=(n<10?'0':'')+n;
if(t<1)return requestAnimationFrame(step);
setTimeout(function(){l.classList.add('loader--exit');setTimeout(function(){l.style.display='none';video.pause()},650)},120)
}
requestAnimationFrame(step)})()`

export default function Loader() {
  return (
    <>
      <div className="loader" suppressHydrationWarning>
        <div className="loader-track">
          <div className="loader-line" suppressHydrationWarning />
          <span className="loader-label" suppressHydrationWarning>FOLDE STUDIO</span>
        </div>
        <div className="loader-panel-wrap">
          <video
            className="loader-panel-img"
            src="/loader-panel.mp4"
            poster="/loader-panel.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            suppressHydrationWarning
          />
        </div>
        <span className="loader-count" aria-hidden="true" suppressHydrationWarning>00</span>
      </div>
      <script dangerouslySetInnerHTML={{ __html: runCount }} />
    </>
  )
}

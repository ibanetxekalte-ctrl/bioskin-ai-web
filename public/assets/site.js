document.addEventListener("DOMContentLoaded",()=>{
  const menu=document.querySelector(".menu-toggle"), nav=document.querySelector(".nav");
  menu?.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));});
  nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu?.setAttribute("aria-expanded","false");}));
  document.getElementById("year").textContent=new Date().getFullYear();
  const url=(window.BIOSKIN_CONFIG&&window.BIOSKIN_CONFIG.videoUrl)||"";
  const video=document.getElementById("bioskin-video"), source=document.getElementById("bioskin-video-source");
  const frame=document.getElementById("video-frame"), status=document.getElementById("video-status");
  if(url && video && source){source.src=url;video.load();frame.classList.add("ready");status.textContent="Vídeo conectado desde Cloudflare R2";}
  video?.addEventListener("error",()=>{frame.classList.remove("ready");status.textContent="No se ha podido cargar el vídeo. Comprueba el enlace público de R2.";});
});
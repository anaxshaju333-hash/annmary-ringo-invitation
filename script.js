const weddingDate = new Date("2027-01-17T12:05:00+05:30");
function updateCountdown(){
  const diff = weddingDate.getTime() - Date.now();
  const values = diff <= 0 ? [0,0,0,0] : [
    Math.floor(diff/86400000),
    Math.floor((diff%86400000)/3600000),
    Math.floor((diff%3600000)/60000),
    Math.floor((diff%60000)/1000)
  ];
  ["days","hours","minutes","seconds"].forEach((id,i)=>document.getElementById(id).textContent=values[i]);
}
updateCountdown(); setInterval(updateCountdown,1000);

document.getElementById("rsvpForm").addEventListener("submit", e=>{
  e.preventDefault();
  const name=document.getElementById("guestName").value.trim();
  const phone=document.getElementById("guestPhone").value.trim() || "Not provided";
  const attendance=document.getElementById("attendance").value;
  const count=document.getElementById("guestCount").value;
  const message=document.getElementById("guestMessage").value.trim() || "None";
  const body=`RSVP – Annmary & Ringo\nName: ${name}\nMobile: ${phone}\nAttendance: ${attendance}\nNumber of guests: ${count}\nMessage: ${message}`;
  document.getElementById("rsvpStatus").textContent="Your RSVP message is ready. Choose the hosts or family contact in WhatsApp and send it.";
  window.open("https://wa.me/?text="+encodeURIComponent(body),"_blank","noopener");
});
document.getElementById("shareButton").addEventListener("click", async()=>{
  const shareData={title:"Annmary & Ringo – Betrothal & Wedding",text:"Please join us in celebrating Annmary Shaju and Ringo Baby in January 2027.",url:location.href};
  if(navigator.share){try{await navigator.share(shareData)}catch(err){}}
  else {try{await navigator.clipboard.writeText(shareData.text+" "+shareData.url);alert("Invitation link copied. You can now share it on WhatsApp.")}catch(err){alert("Copy this page URL to share the invitation.")}}
});

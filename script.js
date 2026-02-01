const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const message = document.getElementById("message");
const shareBtn = document.getElementById("shareBtn");

// NO button runs away
function moveButton() {
  const box = document.querySelector(".buttons");
  const maxX = box.offsetWidth - noBtn.offsetWidth;
  const maxY = box.offsetHeight - noBtn.offsetHeight;

  noBtn.style.left = Math.random() * maxX + "px";
  noBtn.style.top = Math.random() * maxY + "px";
}

noBtn.addEventListener("mouseover", moveButton);
noBtn.addEventListener("touchstart", moveButton);

// YES button
yesBtn.addEventListener("click", () => {
  message.innerText = "YAYYY 💕 I knew it!";
  noBtn.style.display = "none";
  shareBtn.style.display = "inline-block";
});

// COPY LINK
shareBtn.addEventListener("click", () => {
  const link = window.location.href;

  navigator.clipboard.writeText(link).then(() => {
    shareBtn.innerText = "✅ Link copied! Send it 💕";
  });
});
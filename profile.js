const profileIntro = document.getElementById("profileIntro");
const introSeenKey = "redoorProfileIntroSeen";
const skipIntroFromNavigation = new URLSearchParams(window.location.search).has("skipIntro");

function hideProfileIntro() {
  if (!profileIntro || profileIntro.classList.contains("is-hidden")) return;

  profileIntro.classList.add("is-hidden");
}

let hasSeenIntro = false;

try {
  hasSeenIntro = sessionStorage.getItem(introSeenKey) === "true";
  
} catch {
  // 내부 메뉴 이동은 URL 표시로도 인트로를 건너뜁니다.
}

if (profileIntro && (hasSeenIntro || skipIntroFromNavigation || window.RedoorFan?.intro() === false)) {
  profileIntro.classList.add("is-hidden");
} else if (profileIntro) {
  const images = [...profileIntro.querySelectorAll(".intro-photo")];
  let timeout;
  const ready = Promise.all(images.map(async img => {
    if (img.decode) await img.decode();
    else if (!img.complete) await new Promise((resolve, reject) => {
      img.addEventListener("load", resolve, {once:true});
      img.addEventListener("error", reject, {once:true});
    });
    if (!img.naturalWidth) throw new Error("Intro image unavailable");
  }));
  timeout = window.setTimeout(hideProfileIntro, 8000);
  ready.then(() => {
    if (profileIntro.classList.contains("is-hidden")) return;
    clearTimeout(timeout);
    profileIntro.classList.add("is-ready");
    try { sessionStorage.setItem(introSeenKey, "true"); } catch {}
    window.setTimeout(hideProfileIntro, 2500);
  }).catch(() => { clearTimeout(timeout); hideProfileIntro(); });
  profileIntro.addEventListener("click", hideProfileIntro, { once: true });
  profileIntro.addEventListener("touchstart", hideProfileIntro, { once: true, passive: true });
  profileIntro.addEventListener("wheel", hideProfileIntro, { once: true, passive: true });
}

if (skipIntroFromNavigation) {
  window.history.replaceState({}, "", window.location.pathname);
}

document.querySelectorAll(".member-photo-frame[data-images]").forEach((frame) => {
  const photo = frame.querySelector(".member-photo");
  const previousButton = frame.querySelector(".photo-prev");
  const nextButton = frame.querySelector(".photo-next");
  const memberName = frame.dataset.member || "멤버";
  const images = frame.dataset.images.split("|").filter(Boolean);
  let currentIndex = 0;
  let touchStartX = null;

  if (!photo || images.length < 2) {
    previousButton?.remove();
    nextButton?.remove();
    return;
  }

  function showPhoto(index) {
    currentIndex = (index + images.length) % images.length;
    photo.src = images[currentIndex];
    photo.alt = `${memberName} 사진 ${currentIndex + 1}`;
  }

  previousButton.addEventListener("click", () => showPhoto(currentIndex - 1));
  nextButton.addEventListener("click", () => showPhoto(currentIndex + 1));

  frame.addEventListener(
    "touchstart",
    (event) => {
      touchStartX = event.changedTouches[0].clientX;
    },
    { passive: true }
  );

  frame.addEventListener(
    "touchend",
    (event) => {
      if (touchStartX === null) return;

      const distance = event.changedTouches[0].clientX - touchStartX;
      touchStartX = null;

      if (Math.abs(distance) < 35) return;
      showPhoto(currentIndex + (distance < 0 ? 1 : -1));
    },
    { passive: true }
  );
});

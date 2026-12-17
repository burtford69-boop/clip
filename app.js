const modal = document.querySelector("#uploadModal");
const newProject = document.querySelector("#newProject");
const createCard = document.querySelector("#createCard");
const modalClose = document.querySelector("#modalClose");
const urlForm = document.querySelector("#urlForm");
const videoUrl = document.querySelector("#videoUrl");
const urlError = document.querySelector("#urlError");
const uploadProgress = document.querySelector("#uploadProgress");
const progressBar = document.querySelector("#progressBar");
const progressPercent = document.querySelector("#progressPercent");
const fileName = document.querySelector("#fileName");
const toast = document.querySelector("#toast");

function openModal() {
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  setTimeout(() => {
    uploadProgress.classList.remove("visible");
    progressBar.style.width = "0%";
    progressPercent.textContent = "0%";
    fileName.textContent = "Importing video...";
    urlError.classList.remove("visible");
    videoUrl.value = "";
  }, 250);
}

newProject.addEventListener("click", openModal);
createCard.addEventListener("click", openModal);
modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
});

urlForm.addEventListener("submit", (event) => {
  event.preventDefault();
  let parsedUrl;
  try {
    parsedUrl = new URL(videoUrl.value.trim());
  } catch {
    parsedUrl = null;
  }
  if (!parsedUrl || !["http:", "https:"].includes(parsedUrl.protocol)) {
    urlError.classList.add("visible");
    videoUrl.focus();
    return;
  }

  urlError.classList.remove("visible");
  handleUrl(parsedUrl.href);
});

videoUrl.addEventListener("input", () => urlError.classList.remove("visible"));

function handleUrl(url) {
  fileName.textContent = "Importing video...";
  uploadProgress.classList.add("visible");
  let progress = 0;
  const timer = setInterval(() => {
    progress += Math.floor(Math.random() * 9) + 5;
    if (progress >= 100) {
      progress = 100;
      clearInterval(timer);
      progressPercent.textContent = "100%";
      progressBar.style.width = "100%";
      setTimeout(() => {
        closeModal();
        showToast("Project created — AI is finding clips");
      }, 500);
      return;
    }
    progressPercent.textContent = `${progress}%`;
    progressBar.style.width = `${progress}%`;
  }, 180);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  setTimeout(() => toast.classList.remove("visible"), 2600);
}

document.querySelectorAll(".card-preview").forEach((card) => {
  card.addEventListener("click", () => showToast("Opening project..."));
});

document.querySelectorAll(".view-button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".view-button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    document.querySelector("#projectGrid").classList.toggle("list", button.dataset.view === "list");
  });
});

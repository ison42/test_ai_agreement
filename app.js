const phone = document.querySelector(".phone");
const agreementBar = document.querySelector(".agreement-bar");
const agreementButtons = document.querySelectorAll(".agreement-button");
const actionButtons = document.querySelectorAll(".action-button");
const toast = document.querySelector(".toast");

let protocolDone = false;
let toastTimer;

function shakeAgreement() {
  agreementBar.classList.remove("shake");
  void agreementBar.offsetWidth;
  agreementBar.classList.add("shake");
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 1400);
}

actionButtons.forEach((button) => {
  button.addEventListener("click", (event) => {
    if (protocolDone) {
      showToast("按钮已响应");
      return;
    }

    event.preventDefault();
    event.stopPropagation();
    shakeAgreement();
  });
});

agreementButtons.forEach((button) => {
  button.addEventListener("click", () => {
    protocolDone = true;
    phone.classList.add("protocol-done");
    showToast(button.dataset.choice === "agree" ? "已同意协议" : "已拒绝协议");
  });
});

agreementBar.addEventListener("animationend", () => {
  agreementBar.classList.remove("shake");
});

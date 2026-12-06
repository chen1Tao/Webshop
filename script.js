const signInBtn = document.getElementById("signin-btn");
const authStatus = document.getElementById("auth-status");
let isSignedIn = false;

if (signInBtn && authStatus) {
  signInBtn.addEventListener("click", () => {
    isSignedIn = !isSignedIn;
    if (isSignedIn) {
      signInBtn.textContent = "Sign out";
      authStatus.hidden = false;
      authStatus.textContent = "Angemeldet als student@example.at (Konto-Status: Free – Pro-Upgrade verfügbar).";
    } else {
      signInBtn.textContent = "Sign in";
      authStatus.hidden = true;
      authStatus.textContent = "";
    }
  });
}

const shopStatus = document.getElementById("shop-status");
const clickwrapDialog = document.getElementById("clickwrap-dialog");
const clickwrapForm = document.getElementById("clickwrap-form");
const clickwrapPlanInfo = document.getElementById("clickwrap-plan-info");
const clickwrapCheckbox = document.getElementById("clickwrap-checkbox");
const clickwrapConfirm = document.getElementById("clickwrap-confirm");
const clickwrapCancel = document.getElementById("clickwrap-cancel");
let selectedPlan = "";

if (clickwrapDialog && shopStatus) {
  document.querySelectorAll("[data-plan]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedPlan = button.getAttribute("data-plan");
      clickwrapPlanInfo.textContent = `Ausgewählte Option: ${selectedPlan}`;
      clickwrapCheckbox.checked = false;
      clickwrapConfirm.disabled = true;
      clickwrapDialog.showModal();
    });
  });

  clickwrapCheckbox.addEventListener("change", () => {
    clickwrapConfirm.disabled = !clickwrapCheckbox.checked;
  });

  clickwrapCancel.addEventListener("click", () => {
    clickwrapDialog.close();
  });

  clickwrapDialog.addEventListener("click", (event) => {
    if (event.target === clickwrapDialog) {
      clickwrapDialog.close();
    }
  });

  clickwrapForm.addEventListener("submit", () => {
    shopStatus.textContent = `Lizenzbedingungen akzeptiert – Aktion gestartet: „${selectedPlan}“ (Mock-Vorgang im Webshop simuliert).`;
  });
}

const cookieBanner = document.getElementById("cookie-banner");
document.querySelectorAll("[data-cookie]").forEach((button) => {
  button.addEventListener("click", () => {
    cookieBanner.hidden = true;
  });
});
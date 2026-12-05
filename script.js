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
document.querySelectorAll("[data-plan]").forEach((button) => {
  button.addEventListener("click", () => {
    const plan = button.getAttribute("data-plan");
    shopStatus.textContent = `Aktion gestartet: „${plan}“ (Mock-Vorgang im Webshop simuliert).`;
  });
});

const cookieBanner = document.getElementById("cookie-banner");
document.querySelectorAll("[data-cookie]").forEach((button) => {
  button.addEventListener("click", () => {
    cookieBanner.hidden = true;
  });
});
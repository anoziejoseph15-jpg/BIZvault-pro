// BIZvault Pro - app.js - LIVE MODE
const PAYSTACK_PUBLIC_KEY = "pk_live_e7b7d8b7de80a565bb73f79030d7b0c29f193c78";

// --- VAULT BALANCE ---
function getBalance() {
  return Number(localStorage.getItem("vaultBalance") || 0);
}

function saveBalance(balance) {
  localStorage.setItem("vaultBalance", balance);
  const el = document.getElementById("balance");
  if (el) el.innerText = "₦" + balance.toLocaleString();
}

// --- PAYSTACK DEPOSIT - LIVE ---
function depositWithPaystack(amt) {
  amt = Number(amt);
  if (!amt || amt < 100) {
    alert("Minimum deposit is ₦100");
    return;
  }

  let handler = PaystackPop.setup({
    key: PAYSTACK_PUBLIC_KEY, // LIVE KEY
    email: "customer@bizvault.com", // we go change to real user email for backend
    amount: amt * 100, // Paystack uses kobo
    currency: "NGN",
    ref: "BIZ-" + Math.floor(Math.random() * 1000000000 + 1),
    callback: function(response) {
      // Payment successful
      let balance = getBalance() + amt;
      saveBalance(balance);
      alert("Deposit successful! Ref: " + response.reference);
      if (document.getElementById("history")) {
        document.getElementById("history").innerText += "\n+ ₦" + amt + " Deposit - " + response.reference;
      }
    },
    onClose: function() {
      alert("Payment window closed");
    }
  });
  handler.openIframe();
}

function doDeposit() {
  let amt = Number(document.getElementById("amount").value);
  depositWithPaystack(amt);
}

function withdraw() {
  let amt = Number(document.getElementById("amount").value);
  let balance = getBalance();
  if (amt > balance) {
    alert("Insufficient balance");
    return;
  }
  balance = balance - amt;
  saveBalance(balance);
  alert("Withdraw successful");
}

// Load balance when page opens
document.addEventListener("DOMContentLoaded", () => {
  saveBalance(getBalance());
});
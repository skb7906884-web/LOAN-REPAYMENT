
const customerInput = document.getElementById("customer");
const amountInput = document.getElementById("amount");
const upiInput = document.getElementById("upiId");

const generateBtn = document.getElementById("generateBtn");
const qrSection = document.getElementById("qrSection");
const utrSection = document.getElementById("utrSection");

const params = new URLSearchParams(window.location.search);

customerInput.value = params.get("customer") || "";
amountInput.value = params.get("amount") || "";
upiInput.value = params.get("upi") || "";

let paymentLink = "";

generateBtn.addEventListener("click", function () {
  const customer = customerInput.value.trim();
  const amount = Number(amountInput.value);
  const upi = upiInput.value.trim();

  if (!customer) {
    alert("Please enter customer name.");
    return;
  }

  if (!Number.isFinite(amount) || amount <= 0) {
    alert("Please enter a valid payment amount.");
    return;
  }

  if (!/^[^@\s]+@[^@\s]+$/.test(upi)) {
    alert("Please enter a valid UPI ID.");
    return;
  }

  if (typeof QRCode === "undefined") {
    alert("QR Code library could not load. Please check your internet connection.");
    return;
  }

  const upiParams = new URLSearchParams({
    pa: upi,
    pn: "LOAN REPAYMENT",
    am: amount.toFixed(2),
    cu: "INR",
    tn: "Loan Repayment"
  });

  paymentLink = "upi://pay?" + upiParams.toString();

  document.getElementById("displayCustomer").textContent = customer;
  document.getElementById("displayAmount").textContent = "₹" + amount.toFixed(2);
  document.getElementById("displayUpi").textContent = upi;

  const qrBox = document.getElementById("qrcode");
  qrBox.innerHTML = "";

  new QRCode(qrBox, {
    text: paymentLink,
    width: 220,
    height: 220,
    correctLevel: QRCode.CorrectLevel.H
  });

  qrSection.classList.remove("hidden");
  utrSection.classList.remove("hidden");
});

document.getElementById("payBtn").addEventListener("click", function () {
  if (paymentLink) {
    window.location.href = paymentLink;
  }
});

document.getElementById("downloadQrBtn").addEventListener("click", function () {
  const qrBox = document.getElementById("qrcode");
  const canvas = qrBox.querySelector("canvas");
  const img = qrBox.querySelector("img");

  let imageUrl = "";

  if (canvas) {
    imageUrl = canvas.toDataURL("image/png");
  } else if (img) {
    imageUrl = img.src;
  }

  if (!imageUrl) {
    alert("Please generate the QR code first.");
    return;
  }

  const link = document.createElement("a");
  link.href = imageUrl;
  link.download = "loan-repayment-qr.png";
  link.click();
});

document.getElementById("copyLinkBtn").addEventListener("click", async function () {
  if (!paymentLink) {
    alert("Please generate the QR code first.");
    return;
  }

  try {
    await navigator.clipboard.writeText(paymentLink);
    alert("UPI payment link copied!");
  } catch (error) {
    prompt("Copy this UPI payment link:", paymentLink);
  }
});

document.getElementById("submitUtrBtn").addEventListener("click", function () {
  const utr = document.getElementById("utrInput").value.trim();
  const message = document.getElementById("utrMessage");

  if (!/^\d{12}$/.test(utr)) {
    message.textContent = "Please enter a valid 12-digit UTR number.";
    return;
  }

  message.textContent =
    "UTR entered, but it has NOT been sent to the website owner. Payment is not verified. Please contact the payment receiver for verification.";
});

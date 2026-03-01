document.addEventListener("DOMContentLoaded", function () {
  const pageAll = document.querySelectorAll(".pageAll");
  const allTabs = document.querySelectorAll(".allTabs");

  pageAll.forEach((btn) => {
    btn.addEventListener("click", function () {
      const pageName = this.id.replace("btn-", "");
      pageAll.forEach((b) => b.classList.remove("active"));
      allTabs.forEach((tab) => tab.classList.add("hidden"));
      document
        .querySelectorAll(".card-blue")
        .forEach((c) => c.classList.add("hidden"));
      this.classList.add("active");
      const activeTab = document.getElementById(pageName);

      if (activeTab) {
        activeTab.classList.remove("hidden");

        const card = activeTab.querySelector(".card-blue");
        if (card) card.classList.remove("hidden");
      }

      if (pageName === "kredit") updateKredit();
      if (pageName === "deposit") updateDeposit();
      if (pageName === "avtomobil") updateAvtomobil();
      if (pageName === "ipoteka") updateIpoteka();
    });
  });
  document.getElementById("btn-kredit").click();
  updateKredit();
  loadDeposit();
  loadAvtomobil();
  loadipoteka();
});

/* =========================
   KREDIT
========================= */

function updateKredit() {
  let mebleg = document.getElementById("mebleg");
  let vaxt = document.getElementById("vaxt");
  let faiz = document.getElementById("faiz");
  let ntc = document.getElementById("ntc");

  function calculate() {
    let x = (mebleg.value * (1 + faiz.value / 100)) / vaxt.value;

    ntc.innerHTML = `
      <h3 class="text-xl text-white">Aylıq kredit ödənişi</h3>
      <div class="mt-2 text-4xl text-white leading-relaxed">
        ${x.toFixed(2)} ₼
      </div>
    `;
  }

  mebleg.oninput = calculate;
  vaxt.oninput = calculate;
  faiz.oninput = calculate;

  calculate();
}

/* =========================
   DEPOZIT
========================= */

let depositDefault = {
  timeType: "btnMonth",
  valyuta: "AZN",
  selectedTime: 3,
  price: 10000,
};

function loadDeposit() {
  const timeBtns = document.querySelectorAll(".deposit-time-btn");
  const valyutaBtns = document.querySelectorAll(".deposit-valyuta-btn");
  const priceInput = document.querySelector("#price");

  timeBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      timeBtns.forEach((b) => b.classList.remove("active"));
      this.classList.add("active");
      depositDefault.timeType = this.id;
      createDepositTimeBtn();
      updateDeposit();
    });
  });

  valyutaBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      valyutaBtns.forEach((b) => b.classList.remove("active"));
      this.classList.add("active");

      depositDefault.valyuta = this.id === "btnAZN" ? "AZN" : "USD";

      document
        .querySelectorAll(".valyuta-symbol")
        .forEach(
          (s) => (s.textContent = depositDefault.valyuta === "AZN" ? "₼" : "$"),
        );

      createDepositTimeBtn();
      updateDeposit();
    });
  });

  priceInput.oninput = function () {
    depositDefault.price = parseFloat(this.value);
    updateDeposit();
  };

  createDepositTimeBtn();
  updateDeposit();
}

function createDepositTimeBtn() {
  const container = document.querySelector(".deposit-time-container");
  container.innerHTML = "";

  let options =
    depositDefault.timeType === "btnMonth"
      ? [3, 6, 12, 18, 24, 36]
      : depositDefault.valyuta === "AZN"
        ? [1, 3, 6, 12, 18, 24, 36]
        : [1, 3, 6, 12, 18];
        
  if (!options.includes(depositDefault.selectedTime)) {
    depositDefault.selectedTime = options[0];
  }

  options.forEach((time) => {
    const btn = document.createElement("button");
    btn.className = "deposit-muddet-btn px-2 py-1 border rounded-lg text-sm";

    btn.textContent =
      depositDefault.timeType === "btnMonth" ? time + " Ay" : time + " İl";

    if (time === depositDefault.selectedTime) {
      btn.classList.add("border-blue-500", "bg-blue-50");
    } else {
      btn.classList.add("border-gray-300");
    }

    btn.onclick = function () {
      document.querySelectorAll(".deposit-muddet-btn").forEach((b) => {
        b.classList.remove("border-blue-500", "bg-blue-50");
        b.classList.add("border-gray-300");
      });

      this.classList.remove("border-gray-300");
      this.classList.add("border-blue-500", "bg-blue-50");

      depositDefault.selectedTime = time;
      updateDeposit();
    };

    container.appendChild(btn);
  });
}

function updateDeposit() {
  const price = depositDefault.price;
  const amountAzn = depositDefault.valyuta === "AZN" ? price : price * 1.7;

  let month =
    depositDefault.timeType === "btnMonth"
      ? depositDefault.selectedTime
      : depositDefault.selectedTime * 12;

  let faiz = 0.1;

  const interestAzn = (amountAzn * faiz * month) / 12;
  const interest =
    depositDefault.valyuta === "AZN" ? interestAzn : interestAzn / 1.7;

  const ayInterest = interest / month;
  const symbol = depositDefault.valyuta === "AZN" ? "₼" : "$";

  document.querySelector(".price-display").textContent =
    price.toLocaleString("az-AZ") + " " + symbol;

  document.querySelector(".price-umumi").textContent =
    interest.toFixed(2) + " " + symbol;

  document.querySelector(".faiz-aylig").textContent =
    ayInterest.toFixed(2) + " " + symbol;

  document.querySelector(".faiz-derece").textContent =
    (faiz * 100).toFixed(1) + "%";
}

/* =========================
   AVTOMOBIL KREDITI
========================= */
let carDefault = {
  type: "elektrik",
};

const faizType = {
  elektrik: 0.08,
  hibrid: 0.1,
  diğer: 0.12,
};

function loadAvtomobil() {
  const carBtn = document.querySelectorAll(".car-type-btn");
  carBtn.forEach((btn, index) => {
    if (index === 0) {
      btn.classList.add("active");
    }
    btn.addEventListener("click", function () {
      carBtn.forEach((d) => {
        d.classList.remove("active");
        this.classList.add("active");
        carDefault.type = this.getAttribute("id");
        updateAvtomobil();
      });
    });
  });
  const inputPrice = document.querySelector(".input-price");
  const inputPercent = document.querySelector(".input-percent");
  const inputDate = document.querySelector(".input-date");

  inputPrice.addEventListener("input", updateAvtomobil);
  inputPercent.addEventListener("input", updateAvtomobil);
  inputDate.addEventListener("input", updateAvtomobil);
  updateAvtomobil();
}

function updateAvtomobil() {
  const priceInput = parseFloat(document.querySelector(".input-price").value);
  const percentInput =
    parseFloat(document.querySelector(".input-percent").value) / 100;
  const dateInput = parseFloat(document.querySelector(".input-date").value);
  const faiz = faizType[carDefault.type] || 0.1;

  const firstPay = priceInput * percentInput;
  const loadAmount = priceInput - firstPay;
  const komisya = Math.max(loadAmount * 0.05, 20);
  const monthFaiz = faiz / 12;

  const pow = Math.pow(1 + monthFaiz, dateInput);
  monthPay = (loadAmount * (monthFaiz * pow)) / (pow - 1);

  const totalPay = monthPay * dateInput + komisya;

  document.querySelector(".input-price-display").textContent =
    priceInput.toLocaleString("az-AZ") + " ₼";
  document.querySelector(".input-percent-display").textContent =
    (percentInput * 100).toFixed(0) + " %";
  document.querySelector(".input-date-display").textContent = dateInput + " ay";

  document.querySelector(".value-pay").textContent = monthPay.toFixed(2) + " ₼";
  document.querySelector(".amount-pay").textContent =
    loadAmount.toFixed(0) + " ₼";
  document.querySelector(".faiz-pay").textContent =
    (faiz * 100).toFixed(0) + " %";
  document.querySelector(".kom-pay").textContent = komisya.toFixed(0) + " ₼";
  document.querySelector(".total-pay").textContent = totalPay.toFixed(2) + " ₼";
}

function calcFaiz() {
  let x = (mebleg.value * (1 + faiz.value / 100)) / vaxt.value;

  ntc.innerHTML = `
      <h3 class="text-xl text-white">Aylıq kredit ödənişi</h3>
      <div class="mt-2 text-4xl text-white leading-relaxed">
        ${x.toFixed(2)} ₼
      </div>
    `;
}

let ipotekaDefault = {
  faiz: 4,
};

function loadipoteka() {
  const ipBtn = document.querySelectorAll(".faizBtn");
  ipBtn.forEach((btn, index) => {
    if (index === 0) {
      btn.classList.add("btn-yc");
    }
    btn.addEventListener("click", function () {
      ipBtn.forEach((e) => {
        e.classList.remove("btn-yc");
        this.classList.add("btn-yc");
        ipotekaDefault.faiz = parseFloat(this.getAttribute("id"));
        document.querySelector(".faizBtn").value = ipotekaDefault.faiz;
        updateIpoteka();
      });
    });
  });

  const ipoPrice = document.querySelector(".ipoPrice");
  const ipoPercent = document.querySelector(".ipoDate");
  const ipBtns = document.querySelector(".faizBtn");

  ipoPrice.addEventListener("input", updateIpoteka);
  ipoPercent.addEventListener("input", updateIpoteka);
  ipBtns.addEventListener("input", function () {
    ipotekaDefault.faiz = parseFloat(this.value);
    document.querySelectorAll(".faizBtn").forEach((z) => {
      z.classList.remove("border-blue-500", "bg-blue-50");
    });
    updateIpoteka();
  });
}
function updateIpoteka() {
  const priceIp = parseFloat(document.querySelector(".ipoPrice").value);
  const dateIp = parseInt(document.querySelector(".ipoDate").value);
  const yearFaiz = ipotekaDefault.faiz;
  const months = dateIp * 12;
  const monthFaiz = yearFaiz / 100 / 12;

  let monthPayment = 0;
  if (monthFaiz > 0) {
    monthPayment =
      (priceIp * monthFaiz * Math.pow(1 + monthFaiz, months)) /
      (Math.pow(1 + monthFaiz, months) - 1);
  } else {
    monthPayment = priceIp / months;
  }

  document.querySelector(".ipDisplay").textContent =
    priceIp.toLocaleString("az-AZ") + " ";
  document.querySelector(".ipoDateDisplay").textContent = dateIp + " ";

  document.querySelector(".ipValue").textContent =
    monthPayment.toFixed(2) + " ₼";
  document.querySelector(".ipprice").textContent =
    priceIp.toLocaleString("az-AZ") + " ₼";
  document.querySelector(".ipfaiz").textContent = yearFaiz.toFixed(1) + " %";
}

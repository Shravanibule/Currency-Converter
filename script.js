const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector("select[name='from']");
const toCurr = document.querySelector("select[name='to']");
const msg = document.querySelector(".msg");
const swapBtn = document.getElementById("swap-btn");

// Populate dropdowns
for (let select of dropdowns) {
  for (let currCode in countryList) {
    let option = document.createElement("option");
    option.value = currCode;
    option.innerText = currCode;

    if (select.name === "from" && currCode === "USD") option.selected = true;
    if (select.name === "to" && currCode === "INR") option.selected = true;

    select.append(option);
  }

  select.addEventListener("change", (e) => updateFlag(e.target));
}

// Update flag images
function updateFlag(select) {
  const countryCode = countryList[select.value];
  const img = select.parentElement.querySelector("img");
  img.src = `https://flagsapi.com/${countryCode}/flat/64.png`;
}

// Swap currencies
swapBtn.addEventListener("click", () => {
  const temp = fromCurr.value;
  fromCurr.value = toCurr.value;
  toCurr.value = temp;

  updateFlag(fromCurr);
  updateFlag(toCurr);
  msg.innerText = "Select amount and get rate...";
});

// Get exchange rate using /latest endpoint (more reliable)
btn.addEventListener("click", async (e) => {
  e.preventDefault();

  let amount = Number(document.querySelector("#amount").value);
  if (!amount || amount <= 0) amount = 1;

  const from = fromCurr.value.trim().toUpperCase();
  const to = toCurr.value.trim().toUpperCase();

  // Fetch all rates for "from" currency
  const URL = `https://api.exchangerate.host/latest?base=${from}`;

  try {
    const response = await fetch(URL);
    if (!response.ok) throw new Error("Failed to fetch");

    const data = await response.json();

    if (!data.rates || !data.rates[to])
      throw new Error("Conversion rate not available");

    const rate = data.rates[to];
    const finalAmount = amount * rate;

    msg.innerText = `${amount} ${from} = ${finalAmount.toFixed(2)} ${to}`;
  } catch (err) {
    msg.innerText = "Error fetching rate. Try again!";
    console.error(err);
  }
});

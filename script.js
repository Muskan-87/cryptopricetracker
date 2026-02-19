/* COINS LIST */
const coins = [
  { id: "bitcoin", name: "Bitcoin", symbol: "BTC" },
  { id: "ethereum", name: "Ethereum", symbol: "ETH" },
  { id: "binancecoin", name: "Binance Coin", symbol: "BNB" },
  { id: "solana", name: "Solana", symbol: "SOL" }
];

let cryptoData = [];

/* FETCH API DATA */
async function getPrices() {

  document.getElementById("status").innerText = "Loading prices...";

  try {

    const ids = coins.map(c => c.id).join(",");

    const res = await fetch(
      `https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd&include_24hr_change=true`
    );

    const data = await res.json();

    cryptoData = coins.map(c => ({
      name: c.name,
      symbol: c.symbol,
      price: data[c.id].usd,
      change: data[c.id].usd_24h_change
    }));

    document.getElementById("status").innerText = "Updated successfully ✔";
    renderCoins();

  } catch (err) {
    document.getElementById("status").innerText =
      "Error loading data ❌";
  }
}

/* SHOW CARDS */
function renderCoins() {

  const container = document.getElementById("cryptoContainer");
  container.innerHTML = "";

  cryptoData.forEach(c => {

    container.innerHTML += `
      <div class="card">
        <h3>${c.name}</h3>
        <p>${c.symbol}</p>
        <h2>$${c.price}</h2>
        <p class="${c.change >= 0 ? 'up':'down'}">
          ${c.change.toFixed(2)}%
        </p>
      </div>
    `;
  });
}

/* SEARCH FILTER */
function filterCoins(){

  const text =
    document.getElementById("search").value.toLowerCase();

  const container = document.getElementById("cryptoContainer");
  container.innerHTML = "";

  cryptoData
    .filter(c =>
      c.name.toLowerCase().includes(text) ||
      c.symbol.toLowerCase().includes(text)
    )
    .forEach(c => {

      container.innerHTML += `
        <div class="card">
          <h3>${c.name}</h3>
          <p>${c.symbol}</p>
          <h2>$${c.price}</h2>
          <p class="${c.change >= 0 ? 'up':'down'}">
            ${c.change.toFixed(2)}%
          </p>
        </div>
      `;
    });
}

/* AUTO REFRESH EVERY 10 SECONDS */
setInterval(getPrices, 10000);

/* FIRST LOAD */
getPrices();

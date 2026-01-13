 const connectBtn = document.getElementById("connectBtn");
    const statusEl = document.getElementById("status");
    const addressEl = document.getElementById("address");
    const networkEl = document.getElementById("network");
    const balanceEl = document.getElementById("balance");

    const AVALANCHE_FUJI_CHAIN_ID = "0xa869";

    function formatAvaxBalance(balanceHex) {
      return (parseInt(balanceHex, 16) / 1e18).toFixed(4);
    }

    async function switchToFuji(provider) {
      try {
        await provider.request({
          method: "wallet_switchEthereumChain",
          params: [{ chainId: AVALANCHE_FUJI_CHAIN_ID }],
        });
      } catch (err) {
        console.error("Switch network error:", err);
      }
    }

    async function connectWallet() {
      const provider = window.ethereum || window.avalanche;

      if (!provider) {
        alert("Core Wallet tidak terdeteksi!");
        return;
      }

      try {
        statusEl.textContent = "Connecting...";
        statusEl.className = "status warning";

        const accounts = await provider.request({
          method: "eth_requestAccounts",
        });

        const address = accounts[0];
        addressEl.textContent = address;

        const chainId = await provider.request({
          method: "eth_chainId",
        });

        if (chainId !== AVALANCHE_FUJI_CHAIN_ID) {
          networkEl.textContent = "Wrong Network ❌";
          statusEl.textContent = "Switching to Avalanche Fuji...";
          await switchToFuji(provider);
          return;
        }

        networkEl.textContent = "Avalanche Fuji Testnet";
        statusEl.textContent = "Connected ✅";
        statusEl.className = "status success";

        const balance = await provider.request({
          method: "eth_getBalance",
          params: [address, "latest"],
        });

        balanceEl.textContent = formatAvaxBalance(balance);

        document.getElementById("nama").textContent = "Muhammad Hafizh Firdaus";
        document.getElementById("nim").textContent = "251011401696";
        document.getElementById("identity").style.display = "block";

      } catch (error) {
        console.error(error);
        statusEl.textContent = "Connection Failed ❌";
      }
    }

    connectBtn.addEventListener("click", connectWallet);
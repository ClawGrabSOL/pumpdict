// Pumpdict.fun - Trench Prediction Market

// Market Data
const markets = [
    // FEATURED
    {
        id: 100,
        title: "Will $pumpdictfun migrate?",
        icon: "logo.png",
        iconText: "PD",
        category: "launches",
        volume: "4.2K",
        endDate: "Mar 15, 2025",
        yesPrice: 69,
        noPrice: 31
    },

    // TOKENS
    {
        id: 1,
        title: "Will SOL hit $300 before April 2025?",
        icon: "https://raw.githubusercontent.com/solana-labs/token-list/main/assets/mainnet/So11111111111111111111111111111111111111112/logo.png",
        iconText: "SOL",
        category: "tokens",
        volume: "12.4K",
        endDate: "Apr 1, 2025",
        yesPrice: 34,
        noPrice: 66
    },
    {
        id: 6,
        title: "Will BONK flip SHIB in market cap?",
        icon: null,
        iconText: "BONK",
        category: "tokens",
        volume: "23.4K",
        endDate: "Jun 1, 2025",
        yesPrice: 18,
        noPrice: 82
    },
    {
        id: 12,
        title: "Will ETH/SOL ratio go below 10?",
        icon: null,
        iconText: "E/S",
        category: "tokens",
        volume: "14.5K",
        endDate: "Apr 15, 2025",
        yesPrice: 52,
        noPrice: 48
    },

    // MEMECOINS
    {
        id: 13,
        title: "Will WIF hit $10 before end of March?",
        icon: null,
        iconText: "WIF",
        category: "memecoins",
        volume: "28.3K",
        endDate: "Mar 31, 2025",
        yesPrice: 42,
        noPrice: 58
    },
    {
        id: 14,
        title: "Will POPCAT flip PEPE in market cap?",
        icon: null,
        iconText: "POP",
        category: "memecoins",
        volume: "19.7K",
        endDate: "Apr 30, 2025",
        yesPrice: 23,
        noPrice: 77
    },
    {
        id: 15,
        title: "Will a dog coin be the next $1B launch on Pump.fun?",
        icon: null,
        iconText: "DOG",
        category: "memecoins",
        volume: "14.2K",
        endDate: "Mar 15, 2025",
        yesPrice: 67,
        noPrice: 33
    },
    {
        id: 16,
        title: "Will FARTCOIN stay above $1 for 30 days?",
        icon: null,
        iconText: "FART",
        category: "memecoins",
        volume: "8.9K",
        endDate: "Mar 28, 2025",
        yesPrice: 38,
        noPrice: 62
    },
    {
        id: 17,
        title: "Will MEW outperform WIF this month?",
        icon: null,
        iconText: "MEW",
        category: "memecoins",
        volume: "11.5K",
        endDate: "Feb 28, 2025",
        yesPrice: 44,
        noPrice: 56
    },
    {
        id: 18,
        title: "Will an AI agent memecoin hit top 100 by market cap?",
        icon: null,
        iconText: "AI",
        category: "memecoins",
        volume: "32.1K",
        endDate: "Mar 31, 2025",
        yesPrice: 71,
        noPrice: 29
    },
    {
        id: 19,
        title: "Will GOAT reclaim $1B market cap?",
        icon: null,
        iconText: "GOAT",
        category: "memecoins",
        volume: "16.8K",
        endDate: "Apr 15, 2025",
        yesPrice: 35,
        noPrice: 65
    },
    {
        id: 20,
        title: "Will Solana memecoins outperform ETH memecoins in Q1?",
        icon: null,
        iconText: "SOL",
        category: "memecoins",
        volume: "24.6K",
        endDate: "Mar 31, 2025",
        yesPrice: 76,
        noPrice: 24
    },
    {
        id: 21,
        title: "Will BOME have a 5x from current price?",
        icon: null,
        iconText: "BOME",
        category: "memecoins",
        volume: "7.4K",
        endDate: "May 1, 2025",
        yesPrice: 29,
        noPrice: 71
    },
    {
        id: 22,
        title: "Will a political memecoin top $500M before US midterms?",
        icon: null,
        iconText: "POL",
        category: "memecoins",
        volume: "21.3K",
        endDate: "Nov 1, 2026",
        yesPrice: 58,
        noPrice: 42
    },

    // DEX
    {
        id: 23,
        title: "Will Jupiter surpass Uniswap in daily volume?",
        icon: "https://static.jup.ag/jup/icon.png",
        iconText: "JUP",
        category: "dex",
        volume: "18.9K",
        endDate: "Mar 31, 2025",
        yesPrice: 54,
        noPrice: 46
    },
    {
        id: 24,
        title: "Will Raydium TVL exceed $2B?",
        icon: null,
        iconText: "RAY",
        category: "dex",
        volume: "12.4K",
        endDate: "Apr 15, 2025",
        yesPrice: 41,
        noPrice: 59
    },
    {
        id: 25,
        title: "Will Pump.fun launch their own DEX?",
        icon: null,
        iconText: "PF",
        category: "dex",
        volume: "27.6K",
        endDate: "Jun 1, 2025",
        yesPrice: 68,
        noPrice: 32
    },
    {
        id: 26,
        title: "Will Orca flip Raydium in Solana DEX volume?",
        icon: null,
        iconText: "ORCA",
        category: "dex",
        volume: "9.3K",
        endDate: "Mar 31, 2025",
        yesPrice: 22,
        noPrice: 78
    },
    {
        id: 27,
        title: "Will a new Solana DEX enter top 3 by volume?",
        icon: null,
        iconText: "NEW",
        category: "dex",
        volume: "14.7K",
        endDate: "Apr 30, 2025",
        yesPrice: 36,
        noPrice: 64
    },
    {
        id: 28,
        title: "Will JUP token hit $5?",
        icon: "https://static.jup.ag/jup/icon.png",
        iconText: "JUP",
        category: "dex",
        volume: "31.2K",
        endDate: "May 1, 2025",
        yesPrice: 47,
        noPrice: 53
    },
    {
        id: 29,
        title: "Will Meteora become a top 5 Solana DEX?",
        icon: null,
        iconText: "MET",
        category: "dex",
        volume: "8.1K",
        endDate: "Apr 15, 2025",
        yesPrice: 55,
        noPrice: 45
    },
    {
        id: 30,
        title: "Will total Solana DEX volume exceed $100B in a month?",
        icon: null,
        iconText: "SOL",
        category: "dex",
        volume: "22.8K",
        endDate: "Mar 31, 2025",
        yesPrice: 62,
        noPrice: 38
    },
    {
        id: 31,
        title: "Will Hyperliquid launch on Solana?",
        icon: null,
        iconText: "HL",
        category: "dex",
        volume: "16.5K",
        endDate: "Jun 30, 2025",
        yesPrice: 19,
        noPrice: 81
    },
    {
        id: 32,
        title: "Will Phoenix overtake OpenBook in order book volume?",
        icon: null,
        iconText: "PHX",
        category: "dex",
        volume: "6.9K",
        endDate: "Apr 1, 2025",
        yesPrice: 44,
        noPrice: 56
    },

    // LAUNCHES
    {
        id: 2,
        title: "Will a Pump.fun coin hit $1B market cap in March?",
        icon: null,
        iconText: "PF",
        category: "launches",
        volume: "8.9K",
        endDate: "Mar 31, 2025",
        yesPrice: 45,
        noPrice: 55
    },
    {
        id: 7,
        title: "Next Pump.fun meta: AI agents or animal coins?",
        icon: null,
        iconText: "VS",
        category: "launches",
        volume: "7.8K",
        endDate: "Mar 15, 2025",
        yesPrice: 56,
        noPrice: 44,
        customLabels: { yes: "AI", no: "Animals" }
    },
    {
        id: 11,
        title: "Will a celebrity launch a token on Pump.fun?",
        icon: null,
        iconText: "CEL",
        category: "launches",
        volume: "18.7K",
        endDate: "Mar 31, 2025",
        yesPrice: 78,
        noPrice: 22
    },

    // EXCHANGES
    {
        id: 3,
        title: "Will Binance list a new Solana memecoin this week?",
        icon: null,
        iconText: "BNB",
        category: "exchanges",
        volume: "6.7K",
        endDate: "Mar 3, 2025",
        yesPrice: 28,
        noPrice: 72
    },
    {
        id: 10,
        title: "Will Raydium volume exceed Uniswap this month?",
        icon: null,
        iconText: "RAY",
        category: "exchanges",
        volume: "9.8K",
        endDate: "Feb 28, 2025",
        yesPrice: 41,
        noPrice: 59
    },

    // PEOPLE
    {
        id: 4,
        title: "Will Ansem call a 100x in February?",
        icon: null,
        iconText: "AN",
        category: "people",
        volume: "15.6K",
        endDate: "Feb 28, 2025",
        yesPrice: 72,
        noPrice: 28
    },
    {
        id: 9,
        title: "Will ZachXBT expose a top 10 exchange?",
        icon: null,
        iconText: "ZX",
        category: "people",
        volume: "31.2K",
        endDate: "Mar 1, 2025",
        yesPrice: 83,
        noPrice: 17
    },

    // EVENTS
    {
        id: 5,
        title: "Will Jupiter launch V3 this month?",
        icon: "https://static.jup.ag/jup/icon.png",
        iconText: "JUP",
        category: "events",
        volume: "4.5K",
        endDate: "Feb 28, 2025",
        yesPrice: 61,
        noPrice: 39
    },
    {
        id: 8,
        title: "Will Phantom wallet add Bitcoin support?",
        icon: null,
        iconText: "PH",
        category: "events",
        volume: "5.2K",
        endDate: "Apr 30, 2025",
        yesPrice: 67,
        noPrice: 33
    }
];

// State
let walletConnected = false;
let walletAddress = null;
let selectedMarket = null;
let selectedOutcome = 'yes';
let currentCategory = 'all';

// Wait for DOM
document.addEventListener('DOMContentLoaded', function() {
    init();
});

function init() {
    // DOM Elements
    const marketsGrid = document.getElementById('markets-grid');
    const walletBtn = document.getElementById('wallet-btn');
    const walletText = document.getElementById('wallet-text');
    const modal = document.getElementById('trade-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalClose = document.getElementById('modal-close');
    const outcomeYes = document.getElementById('outcome-yes');
    const outcomeNo = document.getElementById('outcome-no');
    const yesPrice = document.getElementById('yes-price');
    const noPrice = document.getElementById('no-price');
    const tradeAmount = document.getElementById('trade-amount');
    const potentialReturn = document.getElementById('potential-return');
    const sharesCount = document.getElementById('shares-count');
    const placeTradeBtn = document.getElementById('place-trade-btn');
    const tradeBtnText = document.getElementById('trade-btn-text');
    const quickAmounts = document.querySelectorAll('.quick-amt');

    // Render Markets
    function renderMarkets(filter) {
        currentCategory = filter || 'all';
        const filtered = currentCategory === 'all' 
            ? markets 
            : markets.filter(m => m.category === currentCategory);
        
        marketsGrid.innerHTML = filtered.map(market => `
            <div class="market-card" data-id="${market.id}">
                <div class="market-header">
                    ${market.icon 
                        ? `<img src="${market.icon}" class="market-icon" alt="" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"><div class="market-icon-text" style="display:none">${market.iconText || '??'}</div>`
                        : `<div class="market-icon-text">${market.iconText || '??'}</div>`
                    }
                    <div class="market-info">
                        <div class="market-title">${market.title}</div>
                        <div class="market-meta">
                            <span class="market-volume">$${market.volume} Vol</span>
                            <span>Ends ${market.endDate}</span>
                        </div>
                    </div>
                </div>
                <div class="market-outcomes">
                    <div class="outcome yes">
                        <span class="outcome-label">${market.customLabels?.yes || 'Yes'}</span>
                        <span class="outcome-value">${market.yesPrice}c</span>
                    </div>
                    <div class="outcome no">
                        <span class="outcome-label">${market.customLabels?.no || 'No'}</span>
                        <span class="outcome-value">${market.noPrice}c</span>
                    </div>
                </div>
                <div class="market-bar">
                    <div class="market-bar-fill" style="width: ${market.yesPrice}%"></div>
                </div>
            </div>
        `).join('');

        // Add click listeners to cards
        document.querySelectorAll('.market-card').forEach(card => {
            card.addEventListener('click', () => openTradeModal(parseInt(card.dataset.id)));
        });
    }

    // Open Trade Modal
    function openTradeModal(marketId) {
        selectedMarket = markets.find(m => m.id === marketId);
        if (!selectedMarket) return;

        modalTitle.textContent = selectedMarket.title;
        yesPrice.textContent = `${selectedMarket.yesPrice}c`;
        noPrice.textContent = `${selectedMarket.noPrice}c`;
        
        outcomeYes.querySelector('.outcome-label').textContent = selectedMarket.customLabels?.yes || 'Yes';
        outcomeNo.querySelector('.outcome-label').textContent = selectedMarket.customLabels?.no || 'No';
        
        selectedOutcome = 'yes';
        outcomeYes.classList.add('active');
        outcomeNo.classList.remove('active');
        tradeAmount.value = '';
        updateTradeCalculations();
        
        modal.classList.add('active');
    }

    // Close Modal
    function closeModal() {
        modal.classList.remove('active');
        selectedMarket = null;
    }

    // Update Trade Calculations
    function updateTradeCalculations() {
        const amount = parseFloat(tradeAmount.value) || 0;
        const price = selectedOutcome === 'yes' 
            ? selectedMarket?.yesPrice / 100 
            : selectedMarket?.noPrice / 100;
        
        if (amount > 0 && price > 0) {
            const shares = amount / price;
            const returnAmount = shares;
            potentialReturn.textContent = `${returnAmount.toFixed(2)} SOL`;
            sharesCount.textContent = shares.toFixed(2);
        } else {
            potentialReturn.textContent = '0 SOL';
            sharesCount.textContent = '0';
        }
        
        if (!walletConnected) {
            tradeBtnText.textContent = 'Connect Wallet to Trade';
            placeTradeBtn.disabled = true;
        } else if (amount <= 0) {
            tradeBtnText.textContent = 'Enter Amount';
            placeTradeBtn.disabled = true;
        } else {
            const outcomeLabel = selectedOutcome === 'yes' 
                ? (selectedMarket?.customLabels?.yes || 'Yes')
                : (selectedMarket?.customLabels?.no || 'No');
            tradeBtnText.textContent = `Buy ${outcomeLabel} @ ${amount} SOL`;
            placeTradeBtn.disabled = false;
        }
    }

    // Wallet Connection
    async function connectWallet() {
        if (walletConnected) {
            walletConnected = false;
            walletAddress = null;
            walletText.textContent = 'Connect Wallet';
            walletBtn.classList.remove('connected');
            updateTradeCalculations();
            return;
        }

        const provider = window.phantom?.solana;
        
        if (!provider?.isPhantom) {
            window.open('https://phantom.app/', '_blank');
            return;
        }

        try {
            const response = await provider.connect();
            walletAddress = response.publicKey.toString();
            walletConnected = true;
            
            const truncated = walletAddress.slice(0, 4) + '...' + walletAddress.slice(-4);
            walletText.textContent = truncated;
            walletBtn.classList.add('connected');
            
            updateTradeCalculations();
        } catch (err) {
            console.error('Wallet connection failed:', err);
        }
    }

    // Place Trade
    async function placeTrade() {
        if (!walletConnected || !selectedMarket) return;
        
        const amount = parseFloat(tradeAmount.value);
        if (amount <= 0) return;

        tradeBtnText.textContent = 'Confirming...';
        placeTradeBtn.disabled = true;

        try {
            await new Promise(resolve => setTimeout(resolve, 1500));
            tradeBtnText.textContent = 'Trade Placed';
            
            setTimeout(() => {
                closeModal();
            }, 1000);
        } catch (err) {
            console.error('Trade failed:', err);
            tradeBtnText.textContent = 'Trade Failed';
            placeTradeBtn.disabled = false;
        }
    }

    // Category Tab Click Handler
    function handleCategoryClick(e) {
        const tab = e.target.closest('.category-tab');
        if (!tab) return;
        
        // Update active state
        document.querySelectorAll('.category-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        
        // Filter markets
        const category = tab.dataset.category;
        console.log('Switching to category:', category);
        renderMarkets(category);
    }

    // Event Listeners
    walletBtn.addEventListener('click', connectWallet);
    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    outcomeYes.addEventListener('click', () => {
        selectedOutcome = 'yes';
        outcomeYes.classList.add('active');
        outcomeNo.classList.remove('active');
        updateTradeCalculations();
    });

    outcomeNo.addEventListener('click', () => {
        selectedOutcome = 'no';
        outcomeNo.classList.add('active');
        outcomeYes.classList.remove('active');
        updateTradeCalculations();
    });

    tradeAmount.addEventListener('input', updateTradeCalculations);

    quickAmounts.forEach(btn => {
        btn.addEventListener('click', () => {
            tradeAmount.value = btn.dataset.amount;
            updateTradeCalculations();
        });
    });

    placeTradeBtn.addEventListener('click', placeTrade);

    // Category tabs - use event delegation on the container
    const categoryContainer = document.querySelector('.category-tabs');
    if (categoryContainer) {
        categoryContainer.addEventListener('click', handleCategoryClick);
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    // Initialize
    renderMarkets('all');

    // Auto-connect wallet if already connected
    if (window.phantom?.solana?.isConnected) {
        window.phantom.solana.connect({ onlyIfTrusted: true })
            .then(({ publicKey }) => {
                walletAddress = publicKey.toString();
                walletConnected = true;
                const truncated = walletAddress.slice(0, 4) + '...' + walletAddress.slice(-4);
                walletText.textContent = truncated;
                walletBtn.classList.add('connected');
            })
            .catch(() => {});
    }

    console.log('[pumpdict.fun] initialized with', markets.length, 'markets');
}

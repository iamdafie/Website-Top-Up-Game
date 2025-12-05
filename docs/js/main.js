// Dark Mode Toggle
const toggleBtn = document.getElementById('darkModeToggle');
toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    toggleBtn.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
});

// Homepage game packs click → top-up
document.querySelectorAll('.pack-card').forEach(card=>{
    card.addEventListener('click', ()=>{
        const game = card.getAttribute('data-game');
        window.location.href = `topup.html?game=${encodeURIComponent(game)}`;
    });
});

// Top-up page logic
const topupForm = document.getElementById('topupForm');
if(topupForm){
    // Diamond packages data
    const packages = [
        {diamond:10, price:5000},
        {diamond:50, price:23000},
        {diamond:100, price:45000},
        {diamond:200, price:88000}
    ];

    const packageGrid = document.getElementById('diamondPackages');
    packages.forEach(p=>{
        const div = document.createElement('div');
        div.className='package-card';
        div.innerHTML=`<h4>${p.diamond} Diamond</h4><p>Rp ${p.price.toLocaleString()}</p>`;
        div.dataset.diamond=p.diamond;
        div.dataset.price=p.price;
        packageGrid.appendChild(div);

        div.addEventListener('click', ()=>{
            // mark selected
            document.querySelectorAll('.package-card').forEach(c=>c.classList.remove('selected'));
            div.classList.add('selected');
            document.getElementById('paymentSection').style.display='block';
            window.selectedPackage = p;
        });
    });

    // Auto select game from URL
    const urlParams = new URLSearchParams(window.location.search);
    const selectedGame = urlParams.get('game');
    if(selectedGame){
        const gameSelect = document.getElementById('game');
        if(gameSelect) gameSelect.value=selectedGame;
    }

    // Payment method click
    document.querySelectorAll('.payment-grid button').forEach(btn=>{
        btn.addEventListener('click', async ()=>{
            const username = document.getElementById('username').value;
            const game = document.getElementById('game').value;
            if(!window.selectedPackage || !username || !game){
                alert('Isi username, pilih game dan paket diamond!');
                return;
            }
            const method = btn.dataset.method;
            // Simulasi API call
            document.getElementById('topupResult').innerText = 
                `Berhasil membeli ${window.selectedPackage.diamond} diamond (${method}) seharga Rp ${window.selectedPackage.price.toLocaleString()}`;
        });
    });
}

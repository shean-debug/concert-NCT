// script.js - NCT DREAM TICKET SYSTEM

// ======================= DATA KONSER (JADWAL & LOKASI) =======================
const concerts = [
  { id: 1, city: "Seoul, KOR", venue: "Gocheok Sky Dome", date: "2025-05-10", status: "upcoming", pricePerTicket: 950000, poster: "🇰🇷" },
  { id: 2, city: "Jakarta, ID", venue: "ICE BSD Hall", date: "2025-06-15", status: "upcoming", pricePerTicket: 1250000, poster: "🇮🇩" },
  { id: 3, city: "Tokyo, JP", venue: "Tokyo Dome", date: "2025-07-20", status: "upcoming", pricePerTicket: 1100000, poster: "🇯🇵" },
  { id: 4, city: "Bangkok, TH", venue: "Impact Arena", date: "2024-12-05", status: "past", pricePerTicket: 850000, poster: "🇹🇭" },
  { id: 5, city: "Singapore, SG", venue: "Singapore Indoor Stadium", date: "2024-09-18", status: "past", pricePerTicket: 980000, poster: "🇸🇬" },
  { id: 6, city: "Los Angeles, USA", venue: "Crypto Arena", date: "2024-11-02", status: "past", pricePerTicket: 1500000, poster: "🇺🇸" }
];

// Past World Tour Documentation (foto/video)
const pastDocs = [
  { type: "image", url: "NCT DREAM.jpg", title: "NCT DREAM Seoul 2024 - Encore Stage" },
  { type: "image", url: "nctzens.jpg", title: "Crowd Cheering in Singapore" },
  { type: "video", url: "highlight reel.mp4", title: "Highlight Reel - Bangkok" }
];

// Diskografi + lagu
const albums = [
  { name: "ISTJ - The 3rd Album", year: 2023, songs: ["ISTJ", "Broken Melodies", "Yogurt Shake", "Skateboard"] },
  { name: "Beatbox - The 2nd Album Repackage", year: 2022, songs: ["Beatbox", "Glitch Mode", "Arcade", "It's Yours"] },
  { name: "Hello Future - Repackage", year: 2021, songs: ["Hello Future", "Life Is Still Going On", "Diggity"] },
  { name: "Reload", year: 2020, songs: ["Ridin'", "Puzzle Piece", "7 Days", "Love Again"] }
];

// State management
let selectedSeats = [];       // array seatId misal "A3"
let selectedConcert = concerts[0];   // default konser dipilih Jakarta / sesuaikan
let seatMapData = [];

// generate dynamic stadium seat map
function generateSeatMap() {

  const stadiumRows = [
    { row: 'A', seats: 6, type: 'vip' },
    { row: 'B', seats: 8, type: 'vip' },

    { row: 'C', seats: 10, type: 'cat1' },
    { row: 'D', seats: 12, type: 'cat1' },

    { row: 'E', seats: 14, type: 'regular' },
    { row: 'F', seats: 16, type: 'regular' },
    { row: 'G', seats: 18, type: 'regular' }
  ];

  const seats = [];

  stadiumRows.forEach(section => {

    for(let i = 1; i <= section.seats; i++){

      const id = `${section.row}${i}`;

      // random occupied seats
      const taken = Math.random() < 0.12;

      seats.push({
        id,
        row: section.row,
        number: i,
        type: section.type,
        taken,
        selected: false
      });

    }

  });

  return seats;
}

function renderSeatGrid() {

  const container = document.getElementById('seat-grid');

  if (!container) return;

  container.innerHTML = '';

  // grouping rows
  const groupedRows = {};

  seatMapData.forEach(seat => {

    if (!groupedRows[seat.row]) {
      groupedRows[seat.row] = [];
    }

    groupedRows[seat.row].push(seat);

  });

  // render per row
  Object.keys(groupedRows).forEach(rowKey => {

    const rowDiv = document.createElement('div');
    rowDiv.classList.add('seat-row');

    const rowSeats = groupedRows[rowKey];

    rowSeats.forEach((seat, index) => {

      // create aisle in middle
      if(index === Math.floor(rowSeats.length / 2)){

        const aisle = document.createElement('div');
        aisle.classList.add('aisle');

        rowDiv.appendChild(aisle);
      }

      const seatDiv = document.createElement('div');

      seatDiv.className =
        `seat 
        ${seat.type} 
        ${seat.taken ? 'taken' : ''} 
        ${seat.selected ? 'selected' : ''}`;

      seatDiv.innerText = seat.id;

      // click event
      if(!seat.taken){

        seatDiv.addEventListener('click', (e) => {

          e.stopPropagation();

          if(seat.selected){

            seat.selected = false;

            selectedSeats =
              selectedSeats.filter(s => s !== seat.id);

          } else {

            seat.selected = true;

            selectedSeats.push(seat.id);
          }

          renderSeatGrid();
          updateSelectedDisplay();

        });

      }

      rowDiv.appendChild(seatDiv);

    });

    container.appendChild(rowDiv);

  });

  updateSelectedDisplay();
}

function updateSelectedDisplay() {
  const displaySpan = document.getElementById('selected-seats-display');
  if (displaySpan) displaySpan.innerText = selectedSeats.length ? selectedSeats.join(', ') : 'Belum ada';
  const checkoutQty = document.getElementById('checkout-qty');
  const checkoutSeatsSpan = document.getElementById('checkout-seats');
  if (checkoutQty) checkoutQty.innerText = selectedSeats.length;
  if (checkoutSeatsSpan) checkoutSeatsSpan.innerText = selectedSeats.length ? selectedSeats.join(', ') : '-';
  const total = selectedSeats.length * selectedConcert.pricePerTicket;
  const totalSpan = document.getElementById('checkout-total');
  if (totalSpan) totalSpan.innerText = `Rp ${total.toLocaleString('id-ID')}`;
}

// RENDER HOME: upcoming concerts + past world tour docs
function renderHome() {
  const upcomingContainer = document.getElementById('upcoming-concerts');
  const upcoming = concerts.filter(c => c.status === 'upcoming');
  upcomingContainer.innerHTML = upcoming.map(concert => `
    <div class="concert-card">
      <div class="badge">🎤 Akan Datang</div>
      <h3>${concert.city}</h3>
      <p><i class="fas fa-location-dot"></i> ${concert.venue}</p>
      <p><i class="far fa-calendar"></i> ${new Date(concert.date).toLocaleDateString('id-ID')}</p>
      <p><strong>Mulai dari Rp ${concert.pricePerTicket.toLocaleString('id-ID')}</strong></p>
      <button class="btn-primary pick-concert-home" data-id="${concert.id}" style="margin-top:12px; padding:6px 16px;">Pilih Konser Ini</button>
    </div>
  `).join('');
  document.querySelectorAll('.pick-concert-home').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = parseInt(btn.dataset.id);
      selectedConcert = concerts.find(c => c.id === id);
      alert(`Konser ${selectedConcert.city} dipilih! Silakan lanjut pilih kursi.`);
      document.querySelector('[data-page="seat"]').click();
    });
  });

  const pastSlider = document.getElementById('past-tour-slider');
  pastSlider.innerHTML = pastDocs.map(doc => `
    <div class="past-card">
      ${doc.type === 'image' ? `<img src="${doc.url}" alt="${doc.title}" loading="lazy">` : `<video controls src="${doc.url}"></video>`}
      <p style="margin-top: 8px;"><strong>${doc.title}</strong></p>
      <small>World Tour Legacy</small>
    </div>
  `).join('');
}

// SCHEDULE PAGE (full + filter)
function renderSchedule(filter = 'all') {
  const container = document.getElementById('schedule-list');
  let filtered = concerts;
  if (filter === 'upcoming') filtered = concerts.filter(c => c.status === 'upcoming');
  if (filter === 'past') filtered = concerts.filter(c => c.status === 'past');
  container.innerHTML = filtered.map(concert => `
    <div class="schedule-item">
      <div class="badge ${concert.status === 'past' ? 'past-badge' : ''}">${concert.status === 'upcoming' ? '📍 SEGERA' : '✅ TELAH BERLALU'}</div>
      <h3>${concert.city}  ${concert.poster}</h3>
      <p>🏟️ ${concert.venue}</p>
      <p>📅 ${new Date(concert.date).toLocaleDateString('id-ID')}</p>
      <p>💰 Rp ${concert.pricePerTicket.toLocaleString('id-ID')}</p>
      ${concert.status === 'upcoming' ? `<button class="pick-concert-schedule" data-id="${concert.id}" style="margin-top:10px; background:#b5764a; border:none; padding:6px 16px; border-radius:30px; color:white;">Pilih & Beli</button>` : ''}
    </div>
  `).join('');
  document.querySelectorAll('.pick-concert-schedule').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = parseInt(btn.dataset.id);
      selectedConcert = concerts.find(c => c.id === id);
      alert(`Berhasil memilih konser di ${selectedConcert.city} , lanjut ke pemilihan kursi.`);
      document.querySelector('[data-page="seat"]').click();
    });
  });
}

// DISCOGRAPHY + LAGU
function renderDiscography() {
  const container = document.getElementById('album-list');
  container.innerHTML = albums.map(album => `
    <div class="album-card">
      <h3><i class="fas fa-compact-disc"></i> ${album.name} (${album.year})</h3>
      <ul style="margin-top: 12px; list-style: none;">
        ${album.songs.map(song => `<li><i class="fas fa-play-circle"></i> ${song}</li>`).join('')}
      </ul>
      <div style="margin-top: 12px;"><audio controls src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" style="width:100%">Your browser</audio><small style="display:block;">Preview (demo)</small></div>
    </div>
  `).join('');
}

// UPDATE checkout page display (lokasi berdasarkan konser)
function updateCheckoutInfo() {
  const locSpan = document.getElementById('checkout-location');
  const dateSpan = document.getElementById('checkout-date');
  if (locSpan) locSpan.innerText = `${selectedConcert.city} - ${selectedConcert.venue}`;
  if (dateSpan) dateSpan.innerText = new Date(selectedConcert.date).toLocaleDateString('id-ID');
  const totalUpdate = selectedSeats.length * selectedConcert.pricePerTicket;
  document.getElementById('checkout-total').innerText = `Rp ${totalUpdate.toLocaleString('id-ID')}`;
  document.getElementById('checkout-qty').innerText = selectedSeats.length;
  document.getElementById('checkout-seats').innerText = selectedSeats.length ? selectedSeats.join(', ') : '-';
}

// Proses pembayaran + receipt + email
function initPayment() {
  const confirmBtn = document.getElementById('confirm-payment-btn');
  if (!confirmBtn) return;
  confirmBtn.addEventListener('click', () => {
    const email = document.getElementById('customer-email').value;
    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
    if (!email || !email.includes('@')) {
      document.getElementById('payment-status').innerHTML = '<span style="color: #c0392b;">❌ Masukkan email yang valid untuk mengirim receipt.</span>';
      return;
    }
    if (selectedSeats.length === 0) {
      document.getElementById('payment-status').innerHTML = '<span style="color: #c0392b;">❌ Belum memilih kursi! Kembali ke pilih kursi.</span>';
      return;
    }
    const total = selectedSeats.length * selectedConcert.pricePerTicket;
    const receiptHTML = `
      <div style="background:#f0ebe5; padding:1rem; border-radius:1rem;">
        <h4>✅ TIKET TERKONFIRMASI!</h4>
        <p><strong>NCT DREAM - THE DREAM SHOW</strong><br>Lokasi: ${selectedConcert.city} - ${selectedConcert.venue}<br>Tanggal: ${new Date(selectedConcert.date).toLocaleDateString('id-ID')}<br>Kursi: ${selectedSeats.join(', ')}<br>Total: Rp ${total.toLocaleString('id-ID')}<br>Metode: ${paymentMethod === 'e-wallet' ? 'E-Wallet' : 'Bank Transfer'}<br>Email terkirim ke: ${email}</p>
        <p>Terima kasih telah membeli tiket NCT DREAM! 💚</p>
      </div>
    `;
    document.getElementById('payment-status').innerHTML = receiptHTML;
    alert(`Simulasi pembayaran berhasil! Receipt telah dikirim ke ${email} (demo).\nTotal: Rp ${total.toLocaleString('id-ID')}`);
    // opsional reset seat selection biar tidak double? Biarkan untuk demo.
  });
}

// NAVIGATION & MOBILE
function setupNavigation() {
  const navItems = document.querySelectorAll('.nav-item');
  const pages = document.querySelectorAll('.page');
  navItems.forEach(item => {
    item.addEventListener('click', () => {
      const pageId = item.dataset.page + '-page';
      pages.forEach(page => page.classList.remove('active-page'));
      document.getElementById(pageId).classList.add('active-page');
      navItems.forEach(nav => nav.classList.remove('active'));
      item.classList.add('active');
      if (pageId === 'seat-page') renderSeatGrid();
      if (pageId === 'checkout-page') { updateCheckoutInfo(); }
      if (pageId === 'schedule-page') renderSchedule('all');
      if (pageId === 'discography-page') renderDiscography();
      if (pageId === 'home-page') renderHome();
    });
  });
  // CTA on home
  const ctaBtn = document.querySelector('.cta-ticket');
  if (ctaBtn) ctaBtn.addEventListener('click', () => { document.querySelector('[data-page="seat"]').click(); });
  const proceedSeatBtn = document.getElementById('proceed-to-checkout-seat');
  if (proceedSeatBtn) proceedSeatBtn.addEventListener('click', () => { document.querySelector('[data-page="checkout"]').click(); });
  // filter schedule
  const filterBtns = document.querySelectorAll('.filter-btn');
  if (filterBtns.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderSchedule(btn.dataset.filter);
      });
    });
  }
  // Mobile toggle
  const toggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-menu');
  if (toggle) toggle.addEventListener('click', () => navMenu.classList.toggle('active-mobile'));
}

// INIT
document.addEventListener('DOMContentLoaded', () => {
  seatMapData = generateSeatMap();
  selectedSeats = [];
  renderHome();
  renderSchedule('all');
  renderDiscography();
  updateCheckoutInfo();
  setupNavigation();
  initPayment();
  // default aktif home
  document.querySelector('[data-page="home"]').classList.add('active');
});
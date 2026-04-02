// Vehicle Rental System - Interactive Script (script.js)
console.log("VehicleRent script initializing...");

document.addEventListener("DOMContentLoaded", function () {
  console.log("DOM fully loaded. Running scripts...");

  // --- GLOBAL: Handle Filter Buttons ---
  const filterButtons = document.querySelectorAll('.filter-btn');
  
  if (filterButtons.length > 0) {
    filterButtons.forEach(btn => {
      btn.addEventListener('click', function() {
        const filterValue = this.textContent.trim().toLowerCase();
        console.log("Filter clicked: " + filterValue);

        // 1. Update active button state
        filterButtons.forEach(b => b.classList.remove('active'));
        this.classList.add('active');

        // 2. Handle Catalog Cards (index.html)
        const cards = document.querySelectorAll('.vehicle-card');
        if (cards.length > 0) {
          cards.forEach(card => {
            const type = card.querySelector('.type-badge').textContent.toLowerCase();
            const avail = card.querySelector('.avail-badge').textContent.toLowerCase();
            
            let show = false;
            if (filterValue === 'all vehicles') show = true;
            else if (filterValue === 'cars') show = (type.includes('car') || type.includes('luxury') || type.includes('van'));
            else if (filterValue === 'bikes') show = type.includes('bike');
            else if (filterValue === 'suv') show = type.includes('suv');
            else if (filterValue === 'available only') show = avail.includes('available');

            card.style.display = show ? 'block' : 'none';
          });
        }

        // 3. Handle Table Rows (my-rentals.html / history.html)
        const rows = document.querySelectorAll('tbody tr');
        if (rows.length > 0) {
          rows.forEach(row => {
            const statusBadge = row.querySelector('.badge');
            if (statusBadge) {
              const statusText = statusBadge.textContent.trim().toLowerCase();
              if (filterValue === 'all') {
                row.style.display = 'table-row';
              } else {
                row.style.display = statusText.includes(filterValue) ? 'table-row' : 'none';
              }
            }
          });
        }
      });
    });
  }

  // --- GLOBAL: Handle Logout ---
  const logoutBtns = document.querySelectorAll('.nav-logout');
  logoutBtns.forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      if (confirm("Would you like to logout of your session?")) {
        alert("Logout successful!");
        window.location.href = 'index.html';
      }
    });
  });

  // --- DETAIL PAGE: Gallery Support ---
  const mainImage = document.querySelector('.vehicle-detail-img img');
  const thumbs = document.querySelectorAll('.thumb img');
  if (mainImage && thumbs.length > 0) {
    thumbs.forEach(t => {
      t.addEventListener('click', function() {
        mainImage.src = this.src;
        // Highlight active thumb
        document.querySelectorAll('.thumb').forEach(div => div.style.borderColor = 'var(--border)');
        this.parentElement.style.borderColor = 'var(--accent)';
      });
    });
  }

  // --- FEEDBACK: Form/Action Buttons ---
  const actionButtons = document.querySelectorAll('.btn-primary, .btn-outline, .btn-success');
  actionButtons.forEach(btn => {
    // Only add if it's not a link to another page
    if (btn.tagName === 'BUTTON' || btn.getAttribute('href') === '#') {
      btn.addEventListener('click', function() {
        const text = this.textContent.trim();
        if (text.includes('Pay') || text.includes('Confirm') || text.includes('Book')) {
          alert(text + " initiated! (Simulated for this project)");
        }
      });
    }
  });

  // --- 4. DYNAMIC VEHICLE DETAILS (for vehicle-details.html) ---
  const vehicleData = {
    'camry': {
      name: "Toyota Camry 2023",
      price: "₹1,800",
      description: "The Toyota Camry 2023 is a premium mid-size sedan offering exceptional comfort, reliability, and advanced technology. Perfect for city drives and long highway trips.",
      img: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=900&q=85&auto=format&fit=crop",
      type: "Sedan", fuel: "Petrol", trans: "Automatic", seats: "5 Persons", year: "2023"
    },
    'crv': {
      name: "Honda CR-V 2022",
      price: "₹2,400",
      description: "The Honda CR-V 2022 is a versatile and spacious SUV, known for its smooth ride, advanced safety features, and fuel efficiency. Excellent for families and adventures.",
      img: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=900&q=85&auto=format&fit=crop",
      type: "SUV", fuel: "Diesel", trans: "Automatic", seats: "7 Persons", year: "2022"
    },
    'bullet': {
      name: "Royal Enfield Bullet 350",
      price: "₹900",
      description: "The legendary Royal Enfield Bullet 350 is an iconic motorcycle known for its timeless design and distinctive 'thump'. Perfect for cruising and long-distance touring.",
      img: "https://images.hindustantimes.com/auto/img/2023/10/01/1600x900/2023_Royal_Enfield_Bullet_350_1693620256587_1696156137610.png",
      type: "Bike", fuel: "Petrol", trans: "Manual", seats: "2 Persons", year: "2023"
    },
    'creta': {
      name: "Hyundai Creta 2023",
      price: "₹2,100",
      description: "The Hyundai Creta 2023 is a feature-packed compact SUV that combines stylish design with a refined driving experience. Ideal for city commuting and weekend getaways.",
      img: "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=900&q=85&auto=format&fit=crop",
      type: "SUV", fuel: "Petrol", trans: "Auto", seats: "5 Persons", year: "2023"
    },
    'innova': {
      name: "Toyota Innova Crysta",
      price: "₹3,200",
      description: "The Toyota Innova Crysta is the gold standard for MPVs, offering unmatched comfort, durability, and a smooth driving experience for large groups or families.",
      img: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=900&q=85&auto=format&fit=crop",
      type: "Van", fuel: "Diesel", trans: "Manual", seats: "8 Persons", year: "2022"
    },
    'duke': {
      name: "KTM Duke 390",
      price: "₹1,200",
      description: "The KTM Duke 390 is a high-performance street-naked bike that offers exceptional agility, sharp handling, and a powerful engine. Perfect for enthusiasts and urban riders.",
      img: "https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=900&q=85&auto=format&fit=crop",
      type: "Bike", fuel: "Petrol", trans: "Manual", seats: "2 Persons", year: "2023"
    },
    'swift': {
      name: "Maruti Swift 2023",
      price: "₹1,200",
      description: "The Maruti Swift 2023 is a popular and fuel-efficient hatchback known for its peppy drive, easy handling, and modern features. Great for city streets and daily use.",
      img: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=900&q=85&auto=format&fit=crop",
      type: "Car", fuel: "Petrol", trans: "Manual", seats: "5 Persons", year: "2023"
    },
    'bmw': {
      name: "BMW 5 Series 2022",
      price: "₹6,500",
      description: "The BMW 5 Series 2022 is a luxurious and sophisticated sedan that delivers an exceptional blend of performance, technology, and elegance for the discerning traveler.",
      img: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=900&q=85&auto=format&fit=crop",
      type: "Luxury", fuel: "Petrol", trans: "Auto", seats: "5 Persons", year: "2022"
    }
  };

  // Check if we are on the details page
  const urlParams = new URLSearchParams(window.location.search);
  const vehicleId = urlParams.get('v');

  if (vehicleId && vehicleData[vehicleId]) {
    console.log("Loading vehicle data for: " + vehicleId);
    const data = vehicleData[vehicleId];
    
    // Update elements if they exist
    if (document.getElementById('vehicle-name')) document.getElementById('vehicle-name').textContent = data.name;
    if (document.getElementById('breadcrumb-current')) document.getElementById('breadcrumb-current').textContent = data.name;
    if (document.getElementById('vehicle-price')) {
      document.getElementById('vehicle-price').innerHTML = data.price + ' <span>/ day</span>';
    }
    if (document.getElementById('vehicle-description')) document.getElementById('vehicle-description').textContent = data.description;
    if (document.getElementById('main-vehicle-image')) {
      document.getElementById('main-vehicle-image').src = data.img;
      document.getElementById('main-vehicle-image').alt = data.name;
    }

    // Update specs
    if (document.getElementById('spec-type')) document.getElementById('spec-type').textContent = data.type;
    if (document.getElementById('spec-fuel')) document.getElementById('spec-fuel').textContent = data.fuel;
    if (document.getElementById('spec-trans')) document.getElementById('spec-trans').textContent = data.trans;
    if (document.getElementById('spec-seats')) document.getElementById('spec-seats').textContent = data.seats;
    if (document.getElementById('spec-year')) document.getElementById('spec-year').textContent = data.year;
  }

  console.log("All event listeners attached.");
});


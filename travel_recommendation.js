// Fallback data so search works seamlessly even if opened directly via file:// without a local HTTP server
const fallbackTravelData = {
  countries: [
    {
      id: 1,
      name: "Australia",
      cities: [
        {
          name: "Sydney, Australia",
          imageUrl: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=800&q=80",
          description: "A vibrant coastal metropolis known for the iconic Sydney Opera House, Harbour Bridge, and golden surf beaches."
        },
        {
          name: "Melbourne, Australia",
          imageUrl: "https://images.unsplash.com/photo-1514395462725-fb4566210144?auto=format&fit=crop&w=800&q=80",
          description: "Australia's cultural capital famous for its laneway street art, specialty coffee scene, and Royal Botanic Gardens."
        }
      ]
    },
    {
      id: 2,
      name: "Japan",
      cities: [
        {
          name: "Tokyo, Japan",
          imageUrl: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=800&q=80",
          description: "A dazzling blend of ultramodern skyscrapers, neon-lit districts, and historic shrines."
        },
        {
          name: "Kyoto, Japan",
          imageUrl: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80",
          description: "Famous for its classical Buddhist temples, traditional wooden houses, and tranquil Zen gardens."
        }
      ]
    },
    {
      id: 3,
      name: "Brazil",
      cities: [
        {
          name: "Rio de Janeiro, Brazil",
          imageUrl: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=800&q=80",
          description: "Renowned for its dramatic coastal mountains, Christ the Redeemer statue, and lively Carnival festival."
        }
      ]
    }
  ],
  temples: [
    {
      id: 1,
      name: "Angkor Wat, Cambodia",
      imageUrl: "https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&w=800&q=80",
      description: "The largest religious monument in the world, showcasing majestic Khmer architecture surrounded by lush jungle."
    },
    {
      id: 2,
      name: "Taj Mahal, India",
      imageUrl: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=80",
      description: "An iconic ivory-white marble mausoleum on the Yamuna River, celebrated globally as a masterpiece of Mughal architecture."
    },
    {
      id: 3,
      name: "Fushimi Inari Taisha, Japan",
      imageUrl: "https://images.unsplash.com/photo-1478436127897-769e1b3f0f36?auto=format&fit=crop&w=800&q=80",
      description: "A famous Shinto shrine in Kyoto renowned for its thousands of vermilion torii gates winding up Mount Inari."
    }
  ],
  beaches: [
    {
      id: 1,
      name: "Bora Bora, French Polynesia",
      imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
      description: "A South Pacific paradise featuring turquoise lagoons, coral reefs, and luxury overwater bungalows."
    },
    {
      id: 2,
      name: "Copacabana Beach, Brazil",
      imageUrl: "https://images.unsplash.com/photo-1518639192441-8fce0a366e2e?auto=format&fit=crop&w=800&q=80",
      description: "A world-famous 4-kilometer crescent beach in Rio de Janeiro known for its lively promenade and golden sands."
    },
    {
      id: 3,
      name: "Whitehaven Beach, Australia",
      imageUrl: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=800&q=80",
      description: "Located in the Whitsunday Islands, famed for its pure white silica sand and crystal-clear turquoise waters."
    }
  ]
};

let travelData = null;

// Fetch data from travel_recommendation_api.json on load
async function loadTravelData() {
    try {
        const response = await fetch('travel_recommendation_api.json');
        if (!response.ok) throw new Error('Network response was not ok');
        travelData = await response.json();
    } catch (error) {
        console.warn('Using fallback travel data:', error);
        travelData = fallbackTravelData;
    }
}

loadTravelData();

// Navigation section switcher
function showSection(sectionId) {
    document.querySelectorAll('.page-section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(sectionId).classList.add('active');
}

// Quick search helper from hero buttons
function quickSearch(keyword) {
    document.getElementById('searchInput').value = keyword;
    searchRecommendations();
}

// Main search function handling "beach", "temple", "country", or specific country names
async function searchRecommendations() {
    if (!travelData) {
        await loadTravelData();
    }

    const rawInput = document.getElementById('searchInput').value.trim().toLowerCase();
    if (!rawInput) {
        alert('Please enter a valid search query (e.g., beach, temple, country).');
        return;
    }

    showSection('home');
    const resultsSection = document.getElementById('resultsSection');
    const resultsGrid = document.getElementById('resultsGrid');
    const resultsTitle = document.getElementById('resultsTitle');
    resultsGrid.innerHTML = '';

    let matchedItems = [];

    if (rawInput.includes('beach')) {
        resultsTitle.textContent = 'Beach Recommendations';
        matchedItems = travelData.beaches;
    } else if (rawInput.includes('temple')) {
        resultsTitle.textContent = 'Temple Recommendations';
        matchedItems = travelData.temples;
    } else if (rawInput.includes('country') || rawInput.includes('countries')) {
        resultsTitle.textContent = 'Country Recommendations';
        // Return at least one featured city from each country so multiple countries are displayed
        travelData.countries.forEach(country => {
            if (country.cities && country.cities.length > 0) {
                matchedItems.push(country.cities[0]);
            }
        });
    } else {
        // Check if user searched for a specific country name (e.g., "Australia", "Japan", "Brazil")
        const matchedCountry = travelData.countries.find(c =>
            c.name.toLowerCase().includes(rawInput)
        );
        if (matchedCountry) {
            resultsTitle.textContent = `Destinations in ${matchedCountry.name}`;
            matchedItems = matchedCountry.cities;
        }
    }

    resultsSection.classList.remove('hidden');

    if (matchedItems.length === 0) {
        resultsGrid.innerHTML = `<p>No destinations found for "<strong>${rawInput}</strong>". Try searching for <em>beach</em>, <em>temple</em>, or <em>country</em>.</p>`;
        return;
    }

    matchedItems.forEach(item => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${item.imageUrl}" alt="${item.name}">
            <div class="card-body">
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <button class="visit-btn" onclick="alert('Exploring ${item.name}!')">Visit</button>
            </div>
        `;
        resultsGrid.appendChild(card);
    });

    resultsSection.scrollIntoView({ behavior: 'smooth' });
}

// Clear button handler
function clearResults() {
    document.getElementById('searchInput').value = '';
    document.getElementById('resultsGrid').innerHTML = '';
    document.getElementById('resultsSection').classList.add('hidden');
}

// Allow pressing Enter inside search box
document.getElementById('searchInput').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        searchRecommendations();
    }
});

// Contact form submission handler
function handleContactSubmit(event) {
    event.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const feedback = document.getElementById('formFeedback');

    feedback.textContent = `Thank you, ${name}! Your message has been sent. We will reply to ${email} shortly.`;
    document.getElementById('contactForm').reset();
}

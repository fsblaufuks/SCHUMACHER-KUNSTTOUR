// Load artworks from JSON file
let artworks = [];
let currentImageIndex = 0;

// Load artworks on page load
document.addEventListener('DOMContentLoaded', () => {
    loadArtworks();
    setupEventListeners();
});

// Load artworks from JSON
async function loadArtworks() {
    try {
        const response = await fetch('artworks.json');
        artworks = await response.json();
        displayGallery(artworks);
    } catch (error) {
        console.error('Fehler beim Laden der Bilder:', error);
    }
}

// Display gallery items
function displayGallery(items) {
    const galleryGrid = document.getElementById('galleryGrid');
    galleryGrid.innerHTML = '';
    
    items.forEach((item, index) => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.dataset.category = item.category;
        galleryItem.dataset.index = index;
        
        galleryItem.innerHTML = `
            <img src="${item.image}" alt="${item.title}" loading="lazy">
            <div class="gallery-info">
                <div class="gallery-category">${getCategoryName(item.category)}</div>
                <h3 class="gallery-title">${item.title}</h3>
                <p class="gallery-description">${item.description}</p>
            </div>
        `;
        
        galleryItem.addEventListener('click', () => openLightbox(index));
        galleryGrid.appendChild(galleryItem);
    });
}

// Get German category name
function getCategoryName(category) {
    const categories = {
        'landschaft': 'Landschaft',
        'portrait': 'Porträt',
        'abstrakt': 'Abstrakt',
        'stillleben': 'Stillleben',
        'urban': 'Urban',
        'natur': 'Natur'
    };
    return categories[category] || category;
}

// Setup event listeners
function setupEventListeners() {
    // Filter buttons
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');
            
            const filter = btn.dataset.filter;
            filterGallery(filter);
        });
    });
    
    // Lightbox controls
    document.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
    document.querySelector('.lightbox-prev').addEventListener('click', showPrevImage);
    document.querySelector('.lightbox-next').addEventListener('click', showNextImage);
    
    // Close lightbox on background click
    document.getElementById('lightbox').addEventListener('click', (e) => {
        if (e.target.id === 'lightbox') {
            closeLightbox();
        }
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        const lightbox = document.getElementById('lightbox');
        if (lightbox.classList.contains('active')) {
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') showPrevImage();
            if (e.key === 'ArrowRight') showNextImage();
        }
    });
    
    // Contact form
    document.getElementById('contactForm').addEventListener('submit', handleFormSubmit);
    
    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

// Filter gallery
function filterGallery(category) {
    const items = document.querySelectorAll('.gallery-item');
    
    items.forEach(item => {
        if (category === 'alle' || item.dataset.category === category) {
            item.classList.remove('hidden');
        } else {
            item.classList.add('hidden');
        }
    });
}

// Lightbox functions
function openLightbox(index) {
    currentImageIndex = index;
    const artwork = artworks[index];
    
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxDescription = document.getElementById('lightboxDescription');
    
    lightboxImage.src = artwork.image;
    lightboxTitle.textContent = artwork.title;
    lightboxDescription.textContent = artwork.description;
    
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function showPrevImage() {
    currentImageIndex = (currentImageIndex - 1 + artworks.length) % artworks.length;
    updateLightboxImage();
}

function showNextImage() {
    currentImageIndex = (currentImageIndex + 1) % artworks.length;
    updateLightboxImage();
}

function updateLightboxImage() {
    const artwork = artworks[currentImageIndex];
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxDescription = document.getElementById('lightboxDescription');
    
    // Fade effect
    lightboxImage.style.opacity = '0';
    setTimeout(() => {
        lightboxImage.src = artwork.image;
        lightboxTitle.textContent = artwork.title;
        lightboxDescription.textContent = artwork.description;
        lightboxImage.style.opacity = '1';
    }, 200);
}

// Handle form submission
function handleFormSubmit(e) {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        message: document.getElementById('message').value
    };
    
    // Hier können Sie Ihre E-Mail-Service-Integration hinzufügen
    // Z.B. Formspree, EmailJS, oder einen eigenen Backend-Endpoint
    
    console.log('Formular gesendet:', formData);
    alert('Vielen Dank für Ihre Nachricht! (Hinweis: Das Formular ist noch nicht mit einem E-Mail-Service verbunden)');
    
    // Form zurücksetzen
    e.target.reset();
}

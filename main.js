const header = document.getElementById('header');
if (header) {
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 50);
    });
}

// Mobile navigation menu toggle
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close menu when clicking on any link
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
}

// Project cards category filtering
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
const cardsGrid = document.querySelector('.projects-section .project-cards');

if (filterButtons.length > 0 && projectCards.length > 0 && cardsGrid) {
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons and add to clicked
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filterValue = btn.getAttribute('data-filter');
            
            // Fade out the grid
            cardsGrid.style.opacity = '0';
            cardsGrid.style.transform = 'translateY(15px)';
            
            setTimeout(() => {
                projectCards.forEach(card => {
                    const category = card.getAttribute('data-category');
                    if (filterValue === 'all' || category === filterValue) {
                        card.classList.remove('hide');
                    } else {
                        card.classList.add('hide');
                    }
                });
                
                // Fade back in
                cardsGrid.style.opacity = '1';
                cardsGrid.style.transform = 'translateY(0)';
            }, 250);
        });
    });
}

// Project galleries database
const projectGalleries = {
    "naiscorp": [
        "img/naiscorp.png",
        "img/naiscorp_demo.png"
    ],
    "msi": [
        "img/msi.png",
        "img/msi_demo.png"
    ],
    "biec": [
        "img/biec.png"
    ],
    "longchau": [
        "img/longchau.png"
    ],
    "grapeseed": [
        "img/grapeseed.png"
    ],
    "actix": [
        "img/actix.png"
    ],
    "oneads": [
        "img/oneads.jpg"
    ],
    "abera": [
        "img/abera.jpg",
        "img/abera_demo.png"
    ]
};

// Lightbox controller
const galleryButtons = document.querySelectorAll('.btn-gallery');
if (galleryButtons.length > 0) {
    galleryButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const projectKey = btn.getAttribute('data-project');
            openLightbox(projectKey);
        });
    });
}

function openLightbox(projectKey) {
    const images = projectGalleries[projectKey];
    if (!images || images.length === 0) return;
    
    let currentIndex = 0;
    
    // Create modal element
    const modal = document.createElement('div');
    modal.className = 'lightbox-modal';
    
    // Create HTML structure
    modal.innerHTML = `
        <div class="lightbox-overlay"></div>
        <button class="lightbox-close" aria-label="Close gallery">&times;</button>
        <div class="lightbox-container">
            <button class="lightbox-prev" aria-label="Previous image"><i class="fas fa-chevron-left"></i></button>
            <div class="lightbox-content">
                <img class="lightbox-image" src="${images[currentIndex]}" alt="Gallery Image">
                <div class="lightbox-caption">Image 1 of ${images.length}</div>
            </div>
            <button class="lightbox-next" aria-label="Next image"><i class="fas fa-chevron-right"></i></button>
        </div>
        <div class="lightbox-thumbnails"></div>
    `;
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    // Select elements
    const imgEl = modal.querySelector('.lightbox-image');
    const captionEl = modal.querySelector('.lightbox-caption');
    const prevBtn = modal.querySelector('.lightbox-prev');
    const nextBtn = modal.querySelector('.lightbox-next');
    const closeBtn = modal.querySelector('.lightbox-close');
    const overlay = modal.querySelector('.lightbox-overlay');
    const thumbContainer = modal.querySelector('.lightbox-thumbnails');
    
    // Hide arrow buttons if only 1 image
    if (images.length <= 1) {
        prevBtn.style.display = 'none';
        nextBtn.style.display = 'none';
    }
    
    // Build thumbnails
    images.forEach((src, idx) => {
        const thumb = document.createElement('img');
        thumb.className = `lightbox-thumb ${idx === 0 ? 'active' : ''}`;
        thumb.src = src;
        thumb.alt = `Thumbnail ${idx + 1}`;
        thumb.addEventListener('click', () => showImage(idx));
        thumbContainer.appendChild(thumb);
    });
    
    function showImage(index) {
        currentIndex = index;
        imgEl.style.opacity = '0';
        imgEl.style.transform = 'scale(0.95)';
        
        setTimeout(() => {
            imgEl.src = images[currentIndex];
            captionEl.textContent = `Image ${currentIndex + 1} of ${images.length}`;
            
            const thumbs = thumbContainer.querySelectorAll('.lightbox-thumb');
            thumbs.forEach((t, i) => {
                t.classList.toggle('active', i === currentIndex);
            });
            
            imgEl.style.opacity = '1';
            imgEl.style.transform = 'scale(1)';
        }, 150);
    }
    
    prevBtn.addEventListener('click', () => {
        const newIndex = (currentIndex - 1 + images.length) % images.length;
        showImage(newIndex);
    });
    
    nextBtn.addEventListener('click', () => {
        const newIndex = (currentIndex + 1) % images.length;
        showImage(newIndex);
    });
    
    closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', closeModal);
    
    function handleKeyDown(e) {
        if (e.key === 'Escape') closeModal();
        if (e.key === 'ArrowLeft' && images.length > 1) prevBtn.click();
        if (e.key === 'ArrowRight' && images.length > 1) nextBtn.click();
    }
    window.addEventListener('keydown', handleKeyDown);
    
    function closeModal() {
        modal.classList.add('fade-out');
        window.removeEventListener('keydown', handleKeyDown);
        setTimeout(() => {
            modal.remove();
            document.body.style.overflow = '';
        }, 300);
    }
    
    setTimeout(() => {
        modal.classList.add('open');
    }, 10);
}

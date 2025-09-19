
class ImageGallery {
    constructor() {
        this.images = [
            'images/Acer_Wallpaper_01_3840x2400.jpg',
            'images/Acer_Wallpaper_02_3840x2400.jpg',
            'images/Acer_Wallpaper_03_3840x2400.jpg',
            'images/Acer_Wallpaper_04_3840x2400.jpg',
            'images/Acer_Wallpaper_05_3840x2400.jpg'
        ];
        
        this.currentImageIndex = 0;
        this.modal = document.getElementById('modal');
        this.modalImage = document.getElementById('modalImage');
        this.modalClose = document.getElementById('modalClose');
        this.modalPrev = document.getElementById('modalPrev');
        this.modalNext = document.getElementById('modalNext');
        this.modalOverlay = document.getElementById('modalOverlay');
        this.galleryGrid = document.getElementById('galleryGrid');
        
        this.init();
    }
    
    init() {
        this.createGallery();
        this.bindEvents();
    }
    
    createGallery() {
        this.galleryGrid.innerHTML = '';
        
        this.images.forEach((imageSrc, index) => {
            const galleryItem = document.createElement('div');
            galleryItem.className = 'gallery-item loading';
            
            const img = document.createElement('img');
            img.src = imageSrc;
            img.alt = `Gallery Image ${index + 1}`;
            img.dataset.index = index;
            img.onload = () => {
                galleryItem.classList.remove('loading');
            };
            
            img.onerror = () => {
                galleryItem.classList.remove('loading');
                img.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMjAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIiBmaWxsPSIjOTk5Ij5JbWFnZSBub3QgZm91bmQ8L3RleHQ+PC9zdmc+';
            };
            
            galleryItem.appendChild(img);
            this.galleryGrid.appendChild(galleryItem);
            galleryItem.addEventListener('click', () => {
                this.openModal(index);
            });
        });
    }
    
    bindEvents() {
        this.modalClose.addEventListener('click', () => this.closeModal());
        this.modalOverlay.addEventListener('click', () => this.closeModal());
        
        
        this.modalPrev.addEventListener('click', () => this.previousImage());
        this.modalNext.addEventListener('click', () => this.nextImage());
        
        
        document.addEventListener('keydown', (e) => {
            if (this.modal.classList.contains('active')) {
                switch(e.key) {
                    case 'Escape':
                        this.closeModal();
                        break;
                    case 'ArrowLeft':
                        this.previousImage();
                        break;
                    case 'ArrowRight':
                        this.nextImage();
                        break;
                }
            }
        });
        
        let touchStartX = 0;
        let touchEndX = 0;
        
        this.modalContent = document.querySelector('.modal-content');
        
        this.modalContent.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        });
        
        this.modalContent.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            this.handleSwipe();
        });
        
        const handleSwipe = () => {
            const swipeThreshold = 50;
            const diff = touchStartX - touchEndX;
            
            if (Math.abs(diff) > swipeThreshold) {
                if (diff > 0) {
                    this.nextImage();
                } else {
                    this.previousImage();
                }
            }
        };
        
        this.handleSwipe = handleSwipe;
    }
    
    openModal(index) {
        this.currentImageIndex = index;
        this.updateModalImage();
        this.modal.style.display = 'flex';
        

        requestAnimationFrame(() => {
            this.modal.classList.add('active');
        });
        

        document.body.style.overflow = 'hidden';
    }
    
    closeModal() {
        this.modal.classList.remove('active');
        
        // Wait for transition to complete before hiding
        setTimeout(() => {
            this.modal.style.display = 'none';
        }, 300);
        
       
        document.body.style.overflow = 'auto';
    }
    
    updateModalImage() {
        const imageSrc = this.images[this.currentImageIndex];
        this.modalImage.src = imageSrc;
        this.modalImage.alt = `Gallery Image ${this.currentImageIndex + 1}`;
        
       
        this.modalPrev.style.opacity = this.currentImageIndex === 0 ? '0.5' : '1';
        this.modalNext.style.opacity = this.currentImageIndex === this.images.length - 1 ? '0.5' : '1';
    }
    
    previousImage() {
        if (this.currentImageIndex > 0) {
            this.currentImageIndex--;
            this.updateModalImage();
            this.animateImageTransition('prev');
        }
    }
    
    nextImage() {
        if (this.currentImageIndex < this.images.length - 1) {
            this.currentImageIndex++;
            this.updateModalImage();
            this.animateImageTransition('next');
        }
    }
    
    animateImageTransition(direction) {
        // Add a subtle slide animation when changing images
        this.modalImage.style.transform = direction === 'next' ? 'translateX(-20px)' : 'translateX(20px)';
        this.modalImage.style.opacity = '0.7';
        
        setTimeout(() => {
            this.modalImage.style.transform = 'translateX(0)';
            this.modalImage.style.opacity = '1';
        }, 150);
    }
    
   
    addImage(imageSrc) {
        this.images.push(imageSrc);
        this.createGallery();
    }
  
    removeImage(index) {
        if (index >= 0 && index < this.images.length) {
            this.images.splice(index, 1);
            this.createGallery();
        }
    }
}


function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}


document.addEventListener('DOMContentLoaded', () => {
    const gallery = new ImageGallery();
    
    window.addEventListener('resize', debounce(() => {
        if (gallery.modal.classList.contains('active')) {
            gallery.updateModalImage();
        }
    }, 250));
    
   
    const addLoadingIndicator = () => {
        const loadingDiv = document.createElement('div');
        loadingDiv.className = 'loading-indicator';
        loadingDiv.innerHTML = '<div>Loading gallery...</div>';
        loadingDiv.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(0,0,0,0.8);
            color: white;
            padding: 1rem 2rem;
            border-radius: 5px;
            display: none;
            z-index: 9999;
        `;
        document.body.appendChild(loadingDiv);
        return loadingDiv;
    };

    window.gallery = gallery;
});


const GalleryUtils = {
    preloadImages: function(imageUrls) {
        imageUrls.forEach(url => {
            const img = new Image();
            img.src = url;
        });
    },

    generatePlaceholders: function(count = 6) {
        const placeholders = [];
        for (let i = 1; i <= count; i++) {
            placeholders.push(`https://picsum.photos/400/400?random=${i}`);
        }
        return placeholders;
    },
    
 
    isValidImageUrl: function(url) {
        return new Promise((resolve) => {
            const img = new Image();
            img.onload = () => resolve(true);
            img.onerror = () => resolve(false);
            img.src = url;
        });
    }
};
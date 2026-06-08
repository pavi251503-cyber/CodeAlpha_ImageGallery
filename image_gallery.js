document.addEventListener("DOMContentLoaded", () => {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const galleryItems = document.querySelectorAll(".gallery-item");
    
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxCaption = document.getElementById("lightbox-caption");
    const closeBtn = document.querySelector(".close-btn");
    const prevBtn = document.querySelector(".prev-btn");
    const nextBtn = document.querySelector(".next-btn");

    let activeItems = [...galleryItems]; // Tracks visible images based on filter
    let currentIndex = 0;

    // --- Category Filter Logic ---
    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            // Update active button state
            document.querySelector(".filter-btn.active").classList.remove("active");
            button.classList.add("active");

            const filterValue = button.getAttribute("data-filter");

            // Filter items visible in DOM
            galleryItems.forEach(item => {
                if (filterValue === "all" || item.getAttribute("data-category") === filterValue) {
                    item.classList.remove("hide");
                } else {
                    item.classList.add("hide");
                }
            });

            // Re-compile list of visible items for Lightbox index integrity
            activeItems = [...galleryItems].filter(item => !item.classList.contains("hide"));
        });
    });

    // --- Lightbox Functions ---
    const showImage = (index) => {
        if (index < 0) index = activeItems.length - 1;
        if (index >= activeItems.length) index = 0;
        
        currentIndex = index;
        const targetImg = activeItems[currentIndex].querySelector(".gallery-img");
        
        lightboxImg.src = targetImg.src;
        lightboxCaption.textContent = targetImg.alt;
    };

    const openLightbox = (index) => {
        showImage(index);
        lightbox.classList.add("active");
        document.body.style.overflow = "hidden"; // Prevents background scroll
    };

    const closeLightbox = () => {
        lightbox.classList.remove("active");
        document.body.style.overflow = "auto";
    };

    // Open lightbox upon click map
    galleryItems.forEach(item => {
        item.addEventListener("click", () => {
            // Locate index relative to currently visible filtered images
            const visibleIndex = activeItems.indexOf(item);
            if (visibleIndex !== -1) openLightbox(visibleIndex);
        });
    });

    // Navigation Click Events
    nextBtn.addEventListener("click", (e) => {
        e.stopPropagation(); // Stops backdrop click events
        showImage(currentIndex + 1);
    });

    prevBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        showImage(currentIndex - 1);
    });

    closeBtn.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    // Keyboard Shortcuts
    document.addEventListener("keydown", (e) => {
        if (!lightbox.classList.contains("active")) return;
        
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowRight") showImage(currentIndex + 1);
        if (e.key === "ArrowLeft") showImage(currentIndex - 1);
    });
});
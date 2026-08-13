function showChapter(id) {
    document.querySelectorAll('.chapter-section').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

function goBack() {
    document.querySelectorAll('.chapter-section').forEach(s => s.classList.remove('active'));
    document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
}

// Slideshow automatico para cada capitulo
function startSlideshow(containerId, interval) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const slides = container.querySelectorAll('.bg-slide');
    if (slides.length <= 1) return;
    let current = 0;
    setInterval(() => {
        slides[current].classList.remove('active');
        current = (current + 1) % slides.length;
        slides[current].classList.add('active');
    }, interval);
}

// Iniciar slideshows con diferentes intervalos
startSlideshow('slideshow-cap1', 5000); // 5 segundos
startSlideshow('slideshow-cap2', 6000); // 6 segundos
startSlideshow('slideshow-cap3', 5500); // 5.5 segundos

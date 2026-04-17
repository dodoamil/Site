document.addEventListener('DOMContentLoaded', () => {
    // Contact form WhatsApp redirect
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const nome = document.getElementById('nomeCliente').value;
            const tel = document.getElementById('telefoneCliente').value;
            const message = "Olá! Meu nome é " + nome + ", número " + tel + ". Gostaria de agendar uma consulta ou avaliação.";
            const whatsappUrl = "https://wa.me/5511995076625?text=" + encodeURIComponent(message);
            window.open(whatsappUrl, '_blank');
        });
    }
});

window.initReviews = function() {
    const slider = document.getElementById('reviewsSlider');
    if (!slider) return;

    const request = {
        placeId: 'ChIJv9q2q6JbzpQRr9i58e3otmU',
        fields: ['name', 'rating', 'reviews']
    };

    const mapDiv = document.getElementById('map') || document.createElement('div');
    const service = new google.maps.places.PlacesService(mapDiv);

    service.getDetails(request, (place, status) => {
        if (status === google.maps.places.PlacesServiceStatus.OK && place.reviews) {
            const reviews = place.reviews;
            
            slider.innerHTML = reviews.map(r => {
                const avatarSrc = r.profile_photo_url ? r.profile_photo_url : `https://ui-avatars.com/api/?name=${encodeURIComponent(r.author_name)}&background=e57399&color=fff&size=50`;
                
                let starsHtml = '';
                for(let i=0; i<5; i++) {
                    if(i < r.rating) {
                        starsHtml += '<i class="fa-solid fa-star"></i>';
                    } else {
                        starsHtml += '<i class="fa-regular fa-star" style="color: #ccc;"></i>';
                    }
                }

                return `
                <div class="testimonial-card">
                    <div class="client-header">
                        <img src="${avatarSrc}" referrerpolicy="no-referrer" alt="${r.author_name}">
                        <div class="client-info">
                            <h4>${r.author_name}</h4>
                            <span class="review-date">${r.relative_time_description}</span>
                        </div>
                        <i class="fa-brands fa-google google-icon"></i>
                    </div>
                    <div class="stars">
                        ${starsHtml}
                    </div>
                    <p>"${r.text}"</p>
                </div>
                `;
            }).join('');

            let scrollAmount = 0;
            const scrollStep = slider.offsetWidth > 600 ? 380 : 320; 
            
            setInterval(() => {
                if (slider.scrollLeft >= (slider.scrollWidth - slider.clientWidth - 10)) {
                    slider.scrollTo({ left: 0, behavior: 'smooth' });
                } else {
                    slider.scrollBy({ left: scrollStep, behavior: 'smooth' });
                }
            }, 4000); 
        } else {
            console.error("Google Places API failure:", status);
        }
    });
};

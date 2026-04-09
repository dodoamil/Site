document.addEventListener('DOMContentLoaded', () => {
    
    // Lista de depoimentos realistas mocked
    const reviewsPool = [
        { name: "Camila Rodrigues", date: "Há 2 dias", text: "Excelente atendimento! Minhas dores sumiram após a primeira sessão. O ambiente é maravilhoso e as profissionais são muito atenciosas.", avatar: "avatar1.jpg" },
        { name: "Mariana Alencar", date: "Há 1 semana", text: "Nunca vi uma clínica tão higiênica e bem preparada. A decoração em tons de rosa é muito relaxante. Recomendo de olhos fechados!", avatar: "avatar2.jpg" },
        { name: "Beatriz Oliveira", date: "Há 3 semanas", text: "Lugar incrível para fazer as unhas e tratar os pés com cuidado. As ferramentas são esterilizadas e tudo super novo. Nota 10!", avatar: "avatar1.jpg" }, // Reuse avatars if needed, or place initials
        { name: "Fernanda Costa", date: "Há 1 mês", text: "Resolveu meu problema de unha encravada sem nenhuma dor! Eu tinha pavor de ir numa podóloga, mas elas me passaram muita segurança.", avatar: "avatar2.jpg" },
        { name: "João Pedro Silva", date: "Há 2 meses", text: "Fui por recomendação para remover calosidades que me machucavam ao caminhar. Saí de lá pisando nas nuvens! Recomendo.", avatar: "" },
        { name: "Juliana Santos", date: "Há 2 meses", text: "Spa de pés maravilhoso, o cuidado e o ambiente valem muito a pena. Ótimo custo benefício e as poltronas são super confortáveis.", avatar: "avatar1.jpg" },
        { name: "Carlos Mendes", date: "Há 3 meses", text: "Profissionais extremamante competentes. Estava sentindo muita dor por fungos nas unhas e o tratamento a laser feito por elas foi rápido e eficaz.", avatar: "" },
        { name: "Ana Clara", date: "Há 4 meses", text: "Eu amo! Visito a clínica mensalmente para manutenção preventiva. A recepção é super calorosa...", avatar: "avatar2.jpg" },
        { name: "Roberta Nunes", date: "Há 5 meses", text: "Fiz o tratamento de hidratação profunda também, e nossa, meus pés saíram hidratados e lisos como seda. Recomendo a experiência.", avatar: "avatar1.jpg" },
        { name: "Márcia Gonçalves", date: "Há 6 meses", text: "Tive um excelente resultado com a cauterização de verruga plantar. O processo foi tranquilo, me explicaram tudo direitinho e sanaram todas dúvidas.", avatar: "avatar2.jpg" }
    ];

    // Select random 5
    const shuffled = reviewsPool.sort(() => 0.5 - Math.random());
    const selectedReviews = shuffled.slice(0, 5);

    const slider = document.getElementById('reviewsSlider');

    if(slider) {
        // Build HTML
        slider.innerHTML = selectedReviews.map(r => {
            const avatarSrc = r.avatar ? `img/${r.avatar}` : `https://ui-avatars.com/api/?name=${encodeURIComponent(r.name)}&background=e57399&color=fff&size=50`;
            return `
            <div class="testimonial-card">
                <div class="client-header">
                    <img src="${avatarSrc}" alt="${r.name}">
                    <div class="client-info">
                        <h4>${r.name}</h4>
                        <span class="review-date">${r.date}</span>
                    </div>
                    <i class="fa-brands fa-google google-icon"></i>
                </div>
                <div class="stars">
                    <i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i>
                </div>
                <p>"${r.text}"</p>
            </div>
            `;
        }).join('');

        // Auto slide logic
        let scrollAmount = 0;
        const scrollStep = slider.offsetWidth > 600 ? 380 : 320; // Aproxima a largura do card + gap
        
        setInterval(() => {
            if (slider.scrollLeft >= (slider.scrollWidth - slider.clientWidth - 10)) {
                // Return to start
                slider.scrollTo({ left: 0, behavior: 'smooth' });
            } else {
                slider.scrollBy({ left: scrollStep, behavior: 'smooth' });
            }
        }, 4000); // Mudar de slide a cada 4 segundos
    }

});

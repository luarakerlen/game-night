// Configuração da data do evento: 13 de dezembro de 2025 às 18:30
const eventDate = new Date('December 13, 2025 18:30:00').getTime();

// Atualiza o contador a cada segundo
const countdown = setInterval(function() {
    // Data e hora atuais
    const now = new Date().getTime();
    
    // Diferença entre a data do evento e a data atual
    const distance = eventDate - now;
    
    // Cálculos para dias, horas, minutos e segundos
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);
    
    // Exibe o resultado nos elementos HTML
    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
    
    // Se a contagem regressiva terminar
    if (distance < 0) {
        clearInterval(countdown);
        document.getElementById('countdown').innerHTML = "<div class='event-started'>O evento está rolando! 🎉</div>";
    }
}, 1000);

// Efeito de rolagem suave para links internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Animação de scroll para as seções
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
        }
    });
}, observerOptions);

document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// Adiciona classe de carregamento ao body quando a página carregar
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});

// Atualiza o texto do contador de vagas restantes
function updateRemainingSpots() {
    // Simulação - na implementação real, você buscaria esse dado do seu backend
    const totalSpots = 20;
    const spotsTaken = 8; // Exemplo - substitua pelo valor real
    const remainingSpots = totalSpots - spotsTaken;
    
    const spotsElement = document.querySelector('.remaining-spots');
    if (spotsElement) {
        spotsElement.textContent = `Apenas ${remainingSpots} de ${totalSpots} vagas restantes!`;
        
        if (remainingSpots < 5) {
            spotsElement.classList.add('warning');
        }
    }
}

// Chama a função para atualizar as vagas restantes
updateRemainingSpots();

// Adiciona efeito de hover nos botões
const buttons = document.querySelectorAll('.btn');
buttons.forEach(button => {
    button.addEventListener('mouseover', function() {
        this.style.transform = 'translateY(-2px)';
        this.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.2)';
    });
    
    button.addEventListener('mouseout', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = 'none';
    });
});

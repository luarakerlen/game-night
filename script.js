// Configuração da data do evento: 13 de dezembro de 2025 às 18:30
const eventDate = new Date('December 13, 2025 18:30:00').getTime();

// Atualiza o contador a cada segundo
const countdown = setInterval(function() {
    const now = new Date().getTime();
    const distance = eventDate - now;
    
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);
    
    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
    
    if (distance < 0) {
        clearInterval(countdown);
        document.getElementById('countdown').innerHTML = "<div class='event-started'>O evento está rolando! 🎉</div>";
    }
}, 1000);

// Função para o FAQ
document.addEventListener('DOMContentLoaded', function() {
    // Abre a primeira pergunta por padrão
    const firstQuestion = document.querySelector('.faq-question');
    if (firstQuestion) {
        firstQuestion.classList.add('active');
        firstQuestion.nextElementSibling.style.maxHeight = firstQuestion.nextElementSibling.scrollHeight + 'px';
    }

    // Adiciona evento de clique para as perguntas do FAQ
    document.querySelectorAll('.faq-question').forEach(question => {
        question.addEventListener('click', function() {
            const answer = this.nextElementSibling;
            const isOpen = this.classList.contains('active');
            
            // Fecha todas as outras perguntas
            document.querySelectorAll('.faq-question').forEach(item => {
                if (item !== this) {
                    item.classList.remove('active');
                    item.nextElementSibling.style.maxHeight = null;
                }
            });
            
            // Alterna a pergunta clicada
            if (isOpen) {
                this.classList.remove('active');
                answer.style.maxHeight = null;
            } else {
                this.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });

    // Rolagem suave para os links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('data-target');
            if (targetId) {
                e.preventDefault();
                const targetElement = document.querySelector('.' + targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Botão de voltar ao topo
    const scrollToTopBtn = document.querySelector('.scroll-to-top');
    if (scrollToTopBtn) {
        scrollToTopBtn.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Mostrar/ocultar botão de voltar ao topo
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            if (scrollToTopBtn) scrollToTopBtn.style.display = 'inline-block';
        } else {
            if (scrollToTopBtn) scrollToTopBtn.style.display = 'none';
        }
    });

    // Adiciona classe de carregamento ao body
    document.body.classList.add('loaded');

    // Atualiza o texto do contador de vagas restantes
    function updateRemainingSpots() {
        const totalSpots = 40;
        const spotsTaken = 25; // Exemplo - substitua pelo valor real
        const remainingSpots = totalSpots - spotsTaken;
        
        const spotsElements = document.querySelectorAll('.warning');
        spotsElements.forEach(element => {
            if (element.textContent.includes('disponíveis')) {
                element.textContent = `Apenas ${remainingSpots} de ${totalSpots} ingressos disponíveis!`;
                
                if (remainingSpots < 5) {
                    element.classList.add('warning-pulse');
                }
            }
        });
    }

    // Chama a função para atualizar as vagas restantes
    updateRemainingSpots();

    // Adiciona efeito de hover nos botões
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('mouseover', function() {
            this.style.transform = 'translateY(-3px)';
            this.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.2)';
        });
        
        button.addEventListener('mouseout', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.1)';
        });
    });
});

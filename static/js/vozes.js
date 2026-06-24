document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        const audioElement = card.querySelector('.audio-personagem');
        // Se a carta tiver um áudio (para evitar erros em card que não tenham)
        if (audioElement) {
            // Definimos um volume agradável (30%)
            audioElement.volume = 0.5;
            card.addEventListener('mouseenter', () => {
                // O .catch é uma boa prática porque os browsers modernos (como o Chrome) 
                // bloqueiam áudio automático se o utilizador ainda não tiver clicado em nada na página
                audioElement.play().catch(error => {
                    console.log("Áudio bloqueado pelo navegador até o utilizador interagir com a página.");
                });
            });
            card.addEventListener('mouseleave', () => {
                audioElement.pause();
                audioElement.currentTime = 0; // Volta a "fita" para o segundo 0
            });
        }
    });
});

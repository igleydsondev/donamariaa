document.addEventListener('DOMContentLoaded', () => {
    const revealButton = document.getElementById('reveal-button');
    const surprisePhoto = document.querySelector('.surprise-photo');
    const mysteryBox = document.getElementById('mystery-box');
    const mysteryCover = document.querySelector('.mystery-cover');
    const surpriseSection = document.querySelector('.surprise-section');

    revealButton.addEventListener('click', () => {
        // Remove a classe 'hidden' da foto surpresa
        surprisePhoto.classList.remove('hidden');
        
        // Adiciona a classe 'revealed' para a animação de opacidade no CSS
        surprisePhoto.classList.add('revealed');
        
        // Oculta a capa de mistério
        mysteryCover.style.opacity = '0';
        
        // Adiciona a classe 'revealed' à seção para mudar o estilo do botão
        surpriseSection.classList.add('revealed');

        // Opcional: Altera o texto do botão após a revelação
        revealButton.textContent = "Surpresa Revelada!";
    });
});
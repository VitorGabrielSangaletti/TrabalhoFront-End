

document.addEventListener('DOMContentLoaded', () => {
    //   Formulário de Cadastro 
    const cadastroForm = document.getElementById('cadastroForm');

    if (cadastroForm) {
        cadastroForm.addEventListener('submit', function(event) {
            event.preventDefault(); // Impede o envio padrão da página

            // Pega os dados do formulário para exibir no alerta
            const nome = document.getElementById('nome').value;
            const email = document.getElementById('email').value;

            // Simula o envio e mostra uma mensagem de sucesso
            alert(` Cadastro realizado com sucesso, ${nome}! \n\nVocê receberá a magia Ghibli em breve no email: ${email}.`);
            
            // Limpa o formulário após o "envio"
            cadastroForm.reset();
        });
    }


    console.log(`Página atual carregada: ${window.location.pathname}`);
});

// Carrossel 
const sliderTrack = document.getElementById('sliderTrack');
const slides = document.querySelectorAll('.slide');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');

let currentSlide = 0;

function updateSlider() {
    const offset = -currentSlide * 100; 
    sliderTrack.style.transform = `translateX(${offset}vw)`;
}


if (sliderTrack) {
    nextBtn.addEventListener('click', () => {
        if (currentSlide < slides.length - 1) {
            currentSlide++;
        } else {
            currentSlide = 0; 
        }
        updateSlider();
    });

    prevBtn.addEventListener('click', () => {
        if (currentSlide > 0) {
            currentSlide--;
        } else {
            currentSlide = slides.length - 1; 
        }
        updateSlider();
    });
}
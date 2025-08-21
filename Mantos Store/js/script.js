const prevButton = document.getElementById('prev');
const nextButton = document.getElementById('next');
const items = document.querySelectorAll('.item');
const dots = document.querySelectorAll('.dot');
const numberIndicator = document.querySelector('.numbers');
const list = document.querySelector('.list');

//let ou const
//const = valor não troca
//let = valor pode trocar
let active = 0;
const total = items.length;
let timer; //função de temporizador

function update(direction) {
    document.querySelector('.item.active').classList.remove('active');
    document.querySelector('.dot.active').classList.remove('active');

    if(direction > 0) {
        active = active + 1

        if(active === total) {
            active = 0;
        }
    }

    else if(direction < 0) {
        active = active - 1;

        if(active < 0) {
            active = total - 1;
        }
    }

    items[active].classList.add('active');
    dots[active].classList.add('active');

    numberIndicator.textContent = String(active + 1).padStart(2, '0')
}

prevButton.addEventListener('click', () => {
    update(-1)
})

nextButton.addEventListener('click', () => {
    update(1)
})

clearInterval(timer); // Limpa o temporizador anterior, ele vai chamando a função de limpar a cada 5 segundos   
timer = setInterval(() => {
    update(1); //elevai passar 1 para a função update, que vai atualizar o slide
}, 10000); // Atualiza automaticamente a cada 5 segundos




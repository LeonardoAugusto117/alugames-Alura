function alterarStatus(id) {

    let clicarBotao = document.getElementById(`game-${id}`);
    let imagem = clicarBotao.querySelector('.dashboard__item__img');
    let botao = clicarBotao.querySelector('.dashboard__item__button');



    if(imagem.classList.contains('dashboard__item__img--rented')){
        imagem.classList.remove('dashboard__item__img--rented');
        imagem.classList.add('dashboard__item__img');
    }else{
            imagem.classList.add('dashboard__item__img--rented');
    }

    if(botao.classList.contains('dashboard__item__button--return')){
        botao.classList.remove('dashboard__item__button--return');
        botao.classList.add('dashboard__item__button');
        botao.textContent = "Alugar";
    }else{
        botao.classList.add('dashboard__item__button--return');
        botao.textContent = "Devolver";
    }

}

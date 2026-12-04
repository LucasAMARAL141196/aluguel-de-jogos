let jogosAlugados = document.querySelectorAll('.dashboard__item__img--rented').length;

function contarExibirJogosAlugados() {
    console.log(`Total de jogos alugados: ${jogosAlugados}`);
}

function alterarStatus(id) {
    let gameClicado = document.getElementById(`game-${id}`);
    let imagem = gameClicado.querySelector('.dashboard__item__img');
    let botao = gameClicado.querySelector('.dashboard__item__button');
    let nomeJogo = gameClicado.querySelector('.dashboard__item__name');

    // Verifica se o jogo já está alugado
    if (imagem.classList.contains('dashboard__item__img--rented')) {
        imagem.classList.remove('dashboard__item__img--rented');
        botao.classList.remove('dashboard__item__button--return');
        botao.textContent = "Alugar";
        jogosAlugados--;
        alert(`Você devolveu o jogo: ${nomeJogo.textContent}`);
    } else {
        // Confirmação antes de alugar
        let confirmar = confirm(`Você tem certeza que deseja alugar o jogo "${nomeJogo.textContent}"?`);
        
        if (confirmar) {
            // Pergunta quantas vezes ele já alugou
            let quantidade = prompt("Quantas vezes você já alugou este jogo?");
            
            // Caso o usuário cancele ou deixe vazio, evita erro
            if (!quantidade) {
                quantidade = 0;
            }

            imagem.classList.add('dashboard__item__img--rented');
            botao.classList.add('dashboard__item__button--return');
            botao.textContent = "Devolver";
            jogosAlugados++;

            alert(`Você alugou o jogo "${nomeJogo.textContent}"!\nVocê já alugou este jogo ${quantidade} vezes.`);
        } else {
            alert("Aluguel cancelado.");
        }
    }

    contarExibirJogosAlugados();
}

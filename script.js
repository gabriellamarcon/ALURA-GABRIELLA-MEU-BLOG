// Função para alternar o tema claro/escuro
function alternarTema() {
    document.documentElement.classList.toggle('tema-escuro');
}

// Função para gerenciar as curtidas (permite apenas uma escolha por post)
function curtir(idElemento, btn) {
    const contador = document.getElementById(idElemento);
    let valorAtual = parseInt(contador.innerText);

    const grupo = btn.closest('.grupo-interacoes');
    const outroBotao = grupo.querySelector('.botao-acao.curtido');

    if (btn.classList.contains('curtido')) {
        valorAtual--;
        btn.classList.remove('curtido');
        contador.innerText = valorAtual;
    } else {
        if (outroBotao) {
            outroBotao.classList.remove('curtido');
            const outroSpan = outroBotao.querySelector('span');
            let outroValor = parseInt(outroSpan.innerText);
            outroValor--;
            outroSpan.innerText = outroValor;
        }

        valorAtual++;
        btn.classList.add('curtido');
        contador.innerText = valorAtual;
    }
}
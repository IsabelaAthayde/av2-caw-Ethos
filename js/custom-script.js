const personagemDisplay = document.querySelector('aside section:first-of-type');
const skinsProntasContainer = document.getElementById('skins-prontas');
const silhuetasContainers = document.querySelectorAll('.silhuetas-img');
const buttonsContainer = document.getElementById('buttons');
const salvarLookBtn = document.querySelector('aside button');
const looksFavContainer = document.getElementById('looks');

let personagemSrcSalvo = "";

function gerarItens(silhueta) {
    return `
        <section class="look-salvo" ><img style="width:4rem" src="/src/personagens/s2/fnaf.png" alt="pessoa adulta"></section>
        <section class="look-salvo"><img src="/src/personagens/s1/mlp.png" alt="pessoa adulta"></section>

        <section class="look-salvo"><img src="/src/personagens/${silhueta}/look1.png" alt="pessoa adulta"></section>
        <section class="look-salvo"><img src="/src/personagens/${silhueta}/look2.png" alt="pessoa adulta"></section>
        <section class="look-salvo"><img src="/src/personagens/${silhueta}/look3.png" alt="pessoa adulta"></section>
        <section class="look-salvo"><img src="/src/personagens/${silhueta}/look4.png" alt="pessoa adulta"></section>
        <section class="look-salvo"><img src="/src/personagens/${silhueta}/look5.png" alt="pessoa adulta"></section>
        <section class="look-salvo"><img src="/src/personagens/${silhueta}/look6.png" alt="pessoa adulta"></section>
        <section class="look-salvo"><img src="/src/personagens/${silhueta}/look7.png" alt="pessoa adulta"></section>
    `;
}

//Ao escolher outra silhueta o evento nao sai
function ativarEventoSkin() {
    skinsProntasContainer.querySelectorAll('img').forEach(function(img) {
        img.addEventListener('click', function(el) {
            personagemSrcSalvo = el.target.src;
            personagemDisplay.innerHTML = `<img src="${el.target.src}" alt="pessoa adulta"/>`;
            localStorage.setItem('personagemSelecionado', el.target.src);
        });
    });

    looksFavContainer.querySelectorAll('img').forEach(function(img) {
        img.addEventListener('click', function(el) {
            personagemSrcSalvo = el.target.src;
            personagemDisplay.innerHTML = `<img src="${el.target.src}" alt="pessoa adulta"/>`;
            localStorage.setItem('personagemSelecionado', el.target.src);
        });
    });
}

//Mostra as 2 silhuetas
skinsProntasContainer.innerHTML = gerarItens('s1');
ativarEventoSkin();

silhuetasContainers[0].addEventListener('click', function() {
    skinsProntasContainer.innerHTML = gerarItens('s1');
    ativarEventoSkin();
});


silhuetasContainers[1].addEventListener('click', function() {
    skinsProntasContainer.innerHTML = gerarItens('s2');
    ativarEventoSkin();
});

//Aba de funcionalidade de salvar e carregar os looks

function gerarLookSalvo(src) {
    return `
        <section class="look-salvo" style="position: relative;">
            <img src=${src} alt="Descrição do Look" style="max-width: 100%; max-height: 100%; display: block; margin: 0 auto;">
            <button class="delete-button" title="${src}">&times;</button>
        </section>
    `;
}

function carregarLooksSalvos() {
    looksFavContainer.innerHTML = '';
    const looksSalvos = JSON.parse(localStorage.getItem('looksSalvos')) || [];

    looksSalvos.forEach(function(src) {
        looksFavContainer.innerHTML += gerarLookSalvo(src);
    });

    looksFavContainer.querySelectorAll('img').forEach(function(img) {
        img.addEventListener('click', function(el) {
            personagemSrcSalvo = el.target.src;
            personagemDisplay.innerHTML = `<img src="${el.target.src}" alt="pessoa adulta"/>`;
            localStorage.setItem('personagemSelecionado', el.target.src);
        });
    });

    document.querySelectorAll('.delete-button').forEach(function(botao) {
        botao.addEventListener('click', function () {
            const srcExcluir = botao.title;
            excluirLook(srcExcluir);
        });
    });
}

skinsProntasContainer.querySelectorAll('img').forEach(function(img) {
    img.addEventListener('click', function(el) {
        personagemSrcSalvo = el.target.src;
        personagemDisplay.innerHTML =   `<img src="${el.target.src}" alt="pessoa adulta"/>`;
        localStorage.setItem('personagemSelecionado', el.target.src);
    });
});

function excluirLook(src) {
    let looksSalvos = JSON.parse(localStorage.getItem('looksSalvos')) || [];

    for (let i = 0; i < looksSalvos.length; i++) {
        if (looksSalvos[i] === src) {
            looksSalvos.splice(i, 1);
            break;
        }
    }

    localStorage.setItem('looksSalvos', JSON.stringify(looksSalvos));
    carregarLooksSalvos();
}

salvarLookBtn.addEventListener('click', function () {
    let looksSalvos = JSON.parse(localStorage.getItem('looksSalvos')) || [];
    const personagemSalvoSrc = localStorage.getItem('personagemSelecionado');

    if (!personagemSalvoSrc) {
        alert('Nenhum personagem selecionado para salvar!');
        return;
    }

    looksSalvos.push(personagemSalvoSrc);

    localStorage.setItem('looksSalvos', JSON.stringify(looksSalvos));
    alert('Look salvo!');
    carregarLooksSalvos();
});

// Mostrar looks favoritos e personagem atual ao recarregar pagina tambem

const ultimoSelecionado = localStorage.getItem('personagemSelecionado');

if (ultimoSelecionado) {
    personagemDisplay.innerHTML = `<img src=${ultimoSelecionado} alt="pessoa adulta"/>`;
}

carregarLooksSalvos();
const personagemDisplay = document.querySelector('aside section:first-of-type');
const skinsProntasContainer = document.getElementById('skins-prontas');

const silhuetasContainers = document.querySelectorAll('.silhuetas-img');
const personalizacaoContainer = document.getElementById('personalizacao');

function gerarItens(silhueta) 
{
    return `
        <h3>Cabeça</h3>
        <section class="alinharH ${(silhueta === "s2") ? "cabeca-s2 roupa-s2" : "tamanho-s1"}">
            
            <img src="./src/${silhueta}-itens/cabeca/c1-t1.svg" alt="Cabeça 1">
            <img src="./src/${silhueta}-itens/cabeca/c2-t1.svg" alt="Cabeça 2">
            <img src="./src/${silhueta}-itens/cabeca/c1-t2.svg" alt="Cabeça 3">
            <img src="./src/${silhueta}-itens/cabeca/c2-t2.svg" alt="Cabeça 4">
            <img src="./src/${silhueta}-itens/cabeca/c1-t3.svg" alt="Cabeça 5">
            <img src="./src/${silhueta}-itens/cabeca/c2-t3.svg" alt="Cabeça 6">
            <img src="./src/${silhueta}-itens/cabeca/c1-t4.svg" alt="Cabeça 7">
            <img src="./src/${silhueta}-itens/cabeca/c2-t4.svg" alt="Cabeça 8">
        </section>

        <h3>Corpo</h3>
        <section class="alinharH tamanho-s1">
            <img src="./src/${silhueta}-itens/corpo/t1.svg" alt="Corpo 1">
            <img src="./src/${silhueta}-itens/corpo/t2.svg" alt="Corpo 2">
            <img src="./src/${silhueta}-itens/corpo/t3.svg" alt="Corpo 3">
            <img src="./src/${silhueta}-itens/corpo/t4.svg" alt="Corpo 4">
        </section>
    
        <h3>Roupas</h3>
        <section class="alinharH  tamanho-s1">
            <img src="./src/${silhueta}-itens/blusas/b1.png" alt="Roupa 1">
            <img src="./src/${silhueta}-itens/blusas/b2.png" alt="Roupa 2">
            <img src="./src/${silhueta}-itens/blusas/b3.png" alt="Roupa 3">
        </section>

        <section class="alinharH tamanho-s1">    
            <img src="./src/${silhueta}-itens/calcas/c1.png" alt="Roupa 1">
            <img src="./src/${silhueta}-itens/calcas/c2.png" alt="Roupa 2">
            <img src="./src/${silhueta}-itens/calcas/c3.png" alt="Roupa 3">
        </section>
    `;
}

silhuetasContainers[0].addEventListener('click', function() {
    silhuetasContainers[0].style.display = "none";
    silhuetasContainers[1].style.display = "none";
    personalizacaoContainer.style.flexDirection = "column";

    personalizacaoContainer.innerHTML = gerarItens('s1');
});


silhuetasContainers[1].addEventListener('click', function() {
    silhuetasContainers[0].style.display = "none";
    silhuetasContainers[1].style.display = "none";
    personalizacaoContainer.style.flexDirection = "column";
    personalizacaoContainer.style.flexDirection = "column";


    personalizacaoContainer.innerHTML = gerarItens('s2');
});

skinsProntasContainer.querySelectorAll('img').forEach(function(img) {
    img.addEventListener('click', function(el) {
        personagemDisplay.innerHTML = `<img src=${el.target.src} alt="pessoa adulta"/>`;
        localStorage.setItem('personagemSelecionado', el.target.src);
    });
});

const ultimoSelecionado = localStorage.getItem('personagemSelecionado');

if (ultimoSelecionado) {
    personagemDisplay.innerHTML = `<img src=${ultimoSelecionado} alt="pessoa adulta"/>`;
}
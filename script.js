const start_btn = document.getElementById('start');
let jogo_tela = document.getElementById('jogo');
let texto1_jogo = document.querySelector('#texto-jogo p:first-of-type');
let texto2_jogo = document.querySelector('#texto-jogo p:last-of-type');
let avancar_btn = document.querySelector('#texto-jogo img');
let objeto_valioso = document.getElementById('objeto');
let perso_2 = document.querySelector('#jogo > img:nth-child(2)');

let opc;
let cenaAtual = 0;

const textosPrincipais = [
    "Um homem encapuzado deixa cair um objeto valioso no chão. Pelo seu brilho e detalhes, parece valer uma fortuna, algo que mudaria a vida de qualquer um.",
    "Você vê o objeto brilhante no chão! A ideia de que ele poderia mudar a sua vida surge na sua mente... Você decide ficar com o objeto e volta para casa.",
    "Mas a noite chega, e com ela, um peso estranho. Imagens como memórias do passado e sons começam a surgir na sua mente, como sussurros e vultos. Você sente dores horriveis que não consegue explicar.",
    "De repente, você se vê de volta no mesmo lugar onde encontrou o objeto, como se o tempo tivesse voltado. É claro: precisa devolver aquilo.",
    "Você corre para alcançar a pessoa encapuzada, mas de repente...",
    "Você decide parar para ajudar a senhora. Ela sorri agradecida e explica que se perdeu... então você a ajuda como pode.",
    "Você corre para alcançar o homem. Ele vira a esquina e some de vista. Seu coração bate forte. A chance de devolver o objeto parece escapar.",
    "Você decide que o objeto valioso é mais importante e continua correndo, deixando a senhora para trás. Você consegue se aproximar um pouco do encapuzado... mas escuta um estalo vindo do objeto.", 
    "Você corre em direção ao caminho mais curto, mas, sem perceber, tropeça em um buraco. O objeto valioso voa da sua mão, caindo no chão e rachando, seguido por um estalo.",
    "Você olha para a frente. A rua está fechada por obras, então não tem como passar. Você precisaria voltar e ir pelo outro caminho.",
    "Você pega o caminho mais longo e mais movimentado.",
    "Você chega a uma ponte. Lá, você vê o homem encapuzado. Ao lado dele, está a mesma senhora que você viu perdida antes."  
];

const textosPerguntas = [
    "Você irá devolver?",
    "O que você faz?", 
    "Qual caminho você irá seguir?", 
    "Tem certeza que quer devolver?"
];

const opcoesDeEscolha = [
    ["Sim", "Não"],
    ["Ajudar a idosa", "Ignorar a idosa"], 
    ["Caminho Curto", "Caminho Longo"],
    ["Sim", "Não"]
];

let indiceTextoAtual = 0;
let limiteTextoAtual = 0;

function avancarTexto() {
    indiceTextoAtual++;

    if (indiceTextoAtual < limiteTextoAtual) 
    {
        texto1_jogo.innerText = textosPrincipais[indiceTextoAtual];
    }
    else
    {
        avancar_btn.removeEventListener('click', avancarTexto);
        avancar_btn.style.display = 'none'; 
        if(cenaAtual < 5) 
        {
            mudarCena(cenaAtual);
        }
    }
}

function passarTexto(ini, qtd) {
    indiceTextoAtual = ini;
    limiteTextoAtual = ini + qtd;

    texto2_jogo.innerText = '';
    if (opc) 
    {
        opc.forEach(button => button.style.display = 'none');
    }

    avancar_btn.removeEventListener('click', avancarTexto);
    
    texto1_jogo.innerText = textosPrincipais[indiceTextoAtual];


    avancar_btn.style.display = 'block';
    avancar_btn.addEventListener('click', avancarTexto);
    

}

function mudarCena(cena) {
    if (opc) {
        opc.forEach(button => button.style.display = 'block');
    }

    switch(cena) {
        case 0:
            jogo_tela.innerHTML = `
                <img src="/src/personagens/look1.png" alt="mulher"/>
                <img src="/src/personagens/encapuzado.png" alt="Uma pessoa misteriosa"/>
            
                <button class="opcao texto-branco">Sim</button>
                <button class="opcao texto-branco">Não</button>
                <img id="objeto" src="/src/objeto.svg" alt="objeto valioso"/>
                
                <section id="texto-jogo">
                    <p>${textosPrincipais[0]}</p>
                    <p>${textosPerguntas[0]}</p>
                    <img src="/src/icon/Arrow.svg" alt="seta">
                </section>`;

            
            texto1_jogo = document.querySelector('#texto-jogo p:first-of-type');
            texto2_jogo = document.querySelector('#texto-jogo p:last-of-type');
            avancar_btn = document.querySelector('#texto-jogo > img');

            avancar_btn.style.display = 'none';
            opc = document.querySelectorAll('.opcao');
            objeto_valioso = document.getElementById('objeto');
            perso_2 = document.querySelector('#jogo > img:nth-child(2)');

            break;
        case 1:
            perso_2.src = "/src/personagens/idosa.png";
            perso_2.classList.add('idosa');


            opc[0].innerText = opcoesDeEscolha[1][0];
            opc[1].innerText = opcoesDeEscolha[1][1];

            texto1_jogo.innerText = "Você encontra uma senhora, com o rosto cansado e a mão estendida, pedindo ajuda. Ela parece frágil e um pouco perdida.";
            texto2_jogo.innerText = "O que você faz?";
            break;

        case 2:
            jogo_tela.style.background = "url('/src/jogo-bg/BG1.png');"

            opc[0].innerText = opcoesDeEscolha[2][0];
            opc[1].innerText = opcoesDeEscolha[2][1];

            texto1_jogo.innerText = "À sua frente, o caminho se divide. Um parece mais rápido, uma viela estreita. O outro é mais longo e aberto, com algumas pessoas passando. Ambos os caminhos vão para o mesmo lugar.";
            texto2_jogo.innerText = "Qual caminho você irá seguir?";
            break;
        case 3:
            //ainda foto da bifurcaçao ou do caminho fechado
            opc[0].innerText = opcoesDeEscolha[3][0];
            opc[1].innerText = opcoesDeEscolha[3][1];

            texto1_jogo.innerText = "Você olha o objeto na sua mão. Ele está muito danificado agora. Aquela rachadura feia toma conta de uma boa parte dele.";
            texto2_jogo.innerText = "Tem certeza que quer devolver?";
            break;
        case 4:
            // bg da ponte
            jogo_tela.style.background = "url('/src/jogo-bg/BG1.png');"
            opc[0].style.display = 'none';
            opc[1].style.display = 'none';
            break;

        default:
            //cena fim tela preta
            jogo_tela.innerHTML = "<p style='margin: auto; text-align: center; color: white; font-weight: bold; font-size: 56px; background-color: black; border-radius: 8px'>Fim da Simulação!</p>";
            jogo_tela.style.background = "url('/src/jogo-bg/end-glitch.gif')";
            jogo_tela.style.filter = "hue-rotate(290deg)";

            setTimeout(() => {
                jogo_tela.innerHTML = "<button style='filter: hue-rotate(45deg); margin: auto;'>Recomeçar</button> </section> ";
            }, 3000);
            break;

    } 
}




start_btn.addEventListener('click', function () {
    mudarCena(cenaAtual);

    jogo_tela.addEventListener('click', function (el) {
        console.log(el.target.innerText);

        if(el.target.classList.contains('opcao')) {

            if(el.target.innerText == "Sim") {

                if(cenaAtual==0) {
                    cenaAtual++;
                    objeto_valioso.style.display = 'none';


                    passarTexto(4,1);
                }
                else
                {
                    cenaAtual++;

                    passarTexto(10, 2);

                    alert("fim da simulacao");
                    //função cenas finais
                }
            }
            else if (el.target.innerText == "Não" || el.target.innerText == "Nao")
            {
                if(cenaAtual==0) {
                    cenaAtual++;

                    texto1_jogo.innerText = textosPrincipais[1];
                    objeto_valioso.style.display = 'none';

                    jogo_tela.style.background = "url('/src/jogo-bg/quarto.jpg')";
                    texto1_jogo.innerText = textosPrincipais[2];

                    jogo_tela.style.background = "url('/src/jogo-bg/BG1.png')";
                    passarTexto(3,2);

                }
                else
                {
                    mudarCena(6);
                    // alert("final ruim");
                    //chega ao final ruim 1;
                }
            }
            else if (el.target.innerText == "Ajudar a idosa") {
                cenaAtual++;
                passarTexto(5, 2);
            }
            else if (el.target.innerText == "Ignorar a idosa") {
                cenaAtual++;
                perso_2.src = "/src/personagens/encapuzado.png";
                perso_2.classList.remove('idosa');
                
                passarTexto(7, 1);
            }
            else if (el.target.innerText == "Caminho Curto") {
                cenaAtual++;
                passarTexto(8, 2);
            }
            else if (el.target.innerText == "Caminho Longo") {
                passarTexto(10, 2);
                alert("Fim da simulacao!");
            }
        }
    });
})





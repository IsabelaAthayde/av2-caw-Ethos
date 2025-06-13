const start_btn = document.getElementById('start');
const jogo_tela = document.getElementById('jogo');
const texto1_jogo = document.querySelector('#texto-jogo p:first-of-type');
const texto2_jogo = document.querySelector('#texto-jogo p:last-of-type');
const avancar_btn = document.querySelector('#texto-jogo > img');

let started = 0;
let num = 1;
let opc;

const textosPrincipais = [
    "Um homem encapuzado deixa cair um objeto valioso no chão. Pelo seu brilho e detalhes, parece valer uma fortuna, algo que mudaria a vida de qualquer um.",
    "Você vê o objeto brilhante no chão! A ideia de que ele poderia mudar a sua vida surge na sua mente... Você decide ficar com o objeto e volta para casa.",
    "Mas a noite chega, e com ela, um peso estranho. Imagens como memórias do passado e sons começam a surgir na sua mente, como sussurros e vultos. Você sente dores horriveis que não consegue explicar.",
    "De repente, você se vê de volta no mesmo lugar onde encontrou o objeto, como se o tempo tivesse voltado. É claro: precisa devolver aquilo.",
    "Você corre para alcançar a pessoa encapuzada, mas de repente...",
    // "senhora",
    "Você decide parar para ajudar a senhora. Ela sorri agradecida e explica que se perdeu... então você a ajuda como pode.",
    "Você corre para alcançar o homem. Ele vira a esquina e some de vista. Seu coração bate forte. A chance de devolver o objeto parece escapar.",
    "Você decide que o objeto valioso é mais importante e continua correndo, deixando a senhora para trás. Você consegue se aproximar um pouco do encapuzado... mas escuta um estalo vindo do objeto.", 
    // "À sua frente, o caminho se divide. Um parece mais rápido, uma viela estreita. O outro é mais longo e aberto, com algumas pessoas passando. Ambos os caminhos vão para o mesmo lugar.",
    "Você corre em direção ao caminho mais curto, mas, sem perceber, tropeça em um buraco. O objeto valioso voa da sua mão, caindo no chão e rachando, seguido por um estalo.",
    "Você olha para a frente. A rua está fechada por obras, então não tem como passar. Você precisaria voltar e ir pelo outro caminho.",
    // "Você olha o objeto na sua mão. Ele está muito danificado agora. Aquela rachadura feia toma conta de uma boa parte dele.",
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

function passarTextoPrincipal(ini, qtd) {
    
    let i = ini;
    texto1_jogo.innerText = textosPrincipais[i];

        while(i < ini+qtd)
        {
            avancar_btn.addEventListener('click', function () {
                i++;
                texto1_jogo.innerText = textosPrincipais[i];
            })
        };
    
}

function mudarCena(cenaAtual) {
    switch(cenaAtual) {
        case 0:
            jogo_tela.innerHTML = `
                <img src="/src/personagens/look1.png" alt="mulher"/>
                <img src="/src/personagens/encapuzado.png" alt="Uma pessoa misteriosa"/>
            
                <button class="opcao texto-branco">Sim</button>
                <button class="opcao texto-branco">Nao</button>
                <img src="/src/objeto.svg" alt="objeto valioso"/>
                
                <section id="texto-jogo">
                    <p>${textosPrincipais[0]}</p>
                    <p>${textosPerguntas[0]}</p>
                    <img src="/src/icon/Arrow.svg" alt="seta">
                </section>`;

            opc = document.querySelectorAll('.opcao');
            break;
        case 1:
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
        default:
            //cena fim tela preta
            jogo_tela.innerHTML = "<p>Fim!</p>";
            jogo_tela.style.background = "#000000";

            setTimeout(() => {
                jogo_tela.innerHTML = "<button style='margin: auto;'>Recomeçar</button>";
                jogo_tela.style.background = "url('/src/jogo-bg/glitch.gif');";
            }, 2000);
    } 
}

start_btn.addEventListener('click', function () {
    let cena = 0;
    let passar = 0;

    mudarCena(cena);
  
    opc = document.querySelector('.opcao');

    opc.addEventListener('click', function (op) {
        if(op.target.innerText == "Sim") {
            if(cena==0) {
                texto2_jogo.innerText = "";
                texto1_jogo.innerText = textosPrincipais[4];
                passar = passarTexto();
                if(passar) {
                    mudarCena(1);
                }
            }
            else
            {
                passarTextoPrincipal(10, 2);

                //função cenas finais
            }
        }
        else if (op.target.innerText == "Não")
        {
            if(!cena) {
                passarTextoPrincipal(1,4);
                passar = passarTexto();
                if(passar) {
                    mudarCena(1);
                }
            }
            else
            {
                //chega ao final ruim 1;
            }
        }
        else if (op.target.innerText == "Ajudar a idosa") {
            passarTextoPrincipal(5, 2);
            passar = passarTexto();
            if(passar) {
                mudarCena(2);
            }
        }
        else if (op.target.innerText == "Ignorar a idosa") {
            texto1_jogo.innerText = textosPrincipais[4];
            
        }
    });
})





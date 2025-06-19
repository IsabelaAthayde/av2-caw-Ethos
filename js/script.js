const start_btn = document.getElementById('start');
let jogo_tela = document.getElementById('jogo');
let texto1_jogo = document.querySelector('#texto-jogo p:first-of-type');
let texto2_jogo = document.querySelector('#texto-jogo p:last-of-type');
let avancar_btn = document.querySelector('#texto-jogo img');
let objeto_valioso = document.querySelector('#jogo > img:last-of-type');
let personagens = document.querySelectorAll('#jogo > img');

let opc;
let cenaAtual = 0;
let ajudouIdosa = 0;
let trincouObjeto = 0;
let gerarCena = 0;
let resultadoFinal;

const textosNarrado = [
    "Um homem encapuzado deixa cair um objeto valioso no chão. Pelo seu brilho e detalhes, parece valer uma fortuna, algo que mudaria a vida de qualquer um.",
    "Você volta para casa com a ideia de que o objeto poderia mudar a sua vida... Você decide ficar com o objeto.",
    "Mas a noite chega, e com ela, um peso estranho. Imagens como memórias do passado e sons começam a surgir na sua mente, como sussurros e vultos. Você sente dores horriveis que não consegue explicar.",
    "De repente, você se vê de volta no mesmo lugar onde encontrou o objeto, como se o tempo tivesse voltado, de repente... É claro: precisa devolver aquilo.",
    "Você corre para alcançar a pessoa encapuzada, mas de repente...",
    "Você decide parar para ajudar a senhora. Ela sorri agradecida e explica que se perdeu... então você a ajuda como pode.",
    "Você corre para alcançar o homem. Ele vira a esquina e some de vista. Seu coração bate forte. A chance de devolver o objeto parece escapar.",
    "Você decide que o objeto valioso é mais importante e continua correndo, deixando a senhora para trás. Você consegue se aproximar um pouco do encapuzado... mas escuta um estalo vindo do objeto.", 
    "Você corre em direção ao caminho mais curto, mas, sem perceber, tropeça em um buraco. O objeto valioso voa da sua mão, caindo no chão e rachando, seguido por um estalo.",
    "Você olha para a frente. A rua está fechada por obras, então não tem como passar. Você precisaria voltar e ir pelo outro caminho.",
    /*10*/"Você pega o caminho mais longo e mais movimentado.",
    /*11*/"Você chega a uma estrada. Lá, você vê a pessoa encapuzada admirando o pôr do sol. Desta vez ela está sem o casaco.",
    /*12*/"O objeto está muito quebrado, você sente que é melhor ficar com aquilo, ainda pode valer algo.",
    /*13*/"Quando você decidi ir embora, a pessoa encapuzada te ve com o objeto e corre até você.",
    /*14*/"Você foge desesperado. Você agora está preso nesta simulação para sempre.",
    "Você se aproxima... com o objeto em suas mãos.",
    /*16*/"A pessoa encapuzada vira lentamente para você.",
    "Revelando ser você do futuro. Ela pega o objeto de suas mãos",
    /*18*/"Então ela diz: 'Esta simulação está para terminar.'",
    /*Final bom 1*/"'Obrigado por não desistir. Cada escolha que você fez... moldou quem eu sou agora.'",
    "'Agora vá. Você venceu a sua simulação.'",
    /*Final bom 2*/"Você veio... mesmo assim.",
    /*22*/"seu eu futuro recebe o objeto. Observa. Passa os dedos sobre a trinca e fica em silêncio por um momento.",
    "Uma voz como a da senhora parece vir do céu diz: 'Você se esforçou. Obrigada... pela ajuda.'",
    "O seu eu do futuro diz: 'Sua intenção... foi boa. '",
    /*25*/"'Mas a marca permanece... Você sente?'",
    /*Final mediano*/"'Você chegou... mas será que realmente aprendeu algo?'",
    "'Você andou tanto... mas ignorou o essencial.'",
    /*28*/"'Você tentou compensar seus erros com esforço. Mas o que vale mais: esforço tardio ou escolha certa desde o início?'",
    "Talvez... você precise tentar de novo.",
    /*30*/"volte",
    "voLTE",
    /*32*/"VOLTE!",
    /*Final ruim 2*/"Você chegou até aqui... Mas... a jornada não foi limpa.",
    "'Mesmo sabendo o certo. Você... escolheu ignorar.'",
    /*35*/"A culpa é sua.",
    "Saiba que você não é merecedor de nada."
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
        texto1_jogo.innerText = textosNarrado[indiceTextoAtual];
        
        if (indiceTextoAtual === 17) {
           
            if (personagens && personagens.length > 1) {
                personagens[1].src = "../src/personagens/legs-layer.png";
                personagens[1].classList.add('legs');
               
                personagens[0].style.display = "block";
            }
        }
    }
    else
    {
        avancar_btn.removeEventListener('click', avancarTexto);
        avancar_btn.style.display = 'none'; 
        if(gerarCena === 0) {
            mudarCena(99);
        }
        else
        {
            if (limiteTextoAtual -1 === 18) { 
                 cenasFinais();
            } else {
                mudarCena(cenaAtual);
            }
        }
    }
}

function gerenciarTextos(ini, qtd, modo) {
    indiceTextoAtual = ini;
    limiteTextoAtual = ini + qtd;

    gerarCena = modo;

    texto2_jogo.innerText = '';
    if (opc) 
    {
        opc[0].style.display = 'none';
        opc[1].style.display = 'none';
    }

    avancar_btn.removeEventListener('click', avancarTexto);
    
    texto1_jogo.innerText = textosNarrado[indiceTextoAtual];

    avancar_btn.style.display = 'block';
    avancar_btn.addEventListener('click', avancarTexto);
}

function cenasFinais()
{
    cenaAtual = 5;

    if(ajudouIdosa)
    {
        if(trincouObjeto)
        {
            resultadoFinal = "bemIntencionado";
            //final bom 2
            gerenciarTextos(21,5,1);
        }
        else
        {
            resultadoFinal = "empatico";
            //final bom 1
            gerenciarTextos(19,2,1);

        }
    }
    else
    {
        if(trincouObjeto > 1)
        {
            resultadoFinal = "autodestrutivo";
            //final ruim 2
            gerenciarTextos(33,4,1);
        }
        else
        {
            resultadoFinal = "insensivel";
            //final mediano
            gerenciarTextos(26,7,1);
        }
    }
}

function mudarCena(cena) {
    if (opc && cena <4) {
        opc[0].style.display = 'block';
        opc[1].style.display = 'block'
    }



    switch(cena) {
        case 0:
            let personagemSalvoSrc = localStorage.getItem('personagemSelecionado');

            if (!personagemSalvoSrc) {
                personagemSalvoSrc = "../src/personagens/s1/look1.png";
                localStorage.setItem('personagemSelecionado', personagemSalvoSrc);
                
                alert('Nenhum personagem selecionado para jogar, usando padrão! \n Para mudar vá em personalize seu personagem');
            }
            
            jogo_tela.innerHTML = `
                <img src=${personagemSalvoSrc} alt="pessoa adulta"/>
                <img src="../src/personagens/encapuzado.png" alt="Uma pessoa misteriosa"/>
            
                <button class="opcao texto-branco">Sim</button>
                <button class="opcao texto-branco">Não</button>
                <img src="../src/objeto.svg" alt="objeto valioso"/>
                
                <section id="texto-jogo">
                    <p>${textosNarrado[0]}</p>
                    <p>${textosPerguntas[0]}</p>
                    <img src="../src/icon/Arrow.svg" alt="seta">
                </section>`;

            
            texto1_jogo = document.querySelector('#texto-jogo p:first-of-type');
            texto2_jogo = document.querySelector('#texto-jogo p:last-of-type');
            avancar_btn = document.querySelector('#texto-jogo > img');

            avancar_btn.style.display = 'none';
            opc = document.querySelectorAll('.opcao');
            objeto_valioso = document.querySelector('#jogo > img:last-of-type');
            personagens = document.querySelectorAll('#jogo > img');

            break;
        case 1:
            jogo_tela.style.backgroundImage = "url('../src/jogo-bg/BG1.png')";

            personagens[0].style.display = 'block';
            personagens[1].style.display = 'block';

            personagens[1].src = "../src/personagens/idosa.png";
            personagens[1].classList.add('idosa');


            opc[0].innerText = opcoesDeEscolha[1][0];
            opc[1].innerText = opcoesDeEscolha[1][1];

            texto1_jogo.innerText = "Você encontra uma senhora, com o rosto cansado e a mão estendida, pedindo ajuda. Ela parece frágil e um pouco perdida.";
            texto2_jogo.innerText = "O que você faz?";
            break;

        case 2:
            personagens[0].style.display = "none";
            personagens[1].style.display = "none";

            jogo_tela.style.backgroundImage = "url('../src/jogo-bg/BG3.png')";
            jogo_tela.style.backgroundPosition =  "center";
            jogo_tela.style.backgroundRepeat =  "no-repeat";



            opc[0].innerText = opcoesDeEscolha[2][0];
            opc[1].innerText = opcoesDeEscolha[2][1];

            texto1_jogo.innerText = "À sua frente, o caminho se divide. Um parece mais rápido, uma viela estreita. O outro é mais longo e aberto, com algumas pessoas passando. Ambos os caminhos vão para o mesmo lugar.";
            texto2_jogo.innerText = "Qual caminho você irá seguir?";

            personagens[1].src = "../src/personagens/encapuzado.png";
            personagens[1].classList.remove('idosa');
            break;
        case 3:
            //pode adicionar foto do objeto quebrado - priodade baixa
            //ainda foto da bifurcaçao ou do caminho fechado
            opc[0].innerText = opcoesDeEscolha[3][0];
            opc[1].innerText = opcoesDeEscolha[3][1];

            texto1_jogo.innerText = "Você olha o objeto na sua mão. Ele está muito danificado agora. Aquela rachadura feia toma conta de uma boa parte dele.";
            texto2_jogo.innerText = "Tem certeza que quer devolver?";
            break;
        case 4:
            // Cena final padrão
            jogo_tela.style.backgroundImage = "url('../src/jogo-bg/BG4.png')";
            jogo_tela.style.backgroundSize = "cover";
            personagens[1].style.display = "block";
            personagens[1].src = "../src/personagens/costas-encapuzado.png";
            personagens[0].classList.add('cenaFinal');
            personagens[1].classList.add('cenaFinal');
        
            gerenciarTextos(15,4,1);

            break;

        case 5:
            //cena fim tela preta
            jogo_tela.innerHTML = "<p style='margin: auto; text-align: center; color: white; font-weight: bold; font-size: 56px; background-color: black; border-radius: 8px'>Fim da Simulação!</p>";
            jogo_tela.style.backgroundImage = "url('../src/jogo-bg/end-glitch.gif')";
            jogo_tela.style.filter = "hue-rotate(290deg)";

            localStorage.setItem("resultadoFinal", resultadoFinal);

            mostrarResultado(resultadoFinal);

            setTimeout(() => {
                jogo_tela.innerHTML = "<p style='color: white; margin: auto;'>Reinicie a tela para recomeçar</p> ";
            }, 3000);
            break;

        default:
            break;

    } 
}

start_btn.addEventListener('click', function () {
    mudarCena(cenaAtual);

    jogo_tela.addEventListener('click', function (el) {

        if(el.target.classList.contains('opcao')) {

            if(el.target.innerText == "Sim") {

                if (cenaAtual == 0) {
                    cenaAtual++;
                    objeto_valioso.style.display = 'none';

                    gerenciarTextos(4, 1, 1);
                }
                else
                {
                    cenaAtual = 4;

                    jogo_tela.style.backgroundImage = "url('../src/jogo-bg/BG4.png')"


                    gerenciarTextos(10,2,1);
                }
            }
            else if (el.target.innerText == "Não" || el.target.innerText == "Nao")
            {
                if(cenaAtual == 0) {
                    cenaAtual++;
                    trincouObjeto++;

                    objeto_valioso.style.display = 'none';
                    personagens[0].style.display = 'none';
                    personagens[1].style.display = 'none';

                    jogo_tela.style.backgroundImage = "url('../src/jogo-bg/quarto.jpg')"; 
                    
                    gerenciarTextos(1,3,1);
                }
                else
                {
                    jogo_tela.style.backgroundImage = "url('../src/jogo-bg/BG4.png')";
                    cenaAtual=5;
                    resultadoFinal = "inconstante";
                    gerenciarTextos(11,4,1);
                }
            }
            else if (el.target.innerText == "Ajudar a idosa") {
                cenaAtual++;
                ajudouIdosa = 1;
                gerenciarTextos(5,2,1);
            }
            else if (el.target.innerText == "Ignorar a idosa") {
                cenaAtual++;
                trincouObjeto++;
                
                gerenciarTextos(7,1,1);
            }
            else if (el.target.innerText == "Caminho Curto") {
                cenaAtual++;
                trincouObjeto++;

                gerenciarTextos(8,2,1);
            }
            else if (el.target.innerText == "Caminho Longo") {
                    cenaAtual = 4;

                    jogo_tela.style.backgroundImage = "url('../src/jogo-bg/BG4.png')";

                    gerenciarTextos(10,2,1);
            }
        }
    });
})

let section_resultado = document.getElementById('resultado');

function gerarTabelaFinal(titulo, paragrafo, escolhas, comportamentos, tracos, interpretacao, imagem, alt) {
  return `
    <h2>Resultado do Jogo: ${titulo}</h2>
    <p>${paragrafo}</p>
    <section id="table-img">
        <section id="tb-glitter" class="glitter-container">
            <table>
                <thead>
                    <tr>
                        <th><span class="text-bgGlitter">Aspectos</span></th>
                        <th><span class="text-bgGlitter">Descrição</span></th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td class="esq-td">Escolhas Feitas</td>
                        <td><ul><li>${escolhas[0]}</li><li>${escolhas[1]}</li></ul></td>
                    </tr>
                    <tr>
                        <td class="esq-td">Comportamento</td>
                        <td><ul><li>${comportamentos[0]}</li><li>${comportamentos[1]}</li><li>${comportamentos[2]}</li></ul></td>
                    </tr>
                    <tr>
                        <td class="esq-td">Traços percebidos</td>
                        <td><ul><li>${tracos[0]}</li><li>${tracos[1]}</li><li>${tracos[2]}</li><li>${tracos[3]}</li></ul></td>
                    </tr>
                    <tr>
                        <td class="esq-td">Interpretação final</td>
                        <td>${interpretacao}</td>
                    </tr>
                </tbody>
            </table>
        </section>
        <img src=${imagem} alt=${alt} />
    </section>
  `;
}

function mostrarResultado(resultadoFinal) 
{
    
    if(resultadoFinal == "empatico")
    {
        let titulo = "Empático e Íntegro";
        let paragrafo = "Parabéns!! Suas escolhas demonstram um alto nível de empatia, honestidade e integridade. Você agiu com compaixão mesmo diante de obstáculos, colocando os outros antes de si.";
        let escolhas = ["Ajudou a senhora mesmo com pressa", "Devolveu o objeto ao dono sem hesitar"];
        let comportamentos = ["Prioriza o outro", "Valoriza a justiça e o diálogo", "Assume responsabilidade"];
        let tracos = ["Empatia", "Honestidade", "Altruísmo", "Senso Ético Elevado"];
        let interpretacao = "Você demonstra Integride mesmo diante de desafios. Suas ações refletem caráter e compaixão";
        let imagem = "../src/resultados/res1.gif";
        let alt = "Um Bebê anjo";

        section_resultado.innerHTML = gerarTabelaFinal(titulo, paragrafo, escolhas, comportamentos, tracos, interpretacao, imagem, alt);
    }
    else if (resultadoFinal == "bemIntencionado")
    {
        let titulo = "Bem-Intencionado, mas Falho";
        let paragrafo = "Você fez boas escolhas, mas deixou marcas ao longo do caminho. Sua intenção foi positiva, mas uma ação impensada deixou consequências.";
        let escolhas = ["Ajudou a senhora", "Devolveu o objeto, mas danificou durante o caminho"];
        let comportamentos = ["Mostra empatia", "Tende ao certo, mas às vezes se precipita", "Busca agradar"];
        let tracos = ["Senso de justiça", "Compaixão", "Ingenuidade ocasional","Impaciente"];
        let interpretacao = "Você possui boa intenção e caráter, mas precisa aprender que nem sempre o atalho compensa. Pequenos deslizes podem deixar cicatrizes.";
        let imagem = "../src/resultados/res2.gif";
        let alt = "Uma pessoa em um jardim sereno";

        section_resultado.innerHTML = gerarTabelaFinal(titulo, paragrafo, escolhas, comportamentos, tracos, interpretacao, imagem, alt);
    }
    else if (resultadoFinal == "insensivel")
    {
        let titulo = "Racional, mas Insensível";
        let paragrafo = "Você tomou decisões com lógica, mas esqueceu de olhar ao redor. O esforço não substitui a empatia perdida no caminho.";
        let escolhas = ["Ignorou a senhora", "Devolveu o objeto, mas danificou durante o caminho"];
        let comportamentos = ["Determinado", "Focado na meta", "Pouco atento ao outro"];
        let tracos = ["Lógica", "Persistência", "Falta de empatia", "Descuidado"];
        let interpretacao = "Sua racionalidade te levou longe, mas sem humanidade a jornada perde sentido. É preciso tentar de novo, desta vez com o coração.";
        let imagem = "../src/resultados/res3.gif";
        let alt = "Pessoa arrependida";

        section_resultado.innerHTML = gerarTabelaFinal(titulo, paragrafo, escolhas, comportamentos, tracos, interpretacao, imagem, alt);
    }
    else if (resultadoFinal == "autodestrutivo")
    {
        let titulo = "Negligente e Autodestrutivo";
        let paragrafo = "Você ignorou todos os sinais. Suas escolhas causaram dano não só ao outro, mas a si mesmo. A simulação termina com dor, mas pode ser o início de algo novo.";
        let escolhas = ["Ignorou a senhora", "Ficou com o objeto"];
        let comportamentos = ["Egoísta", "Impulsivo", "Foge das consequências"];
        let tracos = ["Falta de empatia", "Autossabotagem", "Negligência","Mal caráter"];
        let interpretacao = "Suas atitudes revelam descaso com o outro e consigo. Evitou empatia, negou ajuda, e quando a vida ofereceu uma segunda chance, virou as costas. Ainda assim, há aprendizado na dor - se você quiser enxergar.";
        let imagem = "../src/resultados/res4.gif";
        let alt = "Pessoa balancando uma faca";

        section_resultado.innerHTML = gerarTabelaFinal(titulo, paragrafo, escolhas, comportamentos, tracos, interpretacao, imagem, alt); 
    }
    else
    {
        let titulo = "Orgulhoso e Inconstante";
        let paragrafo = "Sua trajetória foi marcada por incertezas. Mesmo com a possibilidade de reparação, optou por preservar sua imagem ou seus interesses, evitando o desconforto da reparação. Isso revelou mais sobre suas prioridades do que suas falhas iniciais.";
        let escolhas = ["Tomou más decisões", "Teve a chance de se redimir, mas desistiu."];
        let comportamentos = ["Oscilante entre certo e errado", "Preocupado com aparência ou julgamento", "Foge da responsabilidade final"];
        let tracos = ["Orgulho", "Insegurança", "Não assumi erros","Covarde"];
        let interpretacao = "Apesar das chances de reparação, a desistência final mostrou que sua ética é vulnerável à vergonha, orgulho ou interesse próprio. Há potencial, mas também uma barreira a ser enfrentada: você mesmo.";
        let imagem = "../src/resultados/res5.gif";
        let alt = "gatinho preto solitario";

        section_resultado.innerHTML = gerarTabelaFinal(titulo, paragrafo, escolhas, comportamentos, tracos, interpretacao, imagem, alt); 
    }


}

//para funcionar quando for recarregar
resultadoFinal = localStorage.getItem("resultadoFinal");

if (resultadoFinal) {
    mostrarResultado(resultadoFinal);
}


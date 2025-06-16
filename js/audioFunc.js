const botaoControle = document.getElementById('controleAudio');
const playerAudio = document.getElementById('playerAudio');
const iconeAudio = botaoControle.querySelector('img');
let estaTocando = 0; 
playerAudio.volume = 0.5;
playerAudio.pause(); 

botaoControle.addEventListener('click', function() {
    if (estaTocando) {
        playerAudio.pause();
        iconeAudio.src = "/src/icon/audioOff.svg"; 
        iconeAudio.alt = "audio desligado"; 
        estaTocando = 0;
    } else {
        playerAudio.play(); 
        iconeAudio.src = "/src/icon/audioOn.svg";
        iconeAudio.alt = "audio ligado"; 
        estaTocando = 1;
    }
});

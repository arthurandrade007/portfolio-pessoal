const lampada = document.getElementById('lamp');
const corpo = document.body;

lampada.addEventListener('click', function() {
    if (lampada.src.includes('lamp_off.png')) {
        lampada.src = 'assets/lamp_on.png';
        corpo.style.background = "radial-gradient(circle, #fff700 8%, #ffffff 100%)";
    } else {
        lampada.src = 'assets/lamp_off.png';
        corpo.style.background = "radial-gradient(circle, white 8%, black 100%)";
    }
});
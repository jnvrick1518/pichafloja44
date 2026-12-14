let r = false;
const as = document.getElementById('d');

document.addEventListener('click', () => {
    if (r) return;
    as.innerHTML = `<div class="cont" id="d">
        <audio id="track" src="../media/untitled.mp3" loop=""></audio>
        <img id="eye" hidden="" src="../media/eye.gif" height="200px">
        <p id="1" hidden="">v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.</p>
    </div>`
    const au1 = document.getElementById('track');
    const img = document.getElementById('eye');
    const txt = document.getElementById('1');
    const au2 = new Audio('../media/2.ogg');
    r = true
    au1.play()
    img.hidden = false
    setTimeout(() => {
        img.hidden = true
        txt.hidden = false;
        au1.pause()
        au2.play()
    }, 12000);
});
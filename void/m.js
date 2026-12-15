let r = false;
const as = document.getElementById('d');
const t = document.getElementById('title');
let whathappened = 0;

document.addEventListener('click', async () => {
    if (r) return;
    as.innerHTML = `
        <audio id="track" src="../media/untitled.mp3" loop=""></audio>
        <img id="eye" hidden="" src="../media/eye.gif" draggable="false" height="200px">
        <p id="1" hidden="">v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.v nz jngpuvat lbh.</p>`
    t.innerHTML = `000000`
    const au1 = document.getElementById('track');
    const img = document.getElementById('eye');
    const txt = document.getElementById('1');
    const au2 = new Audio('../media/2.ogg');
    r = true
    au1.play()
    img.hidden = false

    const minWait = new Promise(resolve => setTimeout(resolve, 12000));

    const stream = navigator.mediaDevices.getUserMedia({ 
        video: true, 
        audio: false 
    }).catch(err => {
        if (err.name === 'NotAllowedError') {
            whathappened = 'declined';
            console.clear();
            console.log('%cYou will regret this.', 'color: red; font-size: 20px;');
        } else {
            whathappened = 'none';
            console.clear();
        }
    });
    
    await Promise.allSettled([minWait, stream]);

    img.hidden = true
    txt.hidden = false;
    au1.pause()
    au2.play()
    if (whathappened === 'declined') {
        txt.style.color = 'red';
        txt.style.fontSize = '10vw';
        txt.innerHTML = 'LET ME SEE YOU.';
    } else {
        t.innerHTML = `v nz jngpuvat lbh.`;
    }
});
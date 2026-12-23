let btn = document.getElementById('generate-btn');
btn.addEventListener('click', function() {
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);
    let rgbColor = `rgb(${r}, ${g}, ${b})`;
    console.log(`Generated color: ${rgbColor}`);
    let div = document.getElementById('color-display');
    div.style.backgroundColor = rgbColor;
    let h1 = document.querySelector('h1');
    h1.textContent = rgbColor;


    // let h3 = document.createElement('h3');
    // h3.textContent = rgbColor;
    // document.getElementById('color-display').appendChild(h3);
    // console.log(`Generated color: ${rgbColor}`);
}
);
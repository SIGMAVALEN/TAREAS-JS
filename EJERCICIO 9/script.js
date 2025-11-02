

const movible = document.querySelector('.movible');
let current = parseInt(getComputedStyle(movible).marginLeft) || 0;
movible.style.marginLeft = (current + 50) + 'px';

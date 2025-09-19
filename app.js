const input = document.getElementById('input');
const imagebox = document.getElementById('image');
const generator = document.getElementById('generator');

// Enable/disable button based on input
input.addEventListener('input', () => {
    generator.disabled = input.value.trim().length === 0;
    input.style.background = '';
    input.style.color = '';
});

// Generate QR code
generator.addEventListener('click', () => {
    if (input.value.trim().length > 0) {
        imagebox.src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(input.value)}`;
        imagebox.classList.add('show');
    } else {
        input.style.background = '#ff4c4c';
        input.style.color = '#fff';
        imagebox.classList.remove('show');
    }
});

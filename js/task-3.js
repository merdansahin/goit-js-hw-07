const inputEl = document.querySelector('#name-input');
const outputEl = document.querySelector('#name-output');
inputEl.addEventListener('input', () => {
    const trimmedValue = inputEl.value.trim();
    outputEl.textContent = trimmedValue === '' ? 'Anonymous' : trimmedValue;
});

    Object.assign(inputEl.style, {
        width: '360px',
        height: '40px',
        fontSize: '16px',
        fontWeight: '400',
        lineHeight: '1.5',
        letterSpacing: '0.04em',
        color: '#2e2f42',
        padding: '8px 12px',
        border: '1px solid #ccc',
        borderRadius: '5px',
        outline: 'none',
    });
const output = document.querySelector('h1');
Object.assign(output.style, {
    fontWeight: '600',
    fontSize: '24px',
    color: '#2e2f42',
    marginTop: '10px',
    lineHeight: '1.3',
    letterSpacing: '0.04em',
});
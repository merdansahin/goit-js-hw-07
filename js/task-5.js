function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}
const bodyEl = document.body;
const colorSpan = document.querySelector('.color');
const changeColorBtn = document.querySelector('.change-color');


changeColorBtn.addEventListener('click', () => {
  const randomColor = getRandomHexColor();
  bodyEl.style.backgroundColor = randomColor;
  colorSpan.textContent = randomColor;
});
Object.assign(changeColorBtn.style, {
    width: '148px',
    height: '40px',
    fontSize: '16px',
    fontWeight: '500',
    lineHeight: '1.5',
    letterSpacing: '0.04em',
    color: '#ffffff',
    backgroundColor: '#4e75ff',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    marginTop: '8px',
});

changeColorBtn.addEventListener('mouseover', () => {
    changeColorBtn.style.backgroundColor = '#6c8cff';
});
changeColorBtn.addEventListener('mouseout', () => {
    changeColorBtn.style.backgroundColor = '#4e75ff';
});

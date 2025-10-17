function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}

const refs = {
    input: document.querySelector('#controls input'),
    createBtn: document.querySelector('[data-create]'),
    destroyBtn: document.querySelector('[data-destroy]'),
    boxesContainer: document.querySelector('#boxes'),
    inputContainer: document.querySelector('#controls'),
};
refs.createBtn.addEventListener('click', onCreateClick);
refs.destroyBtn.addEventListener('click', destroyBoxes);

function onCreateClick() {
    const amount = Number(refs.input.value);
    if (amount < 1 || amount > 100) { 
    return;
    }
    destroyBoxes();
    const boxes = createBoxes(amount);
    refs.boxesContainer.append(...boxes);
    refs.input.value = '';
}
function createBoxes(amount) {
    const boxesArray = [];
    let size = 30;
    for (let i = 0; i < amount; i += 1) {
        const box = document.createElement('div');
        box.style.width = `${size}px`;
        box.style.height = `${size}px`;
        box.style.backgroundColor = getRandomHexColor();
        boxesArray.push(box);
        size += 10;
    }
    return boxesArray;
}
function destroyBoxes() {
    refs.boxesContainer.innerHTML = '';
}
Object.assign(refs.input.style, {
    width: '150px',
    height: '40px',
    border: '1px solid #808080',
    borderRadius: '5px',
    fontSize: '16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    outline: 'none',
    padding: '8px 52px',
});
Object.assign(refs.boxesContainer.style, {
    marginTop: '26px',
    display: 'flex',
    flexWrap: 'wrap',
    gap: '10px',
});
Object.values([refs.createBtn, refs.destroyBtn]).forEach(button => {
    Object.assign(button.style, {
        width: '120px',
        height: '40px',
        fontSize: '16px',
        fontWeight: '500',
        lineHeight: '1.5',
        letterSpacing: '0.04em',
        color: '#ffffff',
        backgroundColor: '#ff4e4e',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
        marginLeft: '18px',
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
    
        
    });
    Object.assign(refs.createBtn.style, {
        backgroundColor: '#4e75ff',
    });
});
refs.createBtn.addEventListener('mouseover', () => {
    refs.createBtn.style.backgroundColor = '#6c8cff';
});
refs.createBtn.addEventListener('mouseout', () => {
    refs.createBtn.style.backgroundColor = '#4e75ff';
});
refs.destroyBtn.addEventListener('mouseover', () => {
    refs.destroyBtn.style.backgroundColor = '#ff7070';
});
refs.destroyBtn.addEventListener('mouseout', () => {
    refs.destroyBtn.style.backgroundColor = '#ff4e4e';
});
Object.assign(refs.inputContainer.style, {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: '8px',
});

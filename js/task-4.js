const formEl = document.querySelector('.login-form');
formEl.addEventListener('submit', event => {
    event.preventDefault();
    const { email, password } = formEl.elements;
    const emailValue = email.value.trim();
    const passwordValue = password.value.trim();
    if (emailValue === '' || passwordValue === '') {
        alert('All fields must be filled in');
        return;
    }
    const userData = { email: emailValue, password: passwordValue };
    console.log(userData);
    formEl.reset();
});


    

const inputEls = formEl.querySelectorAll('input');
inputEls.forEach(input => {
    Object.assign(input.style, {
        width: '360px',
        height: '40px',
        fontSize: '16px',
        fontWeight: '400',
        lineHeight: '1.5',
        letterSpacing: '0.04em',
        color: '#2e2f42',
        padding: '8px 12px',
        border: '1px solid #808080',
        borderRadius: '5px',
        marginBottom: '12px',
        display: 'block',
        outline: 'none',
    });
});

const firstLabel = formEl.querySelector('label');
const firstInput = firstLabel.querySelector('input');
firstInput.addEventListener('mouseover', () => {
    firstInput.style.border = '1px solid black';
});
firstInput.addEventListener('mouseout', () => {
    firstInput.style.border = '1px solid #808080';
});


const submitBtn = formEl.querySelector('button');
Object.assign(submitBtn.style, {
    width: '86px',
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
});

submitBtn.addEventListener('mouseover', () => {
    submitBtn.style.backgroundColor = '#6c8cff';
});
submitBtn.addEventListener('mouseout', () => {
    submitBtn.style.backgroundColor = '#4e75ff';
});
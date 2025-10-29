
const display = document.getElementById('display');
const primeInput = document.getElementById('prime-input');


/**
@param {string} value;
 */
function appendValue(value) {
    display.value += value;
    document.body.focus();
}

function clearDisplay() {
    display.value = '';
    document.body.focus(); 
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
    document.body.focus();
}


function calculateResult() {
    try {
        display.value = eval(display.value.replace('x', '*')); 
    } catch (e) {
        display.value = 'Erro';
    }
    document.body.focus();
}



function isPrime(num) {
    if (num <= 1) {
        return false;
    }
    if (num === 2) {
        return true;
    }
    if (num % 2 === 0) {
        return false;
    }

    for (let i = 3; i * i <= num; i += 2) {
        if (num % i === 0) {
            return false;
        }
    }
    return true;
}

function checkPrime() {
    const inputElement = document.getElementById('prime-input');
    const resultElement = document.getElementById('prime-result');
    const num = parseInt(inputElement.value);

    if (isNaN(num) || inputElement.value.trim() === '') {
        resultElement.textContent = "Por favor, digite um número inteiro válido.";
        resultElement.style.color = 'red';
        return;
    }

    if (isPrime(num)) {
        resultElement.textContent = `O número ${num} É PRIMO! 🎉`;
        resultElement.style.color = 'green';
    } else {
        resultElement.textContent = `O número ${num} NÃO é primo. 😕`;
        resultElement.style.color = 'blue';
    }
}

document.addEventListener('keydown', function(event) {
    const key = event.key;
    const target = event.target;
    
    
    if (target.id === 'prime-input') {
        if (key === 'Enter') {
            event.preventDefault(); 
            checkPrime();
        }
        return;
    }
    if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable) {
        return;
    }
    const validKey = /^[0-9\.\+\-\/\*]$/; 

    if (validKey.test(key)) {
        event.preventDefault(); 
        
        
        document.body.focus(); 
        
        if (key === '*') {
            appendValue('*');
        } else {
            appendValue(key);
        }
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault(); 
        calculateResult();
    } else if (key === 'Backspace') {
        event.preventDefault();
        deleteLast();
    } else if (key === 'c' || key === 'C') {
        event.preventDefault();
        clearDisplay();
    }
});
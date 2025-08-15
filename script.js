const usernameSection = document.getElementById('username-section');
const calculatorSection = document.getElementById('calculator-section');
const startBtn = document.getElementById('start-btn');
const coolUsername = document.getElementById('cool-username');
const calcDisplay = document.getElementById('calc-display');
const buttons = document.querySelectorAll('.btn');
const processingDiv = document.getElementById('processing');

let userName = '';
let input = '';

// Auto-capitalize first letter as user types
coolUsername.addEventListener('input', () => {
    let value = coolUsername.value;
    if (value.length > 0) {
        // Capitalize first letter, make rest lowercase
        value = value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
        coolUsername.value = value;
    }
});

startBtn.addEventListener('click', () => {
    userName = coolUsername.value.trim();
    if (userName.length === 0) {
        coolUsername.style.borderBottomColor = '#ff4d4d';
        coolUsername.placeholder = 'Please enter your name!';
        setTimeout(() => {
            coolUsername.style.borderBottomColor = '#333';
            coolUsername.placeholder = '';
        }, 2000);
        return;
    }
    // Ensure proper capitalization before proceeding
    userName = userName.charAt(0).toUpperCase() + userName.slice(1).toLowerCase();
    usernameSection.style.display = 'none';
    calculatorSection.style.display = 'block';
    calcDisplay.textContent = '';
    input = '';
});

buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        const value = btn.getAttribute('data-value');
        if (value === 'C') {
            input = '';
            calcDisplay.textContent = '';
            processingDiv.style.display = 'none';
        } else if (value === '=') {
            calcDisplay.textContent = input;
            let count = 0;
            const processWords = ['Processing...', 'Calculating...', 'Crunching...', 'Almost there...', 'Finalizing...'];
            function showProcessing() {
                if (count < processWords.length) {
                    calcDisplay.textContent = processWords[count];
                    count++;
                    setTimeout(showProcessing, 500);
                } else {
                    calcDisplay.textContent = `Hello World ${userName}`;
                }
            }
            showProcessing();
        } else {
            input += value;
            calcDisplay.textContent = input;
        }
    });
});

// Loaded asynchronously via dynamic import() in app.js
export function renderScientificKeys(containerElement, calculatorInstance, uiDisplayElement) {
    // Clear out container structure safely 
    containerElement.innerHTML = `
        <button class="btn sci-btn" data-sci="sqrt">√</button>
        <button class="btn sci-btn" data-sci="square">x²</button>
    `;

    // Bind event logic dynamically using the passed instances
    containerElement.querySelectorAll('.sci-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const action = btn.getAttribute('data-sci');
            let currentNum = parseFloat(calculatorInstance.displayValue);

            if (action === 'sqrt') {
                calculatorInstance.displayValue = String(Math.sqrt(currentNum));
            } else if (action === 'square') {
                calculatorInstance.displayValue = String(Math.pow(currentNum, 2));
            }

            uiDisplayElement.innerText = calculatorInstance.displayValue;
        });
    });
}
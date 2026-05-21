import { BaseCalculator } from './calculator.js';
// TODO:import createMemory from './memory.js' later in the class

// Initialize the Calculator Object instance
const calc = new BaseCalculator();

const mainDisplay = document.getElementById('main-display');
const advancedToggle = document.getElementById('advanced-toggle');
const scientificPanel = document.getElementById('scientific-panel');

// Handle Number Inputs
document.querySelectorAll('.num-btn').forEach(button => {
    button.addEventListener('click', () => {
        const val = button.getAttribute('data-val');
        calc.appendNumber(val);
        mainDisplay.innerText = calc.displayValue;
    });
});

// Handle Basic Operations
document.querySelectorAll('.op-btn').forEach(button => {
    button.addEventListener('click', () => {
        const op = button.getAttribute('data-op');
        calc.setOperation(op);
    });
});

// Calculate Execution
document.querySelector('.equals-btn').addEventListener('click', () => {
    // TODO: Execute calculation and update screen
});

// CLEAR Screen
document.querySelector('[data-action="clear"]').addEventListener('click', () => {
    calc.clear();
    mainDisplay.innerText = "0";
});


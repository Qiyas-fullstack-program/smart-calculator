export class BaseCalculator {
    constructor() {
        this.displayValue = "0";
        this.previousValue = null;
        this.currentOperation = null;
        this.shouldResetScreen = false;
    }

    clear() {
        this.displayValue = "0";
        this.previousValue = null;
        this.currentOperation = null;
        this.shouldResetScreen = false;
    }

    appendNumber(number) {
        if (this.displayValue === "0" || this.shouldResetScreen) {
            this.displayValue = number;
            this.shouldResetScreen = false;
        } else {
            if (number === '.' && this.displayValue.includes('.')) return; // Protection
            this.displayValue += number;
        }
    }

    setOperation(operation) {
        if (this.currentOperation !== null) this.compute();
        this.previousValue = this.displayValue;
        this.currentOperation = operation;
        this.shouldResetScreen = true;
    }

    compute() {
        let result = 0;
        const prev = parseFloat(this.previousValue);
        const current = parseFloat(this.displayValue);
        
        if (isNaN(prev) || isNaN(current)) return;

        // NOTE: 'this' context must point cleanly to the class instance
        switch (this.currentOperation) {
            case '+': result = prev + current; break;
            case '-': result = prev - current; break;
            case '*': result = prev * current; break;
            case '/': result = current !== 0 ? prev / current : "Error"; break;
            default: return;
        }

        this.displayValue = String(result);
        this.currentOperation = null;
        this.previousValue = null;
    }
}
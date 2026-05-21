
export function createCalculatorMemory() {
    let internalRegister = 0; 

    return {
        storeAdd: (val) => {
            internalRegister += parseFloat(val) || 0;
            console.log(`Closure Memory Updated: ${internalRegister}`);
        },
        recall: () => {
            return internalRegister;
        },
        clear: () => {
            internalRegister = 0;
        }
    };
}
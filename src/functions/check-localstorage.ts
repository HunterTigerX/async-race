export function checkLocalStorage(name: string): string {
    const valueToCheck = localStorage.getItem(name);
    if (valueToCheck === null) {
        throw new Error(`LocalStorage ${name} was null`);
    } 
       return valueToCheck;
}

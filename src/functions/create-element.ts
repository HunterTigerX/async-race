export function createElement(
    type: string,
    classes: string[],
    innerText?: string,
    newId?: string[],
    isDisabled?: boolean
): HTMLElement {
    const newElement = document.createElement(type);
    for (const className of classes) {
        newElement.classList.add(className);
    }
    if (innerText !== undefined && innerText !== 'false') {
        if (innerText.includes('&')) {
            newElement.innerHTML = innerText;
        } else {
            newElement.textContent = innerText;
        }
    }
    if (newId !== undefined && newId[0] !== 'false') {
        newElement.setAttribute(newId[0], newId[1]);
    }
    if (
        (isDisabled !== undefined && newElement instanceof HTMLButtonElement) ||
        (isDisabled !== undefined && newElement instanceof HTMLInputElement)
    ) {
        newElement.disabled = isDisabled;
    }
    return newElement;
}
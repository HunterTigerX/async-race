export function createElement<T extends HTMLElement>(type: string, classes: string[], innerText?: string, newId?: string[], isDisabled?: boolean): T {
  const newElement = document.createElement(type) as T;
  for (let i = 0; i < classes.length; i += 1) {
    newElement.classList.add(classes[i]);
  }
  if (innerText !== undefined && innerText !== 'false') {
    if (innerText.split('').includes('&')) {
      newElement.innerHTML = innerText;
    } else {
      newElement.innerText = innerText;
    }
  }
  if (newId !== undefined && newId[0] !== 'false') {
    newElement.setAttribute(newId[0], newId[1]);
  }
  if ((isDisabled !== undefined && newElement instanceof HTMLButtonElement) || (isDisabled !== undefined && newElement instanceof HTMLInputElement)) {
    newElement.disabled = isDisabled;
  }

  return newElement;
}

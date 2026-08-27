export class ReturnElement {
  returnHtmlElement(element: string, parent: ParentNode): HTMLElement {
    if (
      parent.querySelector(element) !== null &&
        parent.querySelector(element) instanceof HTMLElement &&
        parent.querySelector(element) !== undefined
    ) {
      return parent.querySelector(element) as HTMLElement;
    }
    // throw new Error(`Class ${element} not found`);
    const newElem = document.createElement('div');
    return newElem;
  }

  returnInputElement(element: string, parent: ParentNode): HTMLInputElement {
    if (
      parent.querySelector(element) !== null &&
            parent.querySelector(element) instanceof HTMLInputElement &&
            parent.querySelector(element) !== undefined
    ) {
      return parent.querySelector(element) as HTMLInputElement;
    }
    // throw new Error(`Input ${element} not found`);
    const newElem = document.createElement('input');
    return newElem;
  }

  returnButtonElement(element: string, parent: ParentNode): HTMLButtonElement {
    if (
      parent.querySelector(element) !== null &&
            parent.querySelector(element) instanceof HTMLButtonElement &&
            parent.querySelector(element) !== undefined
    ) {
      return parent.querySelector(element) as HTMLButtonElement;
    }
    // throw new Error(`Button ${element} not found`)
    const newElem = document.createElement('button');
    return newElem;
  }

  returnButtonElementByIdOrNewButton(element: string): HTMLButtonElement {
    if (
      document.getElementById(element) !== null &&
          document.getElementById(element) instanceof HTMLButtonElement &&
          document.getElementById(element) !== undefined
    ) {
      return document.getElementById(element) as HTMLButtonElement;
    }

    const newElem = document.createElement('button');
    return newElem;
  }

  returnCarByIdOrNewCar(element: string): SVGSVGElement {
    const valueToCheck = document.getElementById(element);
    if (valueToCheck instanceof SVGSVGElement) {
      if (valueToCheck != null) {
        return valueToCheck;
      }
    }

    const newElem = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    return newElem;
  }

  returnSpanElement(element: string): HTMLSpanElement {
    const valueToCheck = document.querySelector(element);
    if (valueToCheck instanceof HTMLSpanElement) {
      if (valueToCheck != null) {
        return valueToCheck;
      }
    }
    const newElem = document.createElement('span');
    return newElem;
  }
}

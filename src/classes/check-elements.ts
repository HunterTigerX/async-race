export class ReturnElement {
    returnHtmlElement(element: string, parent: ParentNode): HTMLElement {
        if (parent.querySelector(element) !== null && parent.querySelector(element) instanceof HTMLElement) {
            return parent.querySelector(element) as HTMLElement;
        }
        // throw new Error(`Class ${element} not found`);
        const newElement = document.createElement('div');
        return newElement;
    }

    returnInputElement(element: string, parent: ParentNode): HTMLInputElement {
        if (parent.querySelector(element) !== null && parent.querySelector(element) instanceof HTMLInputElement) {
            return parent.querySelector(element) as HTMLInputElement;
        }
        // throw new Error(`Input ${element} not found`);
        const newElement = document.createElement('input');
        return newElement;
    }

    returnButtonElement(element: string, parent: ParentNode): HTMLButtonElement {
        if (parent.querySelector(element) !== null && parent.querySelector(element) instanceof HTMLButtonElement) {
            return parent.querySelector(element) as HTMLButtonElement;
        }
        // throw new Error(`Button ${element} not found`)
        const newElement = document.createElement('button');
        return newElement;
    }

    returnButtonElementByIdOrNewButton(element: string): HTMLButtonElement {
        if (
            document.querySelector(element) !== null &&
            document.querySelector(element) instanceof HTMLButtonElement
        ) {
            return document.querySelector(element) as HTMLButtonElement;
        }

        const newElement = document.createElement('button');
        return newElement;
    }

    returnCarByIdOrNewCar(element: string): SVGSVGElement {
        const valueToCheck = document.querySelector(element);
        if (valueToCheck instanceof SVGSVGElement && valueToCheck != undefined) {
            return valueToCheck;
        }

        const newElement = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        return newElement;
    }

    returnSpanElement(element: string): HTMLSpanElement {
        const valueToCheck = document.querySelector(element);
        if (valueToCheck instanceof HTMLSpanElement && valueToCheck != undefined) {
            return valueToCheck;
        }
        const newElement = document.createElement('span');
        return newElement;
    }
}

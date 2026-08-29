export class ReturnElement {
    returnHtmlElement(element: string, parent: ParentNode): HTMLElement {
        const parentCheck = parent.querySelector(element);
        if (parentCheck instanceof HTMLElement) {
            return parentCheck;
        }
        return document.createElement('div');
    }

    returnInputElement(element: string, parent: ParentNode): HTMLInputElement {
        const parentCheck = parent.querySelector(element);
        if (parentCheck instanceof HTMLInputElement) {
            return parentCheck;
        }
        return document.createElement('input');
    }

    returnButtonElement(element: string, parent: ParentNode): HTMLButtonElement {
        const parentCheck = parent.querySelector(element);
        if (parentCheck instanceof HTMLButtonElement) {
            return parentCheck;
        }
        return document.createElement('button');
    }

    returnButtonElementByIdOrNewButton(element: string): HTMLButtonElement {
        const parentCheck = document.querySelector(element);
        if (parentCheck instanceof HTMLButtonElement) {
            return parentCheck;
        }
        return document.createElement('button');
    }

    returnCarByIdOrNewCar(element: string): SVGSVGElement {
        const parentCheck = document.querySelector(element);
        if (parentCheck instanceof SVGSVGElement) {
            return parentCheck;
        }
        return document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    }

    returnSpanElement(element: string): HTMLSpanElement {
        const parentCheck = document.querySelector(element);
        if (parentCheck instanceof HTMLSpanElement) {
            return parentCheck;
        }
        return document.createElement('span');
    }
}

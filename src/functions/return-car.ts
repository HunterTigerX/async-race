export function returnCarFromAcceleration(event: MouseEvent): SVGSVGElement {
    const target = event.target;
    if (!(target instanceof HTMLButtonElement)) {
        throw new TypeError('Target is not a button');
    }
    const accelerationButton = target;
    const breakButton = accelerationButton.nextElementSibling;
    if (!(breakButton instanceof HTMLButtonElement)) {
      
        throw new TypeError('Next sibling is not a button');
    }
    const car = breakButton.nextElementSibling;
    if (!(car instanceof SVGSVGElement)) {
        throw new TypeError('Next sibling is not an SVG element');
    }
    return car;
}
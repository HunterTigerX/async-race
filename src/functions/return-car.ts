export function returnCarFromAcceleration(event: MouseEvent): SVGSVGElement {
  const accelerationButton = event.target as HTMLButtonElement;
  const breakButton = accelerationButton.nextElementSibling as HTMLButtonElement;
  const car = breakButton.nextElementSibling as SVGSVGElement;
  return car;
}

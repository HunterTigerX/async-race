export function returnCarFromAcceleration(e: MouseEvent): SVGSVGElement {
  const accelerationButton = e.target as HTMLButtonElement;
  const breakButton = accelerationButton.nextElementSibling as HTMLButtonElement;
  const car = breakButton.nextElementSibling as SVGSVGElement;
  return car;
}

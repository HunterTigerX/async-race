export function returnCarId(event: MouseEvent): number {
  const targetElement = event.target as HTMLElement;
  const parentElement = targetElement.parentElement as HTMLElement;
  const grandParentElement = parentElement.parentElement as HTMLElement;
  const carID = grandParentElement.getAttribute('id') as string;
  const carIDNumber = Number(carID.match(/\d+/g));
  return carIDNumber;
}

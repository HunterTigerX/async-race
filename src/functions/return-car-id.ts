export function returnCarId(event: MouseEvent): number {
    if (!(event.target instanceof HTMLElement)) return 0;
    const targetElement = event.target;
    const parentElement = targetElement.parentElement;
    if (!(parentElement instanceof HTMLElement)) return 0;
    const grandParentElement = parentElement.parentElement;
    if (!(grandParentElement instanceof HTMLElement)) return 0;
    const carID = grandParentElement.getAttribute('id');
    if (carID === null) return 0;
    const carIDNumber = Number(carID.match(/\d+/g));
    return carIDNumber;
}

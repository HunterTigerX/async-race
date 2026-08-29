import { UpdateCar } from '../classes/update-car';
import { fillCars } from '../build-page/fill-garage-with-cars';
import { ReturnElement } from '../classes/check-elements';

const updateOldCar = new UpdateCar();
const checkElement = new ReturnElement();

const state = {
    carId: 0,
};

export function updateCarStart(event: MouseEvent): void {
    if (!(event.target instanceof HTMLElement)) return;
    const targetElement = event.target;
    const parentElement = targetElement.parentElement;
    if (!(parentElement instanceof HTMLElement)) return;
    const grandParentElement = parentElement.parentElement;
    if (!(grandParentElement instanceof HTMLElement)) return;

    const nextChild = targetElement.nextElementSibling;
    if (!(nextChild instanceof HTMLElement)) return;
    const carNameSpan = nextChild.nextElementSibling;
    if (!(carNameSpan instanceof HTMLSpanElement)) return;

    const carIDWrapper = grandParentElement.getAttribute('id') ?? '';
    const carIDNumber = Number(carIDWrapper.replaceAll(/\D+/g, ''));
    state.carId = carIDNumber;

    const updateCarButton = checkElement.returnButtonElement('.button-update-car', document);
    updateCarButton.disabled = false;
    const updateCarInput = checkElement.returnInputElement('.car-update-input', document);
    updateCarInput.disabled = false;

    const carName = carNameSpan.textContent ?? '';
    updateCarInput.value = carName;

    const car = checkElement.returnCarByIdOrNewCar(`.car-${carIDNumber}`);
    const carColorInput = checkElement.returnInputElement('.car-color-input-update', document);
    carColorInput.value = String(car.getAttribute('fill'));
    carColorInput.disabled = false;
}

export async function changeCarData(): Promise<void> {
    const updateCarInput = checkElement.returnInputElement('.car-update-input', document);
    const carColorInput = checkElement.returnInputElement('.car-color-input-update', document);
    const carColor: string = carColorInput.value;

    try {
        await updateOldCar.set(state.carId, updateCarInput.value, carColor);
        await fillCars();
        const updateCarButton = checkElement.returnButtonElement('.button-update-car', document);
        updateCarInput.value = '';
        updateCarButton.disabled = true;
        updateCarInput.disabled = true;
        carColorInput.disabled = true;
    } catch (error) {
        if (error instanceof Error) {
    console.error(error.message);
} else {
    console.error(String(error));
}
    }
}

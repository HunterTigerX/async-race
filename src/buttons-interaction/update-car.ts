// import { type ICarsDataParams } from './interfaces/interfaces';
import { UpdateCar } from '../classes/update-car';
import { fillCars } from '../build-page/fill-garage-with-cars';
import { ReturnElement } from '../classes/check-elements';

const updateOldCar = new UpdateCar();
const checkElement = new ReturnElement();
let carId: number;

export function updateCarStart(e: MouseEvent): void {
  const targetElement = e.target as HTMLElement;
  const parentElement = targetElement.parentElement as HTMLElement;
  const grandParentElement = parentElement.parentElement as HTMLElement;
  const carIDWrapper = grandParentElement.getAttribute('id') as string;
  const carIDNumber = Number(carIDWrapper.match(/\d+/g));
  carId = carIDNumber;
  const updateCarButton = checkElement.returnButtonElement('.button-update-car', document);
  updateCarButton.disabled = false;
  const updateCarInput = checkElement.returnInputElement('.car-update-input', document);
  updateCarInput.disabled = false;
  const nextChild = targetElement.nextElementSibling as HTMLElement;
  const carNameSpan = nextChild.nextElementSibling as HTMLSpanElement;
  const carName = carNameSpan.innerText;
  updateCarInput.value = carName;
  const car = checkElement.returnCarByIdOrNewCar(`car-${carIDNumber}`);
  const carColorInput = checkElement.returnInputElement('.car-color-input-update', document);
  carColorInput.value = String(car.getAttribute('fill'));
  carColorInput.disabled = false;
}

export function changeCarData(): void {
  const updateCarInput = checkElement.returnInputElement('.car-update-input', document);
  const carColorInput = checkElement.returnInputElement('.car-color-input-update', document);
  const carColor: string = carColorInput.value;
  void updateOldCar.set(carId, updateCarInput.value, carColor);
  void fillCars();
  const updateCarButton = checkElement.returnButtonElement('.button-update-car', document);
  updateCarInput.value = '';
  updateCarButton.disabled = true;
  updateCarInput.disabled = true;
  carColorInput.disabled = true;
}

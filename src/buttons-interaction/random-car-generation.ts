import { type ICarsDataParams, type ICarsData } from '../interfaces/interfaces';
import { localServer } from '../index';
import { ReturnElement } from '../classes/check-elements';
import { fillCars } from '../build-page/fill-garage-with-cars';
import { checkPaginationButtonsStatus } from './pagination-buttons';
import { carsArray } from '../cars-data/cars-data';

const checkElement = new ReturnElement();

let optionsArray: ICarsDataParams[] = [];
let promiseArray: any[] = [];

function fillPromiseArray(): void {
  const getCarsParams: ICarsData = {
    url: '/garage',
    headers: { 'Content-Type': 'application/json' },
    method: 'POST',
    successResponseCode: 201,
  };
  const newUrl = new URL(`${localServer}${getCarsParams.url}`);
  for (let i = 0; i < optionsArray.length; i += 1) {
    const options = {
      method: getCarsParams.method,
      headers: getCarsParams.headers,
      body: JSON.stringify(optionsArray[i]),
    };
    promiseArray.push(fetch(newUrl, options).then(async response => { return response.json(); }));
  }
}

export function generateCars(): void {
  promiseArray = [];
  optionsArray = [];
  const generateButton = checkElement.returnButtonElement('.button-generate-cars', document);

  generateButton.disabled = true;
  for (let i = 0; i < 100; i += 1) {
    const randomColor = Math.floor(Math.random() * 16777215).toString(16);
    const randomCarIndex = Math.floor(Math.random() * carsArray.length);
    const randomCarModel = String(carsArray[randomCarIndex].split(' ').slice(0, 2).join(' '));
    const options: ICarsDataParams = {
      name: randomCarModel,
      color: `#${randomColor}`,
    };
    optionsArray.push(options);
  }

  fillPromiseArray();

  Promise.allSettled(promiseArray).then(() => {
    generateButton.disabled = false;
    void fillCars();
    checkPaginationButtonsStatus();
  }).catch((error: Error) => {
    console.error(error.message);
  });
}

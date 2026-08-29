import { createCar } from '../buttons-interaction/add-car';
import { ReturnElement } from '../classes/check-elements';
import { type ICarsDataParameters } from '../interfaces/interfaces';
import { changeCarData } from '../buttons-interaction/update-car';
import { startRace } from '../buttons-interaction/race-start';
import { resetRace } from '../buttons-interaction/race-restart';
import { fillCars } from '../build-page/fill-garage-with-cars';
import { generateCars } from '../buttons-interaction/random-car-generation';
import { checkPaginationButtonsStatus } from '../buttons-interaction/pagination-buttons';
import { createElement } from '../functions/create-element';
import { hideWinScreen } from '../buttons-interaction/race-end';

const checkElement = new ReturnElement();

function getCarDataFromUserInput(): ICarsDataParameters {
    const carNameInput = checkElement.returnInputElement('.car-create-input', document);
    const carName: string = carNameInput.value;
    const carColorInput = checkElement.returnInputElement('.car-color-input-create', document);
    const carColor: string = carColorInput.value;
    return { name: carName, color: carColor };
}

async function fillManagement(): Promise<void> {
    const createCarInput = createElement('input', ['car-input', 'car-create-input']);
    const createCarColor = createElement('input', ['car-color-input', 'car-color-input-create']);
    if (createCarColor instanceof HTMLInputElement) {
        createCarColor.type = 'color';
    }

    const createCarButton = createElement(
        'button',
        ['buttons-style', 'button-create-car', 'white-button'],
        'CREATE'
    );
    createCarButton.addEventListener('click', async () => {
        await createCar(getCarDataFromUserInput());
        checkPaginationButtonsStatus();
        hideWinScreen();
        void fillCars();
        const carNameInput = checkElement.returnInputElement('.car-create-input', document);
        carNameInput.value = '';
    });

    const carSetupCreateWrapper1 = createElement('div', ['car-setup-wrapper']);
    carSetupCreateWrapper1.append(createCarInput, createCarColor, createCarButton);

    const updateCarInput = createElement('input', ['car-input', 'car-update-input'], 'false', ['false'], true);
    const updateCarColor = createElement(
        'input',
        ['car-color-input', 'car-color-input-update'],
        'false',
        ['false'],
        true
    );
    if (updateCarColor instanceof HTMLInputElement) {
        updateCarColor.type = 'color';
    }

    const updateCarButton = createElement(
        'button',
        ['buttons-style', 'button-update-car', 'white-button'],
        'UPDATE',
        ['false'],
        true
    );
    updateCarButton.addEventListener('click', changeCarData);

    const carSetupCreateWrapper2 = createElement('div', ['car-setup-wrapper']);
    carSetupCreateWrapper2.append(updateCarInput, updateCarColor, updateCarButton);

    const raceButton = createElement('button', ['buttons-style', 'button-race', 'green-button'], 'RACE');
    raceButton.addEventListener('click', startRace);
    const resetButton = createElement(
        'button',
        ['buttons-style', 'button-reset', 'green-button'],
        'RESET',
        ['false'],
        true
    );
    resetButton.addEventListener('click', resetRace);
    const generateButton = createElement(
        'button',
        ['buttons-style', 'button-generate-cars', 'white-button'],
        'GENERATE CARS'
    );
    generateButton.addEventListener('click', generateCars);

    const carControlsWrapper = createElement('div', ['car-controls-wrapper']);
    carControlsWrapper.append(raceButton, resetButton, generateButton);

    const carsManagementWrapper = createElement('div', ['cars-management-wrapper']);
    carsManagementWrapper.append(carSetupCreateWrapper1, carSetupCreateWrapper2, carControlsWrapper);
    const garageWrapper = checkElement.returnHtmlElement('.garage-wrapper', document);
    garageWrapper.append(carsManagementWrapper);
}

async function fillGarage(): Promise<void> {
    const pageTitle = createElement('span', ['page-title'], 'Garage&nbsp;');
    const carsNumberTotal = createElement('span', ['cars-number-total'], 'Garage&nbsp;');

    const currentGarageMaxCars = localStorage.getItem('currentMaxCars');
    carsNumberTotal.textContent = currentGarageMaxCars === null ? '(4)' : `(${currentGarageMaxCars})`;

    const pageInfo = createElement('div', ['page-info']);
    pageInfo.append(pageTitle, carsNumberTotal);

    const pageNumber = createElement('div', ['page-number']);

    const pageName = createElement('span', ['page-name'], 'Page #');

    const pageCurrentNumber = createElement('span', ['page-current-number']);
    const pageNumberString = localStorage.getItem('currentGaragePage');
    if (pageNumberString !== null) {
        pageCurrentNumber.textContent = pageNumberString;
    }
    checkPaginationButtonsStatus();
    pageNumber.append(pageName, pageCurrentNumber);

    const carsWrapper = createElement('div', ['cars-wrapper']);

    const garageDescriptionWrapper = createElement('div', ['garage-description']);
    garageDescriptionWrapper.append(pageInfo, pageNumber, carsWrapper);

    const garageWrapper = checkElement.returnHtmlElement('.garage-wrapper', document);
    garageWrapper.append(garageDescriptionWrapper);
}

export async function garageGenerator(): Promise<void> {
    await fillManagement();
    await fillGarage();
    await fillCars();
}
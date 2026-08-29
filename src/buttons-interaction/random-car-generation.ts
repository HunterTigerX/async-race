import { type ICarsDataParameters, type ICarsData } from '../interfaces/interfaces';
import { localServer } from '../server';
import { ReturnElement } from '../classes/check-elements';
import { fillCars } from '../build-page/fill-garage-with-cars';
import { checkPaginationButtonsStatus } from './pagination-buttons';
import { carsArray } from '../cars-data/cars-data';

const checkElement = new ReturnElement();

async function fillPromiseArray(optionsArray: ICarsDataParameters[]): Promise<void> {
    const getCarsParameters: ICarsData = {
        url: '/garage',
        headers: { 'Content-Type': 'application/json' },
        method: 'POST',
        successResponseCode: 201,
    };
    const newUrl = new URL(`${localServer}${getCarsParameters.url}`);

    try {
        const fetchPromises = optionsArray.map(async (element) => {
            const options = {
                method: getCarsParameters.method,
                headers: getCarsParameters.headers,
                body: JSON.stringify(element),
            };
            return await fetch(newUrl, options);
        });
        await Promise.allSettled(fetchPromises);
    } catch (error) {
        if (error instanceof Error) {
    console.error(error.message);
} else {
    console.error(String(error));
}
        throw error;
    }
}

export async function generateCars(): Promise<void> {
    const optionsArray: ICarsDataParameters[] = [];

    const generateButton = checkElement.returnButtonElement('.button-generate-cars', document);
    generateButton.disabled = true;

    for (let index = 0; index < 100; index += 1) {
        const randomColor = Math.floor(Math.random() * 16_777_215).toString(16);
        const randomCarIndex = Math.floor(Math.random() * carsArray.length);
        const randomCarModel = String(carsArray[randomCarIndex].split(' ').slice(0, 2).join(' '));
        const options: ICarsDataParameters = {
            name: randomCarModel,
            color: `#${randomColor}`,
        };
        optionsArray.push(options);
    }
    try {
        await fillPromiseArray(optionsArray);
        generateButton.disabled = false;
        void fillCars();
        checkPaginationButtonsStatus();
    } catch (error) {
        if (error instanceof Error) {
    console.error(error.message);
} else {
    console.error(String(error));
}
        throw error;
    }
}

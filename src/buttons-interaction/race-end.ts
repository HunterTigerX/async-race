import { UpdateWinner } from '../classes/update-winner';
import { GetCar } from '../classes/get-car';
import { ReturnElement } from '../classes/check-elements';
import { GetWinners } from '../classes/get-winners';
import { CreateWinner } from '../classes/create-winner';

const newUpdateWinner = new UpdateWinner();
const getNewCar = new GetCar();
const checkElement = new ReturnElement();
const listOfWinners = new GetWinners();
const createNewWinner = new CreateWinner();

export function recordWinner(winnerId: number, stringTime: string): void {
    const time = Number(stringTime.match(/[\d.]+/g)?.join('') || '0');
    let isCarWasFound = false;
    void listOfWinners.get().then((WinnersListData) => {
        for (const carToCheck of WinnersListData) {
            if (winnerId !== carToCheck.id) {
                continue;
            }

            isCarWasFound = true;
            const currentWins = carToCheck.wins + 1;
            if (time < carToCheck.time) {
                void newUpdateWinner.set(winnerId, currentWins, time);
            } else {
                void newUpdateWinner.set(winnerId, currentWins, carToCheck.time);
            }
        }

        if (!isCarWasFound) {
            void createNewWinner.set(winnerId, 1, time);
        }
    });
}

function showWinScreen(): void {
    const winScreen = checkElement.returnHtmlElement('.win-screen', document);
    winScreen.style.display = 'flex';
    winScreen.classList.remove('zeroHeight');
}

export function hideWinScreen(): void {
    const winScreen = checkElement.returnHtmlElement('.win-screen', document);
    winScreen.style.display = 'none';
}

export function highlightResult(id: number, stringTime: string): void {
    void getNewCar.get(id).then((carData) => {
        showWinScreen();
        const time = Number(stringTime.match(/[\d.]+/g)?.join('') || '0');
        const carName = checkElement.returnHtmlElement('.win-car-name', document);
        carName.textContent = carData.name;
        const carTime = checkElement.returnHtmlElement('.win-car-time', document);
        carTime.textContent = `[${time}s]!`;
    });
}

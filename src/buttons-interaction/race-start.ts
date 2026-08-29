import { ReturnElement } from '../classes/check-elements';
import { StartStopEngine } from '../classes/start-stop-engine';
import { SwitchEngineMode } from '../classes/switch-engine-mode';
import { type IEngineParameters } from '../interfaces/interfaces';
import { recordWinner, highlightResult } from './race-end';

const checkElement = new ReturnElement();
const startStop = new StartStopEngine();
const switchEngine = new SwitchEngineMode();

const raceState = {
    carsStarted: 0,
    carsFinishedOrBroke: 0,
};

const timeDenominator = 1000;

export function changeCarPositionOnAnimationEnd(event: AnimationEvent): void {
    // Ставим машану в положение к концу анимации за флагом
    const car = event.target;
    if (!(car instanceof SVGSVGElement)) {
        return;
    }

    car.style.left = 'var(--flag-position)';
    car.classList.remove('car-drive');

    let carId = 0;
    for (const cls of car.classList) {
        if (cls.startsWith('car-') && !cls.startsWith('car-model')) {
            carId = Number(cls.slice(4));
            break;
        }
    }

    // Если финишировала первая машина, разблокируем кнопку сброса
    const resetButton = checkElement.returnButtonElement('.button-reset', document);
    resetButton.disabled = false;

    // Снимаем прослушиватель событий об окончании анимации, так как анимация закончилась
    car.removeEventListener('animationend', changeCarPositionOnAnimationEnd);

    if (localStorage.getItem('doAnyCarFinished') === 'false' && localStorage.getItem('resetInProgress') !== 'true') {
        localStorage.setItem('doAnyCarFinished', 'true');
        const finishedTime = car.style.animationDuration;
        recordWinner(carId, finishedTime);
        highlightResult(carId, finishedTime);
    }
}

function checkEndOfRace(): void {
    raceState.carsFinishedOrBroke += 1;
    if (
        raceState.carsFinishedOrBroke === raceState.carsStarted &&
        localStorage.getItem('doAnyCarFinished') === 'false'
    ) {
        const resetButton = checkElement.returnButtonElement('.button-reset', document);
        resetButton.disabled = false;
    }
}

async function switchEngineToDrive(carId: number): Promise<void> {
    // Регистрируем что машина доехала/сломалась на случай если все машины сломаются
    try {
        await switchEngine.set(carId);
        checkEndOfRace();
    } catch (error) {
        if (error instanceof Error) {
            console.error(error.message);
        } else {
            console.error(String(error));
        }
        checkEndOfRace();
    }
}

async function engineStart(carId: number): Promise<void> {
    try {
        const carSpeedData: IEngineParameters = await startStop.set(carId, 'started');

        // Блокируем кнопки тормоза и разблокируем кнопки газа
        const accelerationButton = checkElement.returnButtonElementByIdOrNewButton(`.accelerate-${carId}`);
        accelerationButton.disabled = true;
        const breakButton = checkElement.returnButtonElementByIdOrNewButton(`.break-${carId}`);
        breakButton.disabled = false;

        const car = checkElement.returnCarByIdOrNewCar(`.car-${carId}`);

        car.style.animationDuration = `${carSpeedData.distance / carSpeedData.velocity / timeDenominator}s`;
        car.classList.add('car-drive');
        car.addEventListener('animationend', changeCarPositionOnAnimationEnd);

        // Заведённым машинам даём команду ехать
        void switchEngineToDrive(carId);
    } catch (error) {
        if (error instanceof Error) {
            console.error(error.message);
        } else {
            console.error(String(error));
        }
    }
}

export function startRace(): void {
    localStorage.setItem('raceStarted', 'true');
    localStorage.setItem('doAnyCarFinished', 'false');

    // Обновляем точку до которой будем ехать машина, в зависимости от ширины экрана
    raceState.carsFinishedOrBroke = 0;

    const flagElement = checkElement.returnHtmlElement('.red-flag', document);
    const flagPosition = flagElement.getBoundingClientRect().right;
    document.documentElement.style.setProperty('--flag-position', `${flagPosition}px`);

    // Считаем количество машин, участвующих в гонке
    const carWrapper = checkElement.returnHtmlElement('.cars-wrapper', document);
    raceState.carsStarted = carWrapper.childNodes.length;

    // Блокируем кнопку гонки до её окончания
    const raceButton = checkElement.returnButtonElement('.button-race', document);
    raceButton.disabled = true;

    // Заводим двигатели каждого автомобиля
    for (const currentValue of carWrapper.childNodes) {
            if (!(currentValue instanceof HTMLElement)) continue;
            const carId = Number(currentValue.id.replaceAll(/\D+/g, ''));
            void engineStart(carId);
    }
}

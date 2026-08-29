import { StartStopEngine } from '../classes/start-stop-engine';
import { ReturnElement } from '../classes/check-elements';
import { hideWinScreen } from './race-end';
import { changeCarPositionOnAnimationEnd } from './race-start';

const raceState = {
    carsResetted: 0,
    carsStarted: 0,
};

const startStop = new StartStopEngine();
const checkElement = new ReturnElement();

function engineRestart(carId: number): void {
    void startStop.set(carId, 'stopped').then(() => {
        // Отправляем запрос что двигатель остановлен (дублирование)

        // Ставим машину в изначальное положение и убираем класс с анимацией
        const car = checkElement.returnCarByIdOrNewCar(`.car-${carId}`);
        car.style.left = '50px';
        car.classList.remove('car-drive', 'broken', 'pause');

        // Считаем количество сброшенных машин. Если все сброшены, разблокируем кнопку гонки
        raceState.carsResetted += 1;
        if (raceState.carsResetted === raceState.carsStarted) {
            const raceButton = checkElement.returnButtonElement('.button-race', document);
            raceButton.disabled = false;
            localStorage.setItem('resetInProgress', 'false');
            localStorage.setItem('raceStarted', 'false');
            localStorage.setItem('singleCarStarted', 'false');
            const raceResult = checkElement.returnHtmlElement('.win-screen', document);
            raceResult.style.display = 'none';
        }

        // Переключаем кнопки газа и тормоза в стартовое положение до гонки
        const accelerationButton = checkElement.returnButtonElementByIdOrNewButton(`.accelerate-${carId}`);
        accelerationButton.disabled = false;
        const breakButton = checkElement.returnButtonElementByIdOrNewButton(`.break-${carId}`);
        breakButton.disabled = true;

        // Возвращаем анимацию сломанным в дороге машинам
        car.style.animationPlayState = 'running';
    });
}

export function resetRace(): void {
    if (!(localStorage.getItem('raceStarted') === 'true' || localStorage.getItem('singleCarStarted') === 'true')) {
        return;
    }

    // Обновляем количество сброшенных машин и запоминаем, что у нас идёт сброс машин
    raceState.carsResetted = 0;
    localStorage.setItem('resetInProgress', 'true');

    // Блокируем кнопку в процессе сброса гонки
    const raceReset = checkElement.returnButtonElement('.button-reset', document);
    raceReset.disabled = true;

    // Скрываем победное окно
    hideWinScreen();

    const carWrapper = checkElement.returnHtmlElement('.cars-wrapper', document);
    raceState.carsStarted = carWrapper.childNodes.length;

    for (const currentValue of carWrapper.childNodes) {
        if (!(currentValue instanceof HTMLElement)) continue;
        const carId = Number(currentValue.id.replaceAll(/\D+/g, ''));
        const svg = currentValue.querySelector('.car-model');
        if (svg instanceof SVGSVGElement) {
            engineRestart(carId);
            svg.removeEventListener('animationend', changeCarPositionOnAnimationEnd);
        }
    }
}

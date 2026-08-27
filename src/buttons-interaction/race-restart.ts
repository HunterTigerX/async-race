import { StartStopEngine } from '../classes/start-stop-engine';
import { ReturnElement } from '../classes/check-elements';
import { hideWinScreen } from './race-end';
import { changeCarPositionOnAnimationEnd } from './race-start';
let carsResetted: number = 0;
let carsStarted: number = 0;

const startStop = new StartStopEngine();
const checkElement = new ReturnElement();

function engineRestart(carId: number): void {
  void startStop.set(carId, 'stopped').then(() => {
    // Отправляем запрос что двигатель остановлен (дублирование)

    // Ставим машину в изначальное положение и убираем класс с анимацией
    const car = checkElement.returnCarByIdOrNewCar(`car-${carId}`);
    car.style.left = '50px';
    car.classList.remove('car-drive');
    car.classList.remove('broken');
    car.classList.remove('pause');
    // Считаем количество сброшенных машин. Если все сброшены, разблокируем кнопку гонки
    carsResetted += 1;
    if (carsResetted === carsStarted) {
      const raceButton = checkElement.returnButtonElement('.button-race', document);
      raceButton.disabled = false;
      localStorage.setItem('resetInProgress', 'false');
      localStorage.setItem('raceStarted', 'false');
      localStorage.setItem('singleCarStarted', 'false');
      const raceResult = checkElement.returnHtmlElement('.win-screen', document);
      raceResult.style.display = 'none';
    }

    // Переключаем кнопки газа и тормоза в стартовое положение до гонки
    const accelerationButton = checkElement.returnButtonElementByIdOrNewButton(`accelerate-${carId}`);
    accelerationButton.disabled = false;
    const breakButton = checkElement.returnButtonElementByIdOrNewButton(`break-${carId}`);
    breakButton.disabled = true;

    // Возвращаем анимацию сломанным в дороге машинам
    car.style.animationPlayState = 'running';
  });
}

export function resetRace(): void {
  console.log('here');
  if (localStorage.getItem('raceStarted') === 'true' || localStorage.getItem('singleCarStarted') === 'true') {
  // Обновляем количество сброшенных машин и запоминаем, что у нас идёт сброс машин
    carsResetted = 0;
    localStorage.setItem('resetInProgress', 'true');

    // Блокируем кнопку в процессе сброса гонки
    const raceReset = checkElement.returnButtonElement('.button-reset', document);
    raceReset.disabled = true;

    // Скрываем победное окно
    hideWinScreen();

    // Проходим по всем машинам, возвращая их на место. Считаем количество всех машин.
    const carWrapper = checkElement.returnHtmlElement('.cars-wrapper', document);
    carsStarted = carWrapper.childNodes.length;
    carWrapper.childNodes.forEach((currentValue) => {
      const HTMLElement = currentValue as HTMLElement;
      const carId = Number(HTMLElement.id.match(/\d+/g));
      engineRestart(carId);
      const car = currentValue as SVGSVGElement;
      car.removeEventListener('animationend', changeCarPositionOnAnimationEnd);
    });
  }
}

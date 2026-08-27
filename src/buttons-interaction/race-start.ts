import { ReturnElement } from '../classes/check-elements';
import { StartStopEngine } from '../classes/start-stop-engine';
import { SwitchEngineMode } from '../classes/switch-engine-mode';
import { type IEngineParams } from '../interfaces/interfaces';
import { recordWinner, highlightResult } from './race-end';

const checkElement = new ReturnElement();
const startStop = new StartStopEngine();
const switchEngine = new SwitchEngineMode();

localStorage.setItem('doAnyCarFinished', 'false');
let carsStarted: number;

let carsFinishedOrBroke: number = 0;
const timeDenominator = 1000; // На сколько ускоряем анимацию

export function changeCarPositionOnAnimationEnd(e: AnimationEvent): void {
  // Ставим машану в положение к концу анимации за флагом
  const car = e.target as SVGSVGElement;
  car.style.left = 'var(--flag-position)';
  car.classList.remove('car-drive');
  const carIdString = car.getAttribute('id') as string;
  const carId = Number(carIdString.match(/\d+/g));

  // Если финишировала первая машина, разблокируем кнопку сброса
  const resetButton = checkElement.returnButtonElement('.button-reset', document);
  resetButton.disabled = false;

  // Снимаем прослушиватель событий об окончании анимации, так как анимация закончилась
  car.removeEventListener('animationend', changeCarPositionOnAnimationEnd);

  if (localStorage.getItem('doAnyCarFinished') === 'false' &&
    localStorage.getItem('resetInProgress') !== 'true') {
    localStorage.setItem('doAnyCarFinished', 'true');
    const finishedTime = car.style.animationDuration;
    recordWinner(carId, finishedTime);
    highlightResult(carId, finishedTime);
  }
}

function switchEngineToDrive(carId: number): void {
  switchEngine
    .set(carId).then(() => {
      // Регистрируем что машина доехала/сломалась на случай если все машины сломаются
      carsFinishedOrBroke += 1;
      if (carsFinishedOrBroke === carsStarted && localStorage.getItem('doAnyCarFinished') === 'false') {
        const resetButton = checkElement.returnButtonElement('.button-reset', document);
        resetButton.disabled = false;
      }
    })
    .catch((error: Error) => {
      console.error(error.message);
    });
}

function engineStart(carId: number): void {
  startStop
    .set(carId, 'started')
    .then((carSpeedData: IEngineParams) => {
      // Блокируем кнопки тормоза и разблокируем кнопки газа
      const accelerationButton = checkElement.returnButtonElementByIdOrNewButton(`accelerate-${carId}`);
      accelerationButton.disabled = true;
      const breakButton = checkElement.returnButtonElementByIdOrNewButton(`break-${carId}`);
      breakButton.disabled = false;

      const car = checkElement.returnCarByIdOrNewCar(`car-${carId}`);

      car.style.animationDuration = `${carSpeedData.distance / carSpeedData.velocity / timeDenominator}s`;
      car.classList.add('car-drive');
      car.addEventListener('animationend', changeCarPositionOnAnimationEnd);
      // Заведённым машинам даём команду ехать
      switchEngineToDrive(carId);
    })
    .catch((error: Error) => {
      console.error(error.message);
    });
}

export function startRace(): void {
  localStorage.setItem('raceStarted', 'true');
  localStorage.setItem('doAnyCarFinished', 'false');
  carsFinishedOrBroke = 0;
  // Обновляем точку до которой будем ехать машина, в зависимости от ширины экрана
  const flagElement = checkElement.returnHtmlElement('.red-flag', document);
  const flagPosition = flagElement.getBoundingClientRect().right;
  document.documentElement.style.setProperty('--flag-position', `${flagPosition}px`);

  // Считаем количество машин, участвующих в гонке
  const carWrapper = checkElement.returnHtmlElement('.cars-wrapper', document);
  carsStarted = carWrapper.childNodes.length;

  // Блокируем кнопку гонки до её окончания
  const raceButton = checkElement.returnButtonElement('.button-race', document);
  raceButton.disabled = true;

  // Заводим двигатели каждого автомобиля
  carWrapper.childNodes.forEach((currentValue) => {
    const HTMLElement = currentValue as HTMLElement;
    const carId = Number(HTMLElement.id.match(/\d+/g));
    engineStart(carId);
  });
}

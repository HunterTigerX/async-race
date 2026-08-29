import { returnCarId } from '../functions/return-car-id';
import { StartStopEngine } from '../classes/start-stop-engine';
import { ReturnElement } from '../classes/check-elements';
import { returnCarFromAcceleration } from '../functions/return-car';
import { SwitchEngineMode } from '../classes/switch-engine-mode';

const startStop = new StartStopEngine();
const checkElement = new ReturnElement();
const switchEngine = new SwitchEngineMode();

function changeCarPositionOnAnimationEnd(element: AnimationEvent): void {
    const car = element.target as SVGSVGElement;
    car.style.left = 'var(--flag-position)';
    car.removeEventListener('animationend', changeCarPositionOnAnimationEnd);
}

export async function engineStart(event: MouseEvent): Promise<void> {
    const raceStartButton = checkElement.returnButtonElement('.button-race', document);
    raceStartButton.disabled = true;
    const raceRestartButton = checkElement.returnButtonElement('.button-reset', document);
    raceRestartButton.disabled = false;
    localStorage.setItem('singleCarStarted', 'true');
    const flagElement = checkElement.returnHtmlElement('.red-flag', document);
    const flagPosition = flagElement.getBoundingClientRect().right;
    document.documentElement.style.setProperty('--flag-position', `${flagPosition}px`);

    const car = returnCarFromAcceleration(event);
    car.style.animationPlayState = 'running';

    const carIDNumber = returnCarId(event);
    const timeDenominator = 1000;
    try {
        const carData = await startStop.set(carIDNumber, 'started');

        const accelerationButton = event.target as HTMLButtonElement;
        accelerationButton.disabled = true;
        const breakButton = accelerationButton.nextElementSibling as HTMLButtonElement;
        breakButton.disabled = false;
        car.style.animationDuration = `${carData.distance / carData.velocity / timeDenominator}s`;
        car.classList.add('car-drive');
        car.addEventListener('animationend', changeCarPositionOnAnimationEnd);

        try {
            await switchEngine.set(carIDNumber);
        } catch (error) {
            console.error((error as Error).message);
            throw error;
        }
    } catch (error) {
        console.error((error as Error).message);
    }
}

export async function engineStop(event: MouseEvent) {
    const carIDNumber = returnCarId(event);
    const car = checkElement.returnCarByIdOrNewCar(`.car-${carIDNumber}`);
    try {
        await startStop.set(carIDNumber, 'stopped');

        car.style.left = '50px';
        const breakButton = event.target as HTMLButtonElement;
        breakButton.disabled = true;
        const accelerationButton = breakButton.previousElementSibling as HTMLButtonElement;
        accelerationButton.disabled = false;
        car.classList.remove('car-drive');
        car.style.animationPlayState = 'running';
    } catch (error) {
        console.error((error as Error).message);
        throw error;
    }
}

// velocity * time = distance => (distance / velocity) / 1000 = driving time

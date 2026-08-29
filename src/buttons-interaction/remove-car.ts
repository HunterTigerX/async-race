import { DeleteCar } from '../classes/delete-car';
import { returnCarId } from '../functions/return-car-id';
import { checkPaginationButtonsStatus } from './pagination-buttons';
import { hideWinScreen } from './race-end';
import { ReturnElement } from '../classes/check-elements';

const deleteOldCar = new DeleteCar();
const checkElement = new ReturnElement();

export function deleteCar(event: MouseEvent): void {
    const carIDNumber = returnCarId(event);
    void deleteOldCar.delete(carIDNumber).then(() => {
        checkPaginationButtonsStatus();
        hideWinScreen();
        checkElement.returnButtonElement('.button-race', document).disabled = false;
    });
}

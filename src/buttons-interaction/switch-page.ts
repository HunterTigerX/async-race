import { ReturnElement } from '../classes/check-elements';
import { checkPaginationButtonsStatus } from './pagination-buttons';
import { resumeCars } from '../build-page/generate-winners';

const checkElement = new ReturnElement();

export function showGarage(): void {
  localStorage.setItem('currentPageType', 'Garage');
  const garageWrapper = checkElement.returnHtmlElement('.garage-wrapper', document);
  const winWrapper = checkElement.returnHtmlElement('.win-wrapper', document);

  garageWrapper.classList.remove('zeroHeight');
  winWrapper.classList.add('zeroHeight');

  const raceResults = checkElement.returnHtmlElement('.win-screen', document);
  const raceResultsTime = checkElement.returnHtmlElement('.win-car-time', document);
  const raceButton = checkElement.returnButtonElement('.button-race', document);
  if (raceResultsTime.textContent !== '') {
    raceResults.classList.remove('zeroHeight');
  }
  if (!raceButton.disabled) {
    raceResults.classList.add('zeroHeight');
  }
  checkPaginationButtonsStatus();
  resumeCars();
}

export function hideGarage(): void {
  localStorage.setItem('currentPageType', 'Winners');
  const garageWrapper = checkElement.returnHtmlElement('.garage-wrapper', document);
  const winWrapper = checkElement.returnHtmlElement('.win-wrapper', document);

  garageWrapper.classList.add('zeroHeight');
  winWrapper.classList.remove('zeroHeight');

  const raceResults = checkElement.returnHtmlElement('.win-screen', document);
  raceResults.classList.add('zeroHeight');
}

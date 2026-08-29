import { buildWinnersPage } from './generate-winners';
import { showGarage } from '../buttons-interaction/switch-page';
import { goPreviousPage, goNextPage, checkPaginationButtonsStatus } from '../buttons-interaction/pagination-buttons';
import { createElement } from '../functions/create-element';

export async function generateBasicLayout(): Promise<void> {
  const buttonGarage = createElement<HTMLButtonElement>('button', ['buttons-style', 'button-to-garage', 'green-button'], 'TO GARAGE');
  buttonGarage.addEventListener('click', showGarage);
  const buttonWinners = createElement<HTMLButtonElement>('button', ['buttons-style', 'button-to-winners', 'green-button'], 'TO WINNERS');
  buttonWinners.addEventListener('click', buildWinnersPage);

  const headerWrapper = createElement<HTMLDivElement>('div', ['header-buttons-wrapper']);
  headerWrapper.append(buttonGarage, buttonWinners);

  const header = createElement<HTMLElement>('header', ['header']);
  header.append(headerWrapper);

  const winScreen = createElement<HTMLDivElement>('div', ['win-screen']);
  const winCarName = createElement<HTMLSpanElement>('span', ['win-car-name']);
  const winText = createElement<HTMLSpanElement>('span', ['win-text-span'], '&nbsp;won first&nbsp;');
  const winCarTime = createElement<HTMLSpanElement>('span', ['win-car-time']);
  winScreen.append(winCarName, winText, winCarTime);

  const garageContent = createElement<HTMLDivElement>('div', ['garage-wrapper']);
  const winnersContent = createElement<HTMLDivElement>('div', ['win-wrapper']);
  const paginationWrapper = createElement<HTMLDivElement>('div', ['pagination-buttons-wrapper']);

  const paginationPrevious = createElement<HTMLButtonElement>('button', ['buttons-style', 'button-previous-page', 'white-button'], 'PREV');
  paginationPrevious.addEventListener('click', goPreviousPage);
  const paginationNext = createElement<HTMLButtonElement>('button', ['buttons-style', 'button-next-page', 'white-button'], 'NEXT');
  paginationNext.addEventListener('click', goNextPage);

  paginationWrapper.append(paginationPrevious, paginationNext);

  const main = createElement<HTMLElement>('main', ['main']);
  main.append(garageContent, winnersContent, paginationWrapper);
  document.body.replaceChildren();
  document.body.append(header, main, winScreen);

  checkPaginationButtonsStatus();
}

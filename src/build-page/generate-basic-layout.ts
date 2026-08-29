import { buildWinnersPage } from './generate-winners';
import { showGarage } from '../buttons-interaction/switch-page';
import { goPreviousPage, goNextPage, checkPaginationButtonsStatus } from '../buttons-interaction/pagination-buttons';
import { createElement } from '../functions/create-element';

export async function generateBasicLayout(): Promise<void> {
    const buttonGarage = createElement(
        'button',
        ['buttons-style', 'button-to-garage', 'green-button'],
        'TO GARAGE'
    );
    buttonGarage.addEventListener('click', showGarage);
    const buttonWinners = createElement(
        'button',
        ['buttons-style', 'button-to-winners', 'green-button'],
        'TO WINNERS'
    );
    buttonWinners.addEventListener('click', buildWinnersPage);

    const headerWrapper = createElement('div', ['header-buttons-wrapper']);
    headerWrapper.append(buttonGarage, buttonWinners);

    const header = createElement('header', ['header']);
    header.append(headerWrapper);

    const winScreen = createElement('div', ['win-screen']);
    const winCarName = createElement('span', ['win-car-name']);
    const winText = createElement('span', ['win-text-span'], '&nbsp;won first&nbsp;');
    const winCarTime = createElement('span', ['win-car-time']);
    winScreen.append(winCarName, winText, winCarTime);

    const garageContent = createElement('div', ['garage-wrapper']);
    const winnersContent = createElement('div', ['win-wrapper']);
    const paginationWrapper = createElement('div', ['pagination-buttons-wrapper']);

    const paginationPrevious = createElement(
        'button',
        ['buttons-style', 'button-previous-page', 'white-button'],
        'PREV'
    );
    paginationPrevious.addEventListener('click', goPreviousPage);
    const paginationNext = createElement(
        'button',
        ['buttons-style', 'button-next-page', 'white-button'],
        'NEXT'
    );
    paginationNext.addEventListener('click', goNextPage);

    paginationWrapper.append(paginationPrevious, paginationNext);

    const main = createElement('main', ['main']);
    main.append(garageContent, winnersContent, paginationWrapper);
    document.body.replaceChildren();
    document.body.append(header, main, winScreen);

    checkPaginationButtonsStatus();
}
import { ReturnElement } from '../classes/check-elements';
import { GetWinners } from '../classes/get-winners';
import { GetCar } from '../classes/get-car';
import { returnCarSVG } from './fill-garage-with-cars';
import { GetWinner } from '../classes/get-winner';
import { hideGarage } from '../buttons-interaction/switch-page';
import { checkPaginationButtonsStatus } from '../buttons-interaction/pagination-buttons';
import { sortByTime, sortByWins } from '../buttons-interaction/sorting';
import { createElement } from '../functions/create-element';
import { checkLocalStorage } from '../functions/check-localstorage';
import { type IQueryParametersOptional } from '../interfaces/interfaces';

const checkElement = new ReturnElement();
const getWinner = new GetWinner();
const getCarData = new GetCar();

function returnTH(classes: string[], text: string): HTMLElement {
    const tableheaderCarSvg = createElement('th', ['winners-th']);
    const tableCar = createElement('div', classes, text);
    tableheaderCarSvg.append(tableCar);
    return tableheaderCarSvg;
}

async function addCarToTable(id: number, position: number): Promise<HTMLElement> {
    const tableRow = createElement('tr', ['winners-tr']);
    const tableheaderPosition = createElement('th', ['winners-th'], `${String(position + 1)}`);
    const tableheaderCarSvg = createElement('th', ['winners-th']);
    const tableheaderCarName = createElement('th', ['winners-th']);
    const tableheaderCarWins = createElement('th', ['winners-th']);
    const tableheaderBestTime = createElement('th', ['winners-th']);

    try {
        const data = await getCarData.get(id);
        const littleCar = returnCarSVG(data.color);
        littleCar.classList.add('little-car');
        tableheaderCarSvg.append(littleCar);
        tableheaderCarName.textContent = data.name;

        try {
            const winnerData = await getWinner.get(id);
            tableheaderCarWins.textContent = String(winnerData.wins);
            tableheaderBestTime.textContent = String(winnerData.time);
        } catch (error) {
            if (error instanceof Error) {
                console.error(error.message);
            } else {
                console.error(String(error));
            }
            throw error;
        }
    } catch (error) {
        if (error instanceof Error) {
            console.error(error.message);
        } else {
            console.error(String(error));
        }
        throw error;
    }

    tableRow.append(
        tableheaderPosition,
        tableheaderCarSvg,
        tableheaderCarName,
        tableheaderCarWins,
        tableheaderBestTime
    );
    return tableRow;
}

function winPageInfoGenerator(): HTMLElement {
    const pageTitle = createElement('span', ['page-title'], 'Winners&nbsp;');
    const winnersNumberTotal = createElement('span', ['winners-number-total'], 'Winners&nbsp;');

    const totalWinnersCount = localStorage.getItem('totalWinnersCount');
    winnersNumberTotal.textContent = totalWinnersCount === null ? '1' : `(${totalWinnersCount})`;

    const winPageInfo = createElement('div', ['page-info']);
    winPageInfo.append(pageTitle, winnersNumberTotal);
    return winPageInfo;
}

function winPageNumberGenerator(): HTMLElement {
    const winPageNumber = document.createElement('div');
    winPageNumber.classList.add('win-page-number');

    const winPageName = document.createElement('span');
    winPageName.classList.add('win-page-name');
    winPageName.innerHTML = 'Page #';

    const winCurrentPageNumber = document.createElement('span');
    winCurrentPageNumber.classList.add('winners-current-number');
    winCurrentPageNumber.textContent = '1';

    winPageNumber.append(winPageName, winCurrentPageNumber);
    return winPageNumber;
}

function tableHeadGenerator(): HTMLElement {
    const stringifiedParametersStoraged = checkLocalStorage('winsSortParameters');
    const Parameters: IQueryParametersOptional = JSON.parse(stringifiedParametersStoraged);
    const { sort, order } = Parameters;

    const tableheaderCarWins = createElement('th', ['winners-th']);
    const tableWins = createElement('button', ['winners-table-style', 'wins-table-wins'], 'Wins');
    const arrowWinsSort = document.createElement('span');
    tableWins.append(arrowWinsSort);
    tableheaderCarWins.append(tableWins);
    tableWins.addEventListener('click', sortByWins);

    const tableheaderBestTime = createElement('th', ['winners-th']);
    const tableTime = createElement(
        'button',
        ['winners-table-style', 'wins-table-time'],
        'Best time (seconds)'
    );
    const arrowTimeSort = document.createElement('span');
    tableTime.append(arrowTimeSort);
    tableheaderBestTime.append(tableTime);
    tableTime.addEventListener('click', sortByTime);

    if (sort === 'wins') {
        arrowTimeSort.classList.add('sort-arrow', 'sort-arrow-side');
        if (order === 'ASC') {
            arrowWinsSort.classList.add('sort-arrow', 'sort-arrow-down');
        } else {
            arrowWinsSort.classList.add('sort-arrow', 'sort-arrow-up');
        }
    } else if (sort === 'time') {
        arrowWinsSort.classList.add('sort-arrow', 'sort-arrow-side');
        if (order === 'ASC') {
            arrowTimeSort.classList.add('sort-arrow', 'sort-arrow-down');
        } else {
            arrowTimeSort.classList.add('sort-arrow', 'sort-arrow-up');
        }
    }

    const tableNumberElement = returnTH(['winners-table-style', 'wins-table-number'], 'Number');
    const tableCarElement = returnTH(['winners-table-style', 'wins-table-car'], 'Car');
    const tableNameElement = returnTH(['winners-table-style', 'wins-table-name'], 'Name');

    const tableHeadRow = createElement('tr', ['winners-tr']);
    tableHeadRow.append(tableNumberElement, tableCarElement, tableNameElement, tableheaderCarWins, tableheaderBestTime);
    const tableHead = createElement('thead', ['winners-thead']);
    tableHead.append(tableHeadRow);
    return tableHead;
}

async function tableBodyGenerator(): Promise<HTMLElement> {
    const tableBody = document.createElement('tbody');
    tableBody.classList.add('winners-tbody');

    const winnersTotalCount = checkElement.returnSpanElement('.winners-number-total');
    const winnersCurrentPageElement = checkElement.returnSpanElement('.winners-current-number');
    const getWinnersList = new GetWinners();
    const stringifiedParametersStoraged = localStorage.getItem('winsSortParameters');

    if (typeof stringifiedParametersStoraged !== 'string') {
        throw new TypeError('winsSortParameters not found in localStorage');
    }

    const Parameters: IQueryParametersOptional = JSON.parse(stringifiedParametersStoraged);
    const { limit, sort, order } = Parameters;
    const winnersCurrentPageNumber = Number(localStorage.getItem('currentWinnersPage'));

    try {
        const winnerObjectsArray = await getWinnersList.get(winnersCurrentPageNumber, limit, sort, order);

        const winnersCount = winnerObjectsArray.length;
        localStorage.setItem('totalWinnersCount', `${winnersCount}`);
        const rowsToCreate: number = Math.min(winnersCount, 10);
        const arrayOfCars = winnerObjectsArray.slice(0, winnersCount);
        winnersTotalCount.textContent = `(${winnersCount})`;
        if (winnersCurrentPageNumber !== null) {
            winnersCurrentPageElement.textContent = `${winnersCurrentPageNumber}`;
        }

        for (let index = 0; index < rowsToCreate; index += 1) {
            tableBody.append(await addCarToTable(arrayOfCars[index].id, index));
        }
    } catch (error) {
        if (error instanceof Error) {
            console.error(error.message);
        } else {
            console.error(String(error));
        }
        throw error;
    }

    return tableBody;
}

function pauseCars(): void {
    const arrayOfCarElements = checkElement.returnHtmlElement('.cars-wrapper', document);
    for (let index = 0; index < arrayOfCarElements.childNodes.length; index += 1) {
        const child = arrayOfCarElements.childNodes[index];
        if (!(child instanceof HTMLElement)) continue;
        const carWrapper = child;
        const carWrapperId = carWrapper.id.match(/\d+/g)?.join('') || '';
        const carSvg = checkElement.returnCarByIdOrNewCar(`.car-${carWrapperId}`);
        carSvg.classList.add('pause');
    }
}

export function resumeCars(): void {
    const arrayOfCarElements = checkElement.returnHtmlElement('.cars-wrapper', document);
    for (let index = 0; index < arrayOfCarElements.childNodes.length; index += 1) {
        const child = arrayOfCarElements.childNodes[index];
        if (!(child instanceof HTMLElement)) continue;
        const carWrapper = child;
        const carWrapperId = carWrapper.id.match(/\d+/g)?.join('') || '';
        const carSvg = checkElement.returnCarByIdOrNewCar(`.car-${carWrapperId}`);
        carSvg.classList.remove('pause');
    }
}

export async function buildWinnersPage(): Promise<void> {
    const winWrapper = checkElement.returnHtmlElement('.win-wrapper', document);
    winWrapper.replaceChildren();

    pauseCars();
    hideGarage();

    const winPageInfo = winPageInfoGenerator();
    winWrapper.append(winPageInfo);

    const winPageNumber = winPageNumberGenerator();
    winWrapper.append(winPageNumber);

    const tableHead = tableHeadGenerator();
    const tableBody = await tableBodyGenerator();

    const tableWrapper = document.createElement('table');
    tableWrapper.classList.add('winners-table');

    tableWrapper.append(tableHead, tableBody);
    winWrapper.append(tableWrapper);
    checkPaginationButtonsStatus();
}
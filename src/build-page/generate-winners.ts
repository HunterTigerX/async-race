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
import { type IQueryParamsOptional } from '../interfaces/interfaces';

const checkElement = new ReturnElement();
const getWinner = new GetWinner();
const getCarData = new GetCar();

function returnTH<T extends HTMLElement>(classes: string[], text: string): T {
  const tableheaderCarSvg = createElement<T>('th', ['winners-th']);
  const tableCar = createElement<HTMLDivElement>('div', classes, text);
  tableheaderCarSvg.append(tableCar);
  return tableheaderCarSvg;
}

function addCarToTable(id: number, position: number): HTMLElement {
  const tableRow = createElement<HTMLTableRowElement>('tr', ['winners-tr']);
  const tableheaderPosition = createElement<HTMLTableCellElement>('th', ['winners-th'], `${String(position + 1)}`);
  const tableheaderCarSvg = createElement<HTMLTableCellElement>('th', ['winners-th']);
  const tableheaderCarName = createElement<HTMLTableCellElement>('th', ['winners-th']);
  const tableheaderCarWins = createElement<HTMLTableCellElement>('th', ['winners-th']);
  const tableheaderBestTime = createElement<HTMLTableCellElement>('th', ['winners-th']);

  getCarData
    .get(id)
    .then((data) => {
      const littleCar = returnCarSVG(data.color);
      littleCar.classList.add('little-car');
      tableheaderCarSvg.append(littleCar);
      tableheaderCarName.innerText = data.name;
      getWinner
        .get(id)
        .then((winnerData) => {
          tableheaderCarWins.innerText = String(winnerData.wins);
          tableheaderBestTime.innerText = String(winnerData.time);
        })
        .catch((error: Error) => {
          console.error(error.message);
        });
    })
    .catch((error: Error) => {
      console.error(error.message);
    });
  tableRow.append(
    tableheaderPosition,
    tableheaderCarSvg,
    tableheaderCarName,
    tableheaderCarWins,
    tableheaderBestTime,
  );
  return tableRow;
}

function winPageInfoGenerator(): HTMLElement {
  const pageTitle = createElement<HTMLSpanElement>('span', ['page-title'], 'Winners&nbsp;');
  const winnersNumberTotal = createElement<HTMLSpanElement>('span', ['winners-number-total'], 'Winners&nbsp;');

  const totalWinnersCount = localStorage.getItem('totalWinnersCount');
  if (totalWinnersCount === null) {
    winnersNumberTotal.innerText = '(1)';
  } else {
    winnersNumberTotal.innerText = `(${totalWinnersCount})`;
  }

  const winPageInfo = createElement<HTMLDivElement>('div', ['page-info']);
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
  winCurrentPageNumber.innerText = '1';

  winPageNumber.append(winPageName, winCurrentPageNumber);
  return winPageNumber;
}

function tableHeadGenerator(): HTMLElement {
  const stringifiedParamsStoraged = checkLocalStorage('winsSortParams');
  const params: IQueryParamsOptional = JSON.parse(stringifiedParamsStoraged);
  const { sort, order } = params;
  const tableheaderCarWins = createElement<HTMLTableCellElement>('th', ['winners-th']);
  const tableWins = createElement<HTMLButtonElement>('button', ['winners-table-style', 'wins-table-wins'], 'Wins');
  const arrowWinsSort = document.createElement('span');
  tableWins.append(arrowWinsSort);
  tableheaderCarWins.append(tableWins);
  tableWins.addEventListener('click', sortByWins);
  const tableheaderBestTime = createElement<HTMLTableCellElement>('th', ['winners-th']);
  const tableTime = createElement<HTMLButtonElement>('button', ['winners-table-style', 'wins-table-time'], 'Best time (seconds)');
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
  const tableNumberElement = returnTH<HTMLDivElement>(['winners-table-style', 'wins-table-number'], 'Number');
  const tableCarElement = returnTH<HTMLTableCellElement>(['winners-table-style', 'wins-table-car'], 'Car');
  const tableNameElement = returnTH<HTMLTableCellElement>(['winners-table-style', 'wins-table-name'], 'Name');
  const tableHeadRow = createElement<HTMLTableRowElement>('tr', ['winners-tr']);
  tableHeadRow.append(tableNumberElement, tableCarElement, tableNameElement, tableheaderCarWins, tableheaderBestTime);
  const tableHead = createElement<HTMLTableSectionElement>('thead', ['winners-thead']);
  tableHead.append(tableHeadRow);
  return tableHead;
}

function tableBodyGenerator(): HTMLElement {
  const tableBody = document.createElement('tbody');
  tableBody.classList.add('winners-tbody');

  const winnersTotalCount = checkElement.returnSpanElement('.winners-number-total');
  const winnersCurrentPageElement = checkElement.returnSpanElement('.winners-current-number');
  const getWinnersList = new GetWinners();
  const stringifiedParamsStoraged = localStorage.getItem('winsSortParams') as string;
  const params: IQueryParamsOptional = JSON.parse(stringifiedParamsStoraged);
  const { limit, sort, order } = params;
  const winnersCurrentPageNumber = Number(localStorage.getItem('currentWinnersPage'));

  getWinnersList
    .get(winnersCurrentPageNumber, limit, sort, order)
    .then((winnerObjectsArray) => {
      const winnersCount = winnerObjectsArray.length;
      localStorage.setItem('totalWinnersCount', `${winnersCount}`);
      let rowsToCreate: number;
      if (winnersCount < 10) {
        rowsToCreate = winnersCount;
      } else {
        rowsToCreate = 10;
      }
      const arrayOfCars = winnerObjectsArray.slice(0, winnersCount);
      winnersTotalCount.innerText = `(${winnersCount})`;
      if (winnersCurrentPageNumber !== null) {
        winnersCurrentPageElement.innerText = `${winnersCurrentPageNumber}`;
      }

      for (let i = 0; i < rowsToCreate; i += 1) {
        tableBody.append(addCarToTable(arrayOfCars[i].id, i));
      }
    })
    .catch((error: Error) => {
      console.error(error.message);
    });

  return tableBody;
}

function pauseCars(): void {
  const arrayOfCarElements = checkElement.returnHtmlElement('.cars-wrapper', document);
  for (let i = 0; i < arrayOfCarElements.childNodes.length; i += 1) {
    const carWrapper = arrayOfCarElements.childNodes[i] as HTMLElement;
    const carWrapperId = carWrapper.id.replace(/\D+/g, '');
    const carSvg = checkElement.returnCarByIdOrNewCar(`car-${carWrapperId}`);
    carSvg.classList.add('pause');
  }
}

export function resumeCars(): void {
  const arrayOfCarElements = checkElement.returnHtmlElement('.cars-wrapper', document);
  for (let i = 0; i < arrayOfCarElements.childNodes.length; i += 1) {
    const carWrapper = arrayOfCarElements.childNodes[i] as HTMLElement;
    const carWrapperId = carWrapper.id.replace(/\D+/g, '');
    const carSvg = checkElement.returnCarByIdOrNewCar(`car-${carWrapperId}`);
    carSvg.classList.remove('pause');
  }
}

export function buildWinnersPage(): void {
  const winWrapper = checkElement.returnHtmlElement('.win-wrapper', document);
  winWrapper.innerHTML = '';

  pauseCars();
  hideGarage();

  const winPageInfo = winPageInfoGenerator();
  winWrapper.append(winPageInfo);

  const winPageNumber = winPageNumberGenerator();
  winWrapper.append(winPageNumber);

  const tableHead = tableHeadGenerator();
  const tableBody = tableBodyGenerator();

  const tableWrapper = document.createElement('table');
  tableWrapper.classList.add('winners-table');

  tableWrapper.append(tableHead, tableBody);
  winWrapper.append(tableWrapper);
  checkPaginationButtonsStatus();
}

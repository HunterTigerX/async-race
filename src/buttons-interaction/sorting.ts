import { ReturnElement } from '../classes/check-elements';
import { buildWinnersPage } from '../build-page/generate-winners';

const checkElement = new ReturnElement();

export function sortByWins(): void {
    const winsButton = checkElement.returnHtmlElement('.wins-table-wins', document);

    if (!(winsButton.lastChild instanceof HTMLElement)) return;
    const arrowElement = winsButton.lastChild;

    if (arrowElement.classList.contains('sort-arrow-down')) {
        // Было по убыванию
        arrowElement.classList.add('sort-arrow-up');
        arrowElement.classList.remove('sort-arrow-down');
        const stringifiedParameters = JSON.stringify({
            limit: 10,
            sort: 'wins',
            order: 'DESC',
        });
        localStorage.setItem('winsSortParameters', stringifiedParameters);
    } else if (arrowElement.classList.contains('sort-arrow-up') || arrowElement.classList.contains('sort-arrow-side')) {
        arrowElement.classList.remove('sort-arrow-up');
        // Было по возрастанию
        arrowElement.classList.add('sort-arrow-down');
        const stringifiedParameters = JSON.stringify({
            limit: 10,
            sort: 'wins',
            order: 'ASC',
        });
        localStorage.setItem('winsSortParameters', stringifiedParameters);
    }
    const timeButton = checkElement.returnHtmlElement('.wins-table-time', document);

    if (!(timeButton.lastChild instanceof HTMLElement)) return;
    const timeArrowElement = timeButton.lastChild;

    timeArrowElement.classList.add('sort-arrow-side');
    timeArrowElement.classList.remove('sort-arrow-down', 'sort-arrow-up');
    buildWinnersPage();
}

export function sortByTime(): void {
    const timeButton = checkElement.returnHtmlElement('.wins-table-time', document);

    if (!(timeButton.lastChild instanceof HTMLElement)) return;
    const arrowElement = timeButton.lastChild;

    if (arrowElement.classList.contains('sort-arrow-down')) {
        // Было по убыванию
        arrowElement.classList.add('sort-arrow-up');
        arrowElement.classList.remove('sort-arrow-down');
        const stringifiedParameters = JSON.stringify({
            limit: 10,
            sort: 'time',
            order: 'DESC',
        });
        localStorage.setItem('winsSortParameters', stringifiedParameters);
    } else if (arrowElement.classList.contains('sort-arrow-up') || arrowElement.classList.contains('sort-arrow-side')) {
        // Было по возрастанию
        arrowElement.classList.remove('sort-arrow-up');
        arrowElement.classList.add('sort-arrow-down');
        const stringifiedParameters = JSON.stringify({
            limit: 10,
            sort: 'time',
            order: 'ASC',
        });
        localStorage.setItem('winsSortParameters', stringifiedParameters);
    }
    const winsButton = checkElement.returnHtmlElement('.wins-table-wins', document);

    const winsArrowElement = winsButton.lastChild;

    if (!(winsArrowElement instanceof HTMLElement)) return;

    winsArrowElement.classList.add('sort-arrow-side');
    winsArrowElement.classList.remove('sort-arrow-down', 'sort-arrow-up');
    buildWinnersPage();
}

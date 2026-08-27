import { garageGenerator } from './build-page/generate-garage';
import { generateBasicLayout } from './build-page/generate-basic-layout';
import { buildWinnersPage } from './build-page/generate-winners';

export const localServer = 'http://127.0.0.1:3000';

if (localStorage.getItem('currentWinnersPage') === null) {
  localStorage.setItem('currentWinnersPage', '1');
}
if (localStorage.getItem('currentGaragePage') === null) {
  localStorage.setItem('currentGaragePage', '1');
}
if (localStorage.getItem('currentPageType') === null) {
  localStorage.setItem('currentPageType', 'Garage');
}
if (localStorage.getItem('winsSortParams') === null) {
  const stringifiedParams = JSON.stringify([1, 10, 'wins', 'ASC']);
  localStorage.setItem('winsSortParams', stringifiedParams);
}

async function buildPage(): Promise<void> {
  await generateBasicLayout();
  await garageGenerator();
  if (localStorage.getItem('currentPageType') !== 'Garage') {
    buildWinnersPage();
  }
}

window.addEventListener('load', () => {
  void buildPage();
});

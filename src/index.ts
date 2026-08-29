import { garageGenerator } from './build-page/generate-garage';
import { generateBasicLayout } from './build-page/generate-basic-layout';
import { buildWinnersPage } from './build-page/generate-winners';
import './style.css';


if (localStorage.getItem('currentWinnersPage') === null) {
  localStorage.setItem('currentWinnersPage', '1');
}
if (localStorage.getItem('currentGaragePage') === null) {
  localStorage.setItem('currentGaragePage', '1');
}
if (localStorage.getItem('currentPageType') === null) {
  localStorage.setItem('currentPageType', 'Garage');
}
if (localStorage.getItem('winsSortParameters') === null) {
  const stringifiedParameters = JSON.stringify({ limit: 10, sort: 'wins', order: 'ASC' });
  localStorage.setItem('winsSortParameters', stringifiedParameters);
}

async function buildPage(): Promise<void> {
  await generateBasicLayout();
  await garageGenerator();
  if (localStorage.getItem('currentPageType') !== 'Garage') {
    buildWinnersPage();
  }
}

void buildPage();
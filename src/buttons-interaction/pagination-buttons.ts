import { ReturnElement } from "../classes/check-elements";
import { fillCars } from "../build-page/fill-garage-with-cars";
import { GetCars } from "../classes/get-cars";
import { GetWinners } from "../classes/get-winners";
import { buildWinnersPage } from "../build-page/generate-winners";

const checkElement = new ReturnElement();

function resetButtonsAndChangeGarageCars(): void {
  void fillCars().then(() => {
    const raceReset = checkElement.returnButtonElement(
      ".button-reset",
      document,
    );
    raceReset.disabled = true;
    const raceStart = checkElement.returnButtonElement(
      ".button-race",
      document,
    );
    raceStart.disabled = false;
    const raceResult = checkElement.returnHtmlElement(".win-screen", document);
    raceResult.style.display = "none";
  });
}

export function checkPaginationButtonsStatus(): void {
  const previousButton = checkElement.returnButtonElement(
    ".button-previous-page",
    document,
  );
  const nextButton = checkElement.returnButtonElement(
    ".button-next-page",
    document,
  );
  const currentPageType = localStorage.getItem("currentPageType");
  const currentGaragePageNumber: number = Number(
    localStorage.getItem("currentGaragePage"),
  );
  const currentWinnersPageNumber: number = Number(
    localStorage.getItem("currentWinnersPage"),
  );
  const maxCarsPerPage: number = 7;
  const maxWinnersPerPage: number = 10;

  if (currentPageType === "Garage") {
    const carsList = new GetCars();
    void carsList.get().then((carsListData) => {
      const maxPageCount = Math.ceil(carsListData.length / maxCarsPerPage);
      localStorage.setItem("currentGarageMaxPage", `${maxPageCount}`);
      previousButton.disabled = false;
      nextButton.disabled = false;
      if (currentGaragePageNumber >= maxPageCount) {
        // Последняя страница
        nextButton.disabled = true;
      }
      if (currentGaragePageNumber <= 1) {
        // Первая страница
        previousButton.disabled = true;
      }
    });
  } else if (currentPageType === "Winners") {
    const WinnersList = new GetWinners();
    void WinnersList.get().then((WinnersListData) => {
      const maxPageCount = Math.ceil(
        WinnersListData.length / maxWinnersPerPage,
      );
      localStorage.setItem("currentWinnersMaxPage", `${maxPageCount}`);
      previousButton.disabled = false;
      nextButton.disabled = false;
      if (currentWinnersPageNumber >= maxPageCount) {
        // Последняя страница
        nextButton.disabled = true;
      }
      if (currentWinnersPageNumber <= 1) {
        // Первая страница
        previousButton.disabled = true;
      }
    });
  }
}

export function goPreviousPage(): void {
  const currentPageType = localStorage.getItem("currentPageType");
  const currentGaragePageNumber: number = Number(
    localStorage.getItem("currentGaragePage"),
  );
  const currentWinnersPageNumber: number = Number(
    localStorage.getItem("currentWinnersPage"),
  );
  if (currentPageType === "Garage") {
    if (currentGaragePageNumber - 1 >= 1) {
      localStorage.setItem(
        "currentGaragePage",
        `${currentGaragePageNumber - 1}`,
      );
      resetButtonsAndChangeGarageCars();
    }
  } else if (currentPageType === "Winners" && currentWinnersPageNumber - 1 >= 1) {
      localStorage.setItem(
        "currentWinnersPage",
        `${currentWinnersPageNumber - 1}`,
      );
      buildWinnersPage();
    }
  checkPaginationButtonsStatus();
}

export function goNextPage(): void {
  const currentPageType = localStorage.getItem("currentPageType");
  const currentGaragePageNumber: number = Number(
    localStorage.getItem("currentGaragePage"),
  );
  const currentWinnersPageNumber: number = Number(
    localStorage.getItem("currentWinnersPage"),
  );
  const maxGaragePageNumber: number = Number(
    localStorage.getItem("currentGarageMaxPage"),
  );
  const maxWinnersPageNumber: number = Number(
    localStorage.getItem("currentWinnersMaxPage"),
  );
  if (currentPageType === "Garage") {
    if (currentGaragePageNumber < maxGaragePageNumber) {
      localStorage.setItem(
        "currentGaragePage",
        `${currentGaragePageNumber + 1}`,
      );
      resetButtonsAndChangeGarageCars();
    }
  } else if (currentPageType === "Winners" && currentWinnersPageNumber < maxWinnersPageNumber) {
      localStorage.setItem(
        "currentWinnersPage",
        `${currentWinnersPageNumber + 1}`,
      );
      buildWinnersPage();
    }

  checkPaginationButtonsStatus();
}

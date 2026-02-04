import { getImagesByQuery } from "./pixabay-api";
import { initRender } from "./render-functions";
import Pagination from "./pagination";

const pagination = new Pagination();
let query: string = "";

// Типізуємо через generic для querySelector
const searchForm = document.querySelector<HTMLFormElement>(".form");
const loadMoreButton = document.querySelector<HTMLButtonElement>(".load-more");
const gallery = document.querySelector<HTMLElement>(".gallery");
const loader = document.querySelector<HTMLElement>(".loader");

if (!searchForm || !loadMoreButton || !gallery || !loader) {
  throw new Error("Missing essential DOM elements");
}

const ui = initRender({ gallery, loader, loadMoreButton });

searchForm.addEventListener("submit", onFormSubmit);
loadMoreButton.addEventListener("click", onLoadMoreClick);

async function onFormSubmit(event: SubmitEvent): Promise<void> {
  event.preventDefault();
  const form = event.currentTarget as HTMLFormElement;
  const formData = new FormData(form);
  query = (formData.get("search-text") as string).trim();

  if (query === "") {
    ui.showToast("Please enter a search query.");
    return;
  }

  pagination.reset();
  ui.clearGallery();
  ui.hideLoadMoreButton();
  await fetchAndRender();
  form.reset();
}

async function onLoadMoreClick(): Promise<void> {
  pagination.next();
  await fetchAndRender();
}

async function fetchAndRender(): Promise<void> {
  const isInitial = pagination.current === 1;
  try {
    ui.showLoader();
    ui.hideLoadMoreButton();

    const data = await getImagesByQuery(query, pagination.current);

    if (isInitial && data.hits.length === 0) {
      ui.showToast("There are no images matching your search query. Try again!");
      return;
    }

    ui.createGallery(data.hits);

    if (pagination.isEnd(data.totalHits)) {
      ui.hideLoadMoreButton();
      ui.showToast("You've reached the end of search results.");
    } else {
      ui.showLoadMoreButton();
    }
  } catch (error) {
    ui.showToast("An error occurred while fetching images. Try again.");
  } finally {
    ui.hideLoader();
  }
}
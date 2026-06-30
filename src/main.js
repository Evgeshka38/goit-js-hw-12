import { VALUE_PERPAGE } from './js/constants';
import { getImagesByQuery } from './js/pixabay-api';
import { refs } from './js/refs';
import {
  allUpdateGallery,
  clearImageList,
  createGallery,
  hideLoader,
  hideLoadMoreButton,
  showLoader,
  showLoadMoreButton,
  showNotFound,
} from './js/render-functions';
let page = 1;
let currentQuery = '';
let total = 0;
refs.formSearch.addEventListener('submit', hendleSearchForm);
refs.loadeMore.addEventListener('click', hendleLoadeMore);

async function hendleSearchForm(event) {
  event.preventDefault();

  currentQuery = event.target.elements.searchText.value.trim();

  if (currentQuery === '') {
    showNotFound('Please enter search query');
    return;
  }

  page = 1;

  hideLoadMoreButton();
  showLoader();
  clearImageList();

  try {
    const response = await getImagesByQuery(currentQuery, page);

    total = response.totalHits;

    if (response.hits.length > 0) {
      allUpdateGallery(response.hits);

      if (total > VALUE_PERPAGE) {
        showLoadMoreButton();
      } else {
        hideLoadMoreButton();
      }
    } else {
      hideLoadMoreButton();

      showNotFound(
        'Sorry, there are no images matching <br> your search query. Please try again!'
      );
    }
  } catch (error) {
    console.log(error);
    showNotFound('Error images get by search');
  } finally {
    hideLoader();
  }

  refs.formSearch.reset();
}

export async function hendleLoadeMore() {
  hideLoadMoreButton();
  try {
    page += 1;

    showLoader();

    const response = await getImagesByQuery(currentQuery, page);

    createGallery(response.hits);

    checkVisbilityLoadMore(page, total);

    const oneCard = document.querySelector('.gallery-item');

    if (oneCard) {
      const oneCardHeight = oneCard.getBoundingClientRect().height;

      window.scrollBy({
        top: oneCardHeight * 2,
        behavior: 'smooth',
      });
    }
  } catch (error) {
    console.log(error);
    showNotFound(
      'We are sorry, but you have reached the end of search results.'
    );
  } finally {
    hideLoader();
  }
}

function checkVisbilityLoadMore(page, total) {
  const totalPages = Math.ceil(total / VALUE_PERPAGE);

  if (page >= totalPages) {
    hideLoadMoreButton();
    showNotFound(
      'We are sorry, but you have reached the end of search results.'
    );
  } else {
    showLoadMoreButton();
  }
}

import axios from 'axios';
import { API_BASE_Url, VALUE_PERPAGE } from './constants';
axios.defaults.baseURL = API_BASE_Url;

export async function getImagesByQuery(query, page = 1) {
  const response = await axios.get('', {
    params: {
      key: '56469569-b64a9d05da2a53595ebe37b4e',
      q: query,
      image_type: 'photo',
      orientation: 'horizontal',
      safesearch: true,
      per_page: VALUE_PERPAGE,
      page,
    },
  });
  return response.data;
}

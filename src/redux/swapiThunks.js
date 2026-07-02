import { fetchStart, fetchSuccess, fetchError } from './slices/swapiSlice';

const API_URL = 'https://swapi.py4e.com/api/';

export const getSwapiInfo = (category, id) => async (dispatch) => {
  dispatch(fetchStart());

  try {
    const response = await fetch(`${API_URL}${category}/${id}`);

    if (!response.ok) {
      throw new Error('Помилка запиту');
    }

    const data = await response.json();

    dispatch(fetchSuccess(data));
  } catch (error) {
    dispatch(fetchError(error.message));
  }
};
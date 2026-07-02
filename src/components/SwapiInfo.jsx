import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getSwapiInfo } from '../redux/swapiThunks';

const SwapiInfo = () => {
  const [category, setCategory] = useState('people');
  const [id, setId] = useState('1');

  const dispatch = useDispatch();

  const { data, loading, error } = useSelector((state) => state.swapi);

  const handleGetInfo = () => {
    dispatch(getSwapiInfo(category, id));
  };

  return (
    <div className="swapi-container">
      <h1>SWAPI</h1>

      <div className="swapi-input">
        <span className="api-url">https://swapi.py4e.com/api/</span>

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="people">people</option>
          <option value="planets">planets</option>
          <option value="films">films</option>
          <option value="species">species</option>
          <option value="vehicles">vehicles</option>
          <option value="starships">starships</option>
        </select>

        <input
          type="number"
          value={id}
          min="1"
          onChange={(e) => setId(e.target.value)}
        />

        <button onClick={handleGetInfo}>Get info</button>
      </div>

      <div className="result">
        {loading && <p>Loading...</p>}

        {error && <p className="error">{error}</p>}

        {data && (
          <>
            <div className="tags">
              <span>{category}</span>
              <span>{id}</span>
            </div>

            <pre>{JSON.stringify(data, null, 2)}</pre>
          </>
        )}
      </div>
    </div>
  );
};

export default SwapiInfo;
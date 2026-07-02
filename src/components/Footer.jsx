import { useDispatch } from 'react-redux';
import { clearData } from '../redux/slices/swapiSlice';

const Footer = () => {
  const dispatch = useDispatch();

  const handleClear = () => {
    dispatch(clearData());
  };

  return (
    <footer className="footer">
      <button className="clear-btn" onClick={handleClear}>
        Clear
      </button>
    </footer>
  );
};

export default Footer;
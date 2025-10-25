import { Link } from 'react-router-dom';
import './AreaCard.css';

// Map area names to ISO 2-letter country codes for flagcdn.com
const countryCodes = {
  'American': 'us',
  'British': 'gb',
  'Canadian': 'ca',
  'Chinese': 'cn',
  'Croatian': 'hr',
  'Dutch': 'nl',
  'Egyptian': 'eg',
  'Filipino': 'ph',
  'French': 'fr',
  'Greek': 'gr',
  'Indian': 'in',
  'Irish': 'ie',
  'Italian': 'it',
  'Jamaican': 'jm',
  'Japanese': 'jp',
  'Kenyan': 'ke',
  'Malaysian': 'my',
  'Mexican': 'mx',
  'Moroccan': 'ma',
  'Polish': 'pl',
  'Portuguese': 'pt',
  'Russian': 'ru',
  'Spanish': 'es',
  'Thai': 'th',
  'Tunisian': 'tn',
  'Turkish': 'tr',
  'Vietnamese': 'vn',
  'Brazilian': 'br',
  'Argentinian': 'ar',
  'Hungarian': 'hu',
  'Lebanese': 'lb',
  'Syrian': 'sy',
  'Saudi Arabian': 'sa',
  'South African': 'za',
  'Ukrainian': 'ua',
  'Uruguayan': 'uy',
  'Unknown': '',
  // Add more as needed
};

const fallbackFlag = 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Flag_of_the_United_Nations_%28simple%29.svg/1200px-Flag_of_the_United_Nations_%28simple%29.svg.png';

export default function AreaCard ({ strArea }) {
  const code = countryCodes[strArea];
  const url = code
    ? `https://flagcdn.com/w160/${code}.png`
    : fallbackFlag;

  return (
    <li className='area-card'>
      <Link to={`/area/${strArea}`}>
        <img src={url} alt={strArea} onError={e => { e.target.onerror = null; e.target.src = fallbackFlag; }} />
      </Link>
    </li>
  );
}
import { Link, useNavigate } from 'react-router-dom';
import './MealInfo.css';
import { motion } from 'framer-motion';
import { FaChevronLeft, FaHeart, FaRegHeart, FaFlag, FaUtensils, FaGlobe, FaListUl, FaPlayCircle, FaHatCowboy, FaFire, FaClock, FaCheckCircle } from 'react-icons/fa';

const countryCodes = {
  'USA': 'us',
  'American': 'us',
  'UK': 'gb',
  'British': 'gb',
  'Canada': 'ca',
  'French': 'fr',
  'France': 'fr',
  'Italian': 'it',
  'Italy': 'it',
  'Spanish': 'es',
  'Spain': 'es',
  'Chinese': 'cn',
  'China': 'cn',
  'Japanese': 'jp',
  'Japan': 'jp',
  'Indian': 'in',
  'India': 'in',
  'Thai': 'th',
  'Thailand': 'th',
  'Greek': 'gr',
  'Greece': 'gr',
  'Turkish': 'tr',
  'Turkey': 'tr',
  'Moroccan': 'ma',
  'Morocco': 'ma',
  'Jamaican': 'jm',
  'Jamaica': 'jm',
  'Mexican': 'mx',
  'Mexico': 'mx',
  'Vietnamese': 'vn',
  'Vietnam': 'vn',
  'Russian': 'ru',
  'Russia': 'ru',
  'German': 'de',
  'Germany': 'de',
  'Dutch': 'nl',
  'Netherlands': 'nl',
  'Malaysian': 'my',
  'Malaysia': 'my',
  'Filipino': 'ph',
  'Philippines': 'ph',
  'Portuguese': 'pt',
  'Portugal': 'pt',
  'Irish': 'ie',
  'Ireland': 'ie',
  'Egyptian': 'eg',
  'Egypt': 'eg',
  'Tunisian': 'tn',
  'Tunisia': 'tn',
  'Croatian': 'hr',
  'Croatia': 'hr',
  'Norwegian': 'no',
  'Norway': 'no',
  'Swedish': 'se',
  'Sweden': 'se',
  'Danish': 'dk',
  'Denmark': 'dk',
  'Finnish': 'fi',
  'Finland': 'fi',
  'Polish': 'pl',
  'Poland': 'pl',
  'Brazilian': 'br',
  'Brazil': 'br',
  'Argentinian': 'ar',
  'Argentina': 'ar',
  'Australian': 'au',
  'Australia': 'au',
  'Kenyan': 'ke',
  'Kenya': 'ke',
  'South African': 'za',
  'South Africa': 'za',
  'Korean': 'kr',
  'Korea': 'kr',
  'Hungarian': 'hu',
  'Hungary': 'hu',
  'Saudi Arabian': 'sa',
  'Saudi Arabia': 'sa',
  'Lebanese': 'lb',
  'Lebanon': 'lb',
  'Syrian': 'sy',
  'Syria': 'sy',
  'Israeli': 'il',
  'Israel': 'il',
  'Swiss': 'ch',
  'Switzerland': 'ch',
  'Austrian': 'at',
  'Austria': 'at',
  'Belgian': 'be',
  'Belgium': 'be',
  'Chilean': 'cl',
  'Chile': 'cl',
  'Colombian': 'co',
  'Colombia': 'co',
  'Peruvian': 'pe',
  'Peru': 'pe',
  'Venezuelan': 've',
  'Venezuela': 've',
  'Cuban': 'cu',
  'Cuba': 'cu',
  'Dominican': 'do',
  'Dominican Republic': 'do',
  'Ecuadorian': 'ec',
  'Ecuador': 'ec',
  'Guatemalan': 'gt',
  'Guatemala': 'gt',
  'Honduran': 'hn',
  'Honduras': 'hn',
  'Nicaraguan': 'ni',
  'Nicaragua': 'ni',
  'Panamanian': 'pa',
  'Panama': 'pa',
  'Paraguayan': 'py',
  'Paraguay': 'py',
  'Uruguayan': 'uy',
  'Uruguay': 'uy',
  // Add more as needed
};

const bgVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 1 } }
};

export default function MealInfo (props) {
  const { favs = [], toggleFav, ...restOfProps } = props;
  const url = `https://www.themealdb.com/images/icons/flags/big/32/${countryCodes[props.strArea]}.png`;
  const id = props.idMeal || props.id;
  const isFav = favs.includes(id);
  const navigate = useNavigate();
  const ingredients = [];

  let i = 1;
  while (props[`strIngredient${i}`]) {
    ingredients.push(props[`strMeasure${i}`] + ' ' + props[`strIngredient${i}`]);
    i++;
  }

  function handleClick() {
    if (toggleFav) toggleFav(id);
  }

  // Use new fields if available, fallback to old
  const title = props.strMeal || props.name;
  const img = props.strMealThumb || props.image || "https://via.placeholder.com/400x300?text=No+Image";
  const instructions = props.instructions || props.strInstructions;
  let youtube = props.youtube || props.strYoutube;

  // Convert any YouTube URL to embed format
  function getEmbedUrl(url) {
    if (!url) return null;
    if (url.includes('embed/')) return url;
    const match = url.match(/(?:youtu.be\/|youtube.com\/(?:watch\?v=|embed\/|v\/|shorts\/))([\w-]{11})/);
    if (match && match[1]) {
      return `https://www.youtube.com/embed/${match[1]}`;
    }
    return null;
  }

  let embedUrl = getEmbedUrl(youtube);

  // Split instructions into steps (points)
  const steps = instructions ? instructions.split(/\r?\n|\.\s+/).filter(Boolean) : [];

  // Chef characters for different step types
  const chefCharacters = ['👨‍🍳', '👩‍🍳', '🧑‍🍳', '👨‍🍳', '👩‍🍳'];
  const stepIcons = [FaHatCowboy, FaFire, FaClock, FaCheckCircle, FaUtensils];

  return (
    <motion.section
      className="meal-info-best"
      initial="initial"
      animate="animate"
      variants={bgVariants}
      style={{
        background: 'linear-gradient(135deg, #fff7f0 0%, #fbeee6 100%)',
        borderRadius: '32px',
        boxShadow: '0 8px 32px rgba(255, 112, 67, 0.10)',
        padding: '2.5rem 2rem',
        position: 'relative',
        overflow: 'hidden',
        margin: '2rem auto',
        maxWidth: 1050,
        minHeight: 600,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      {/* Animated floating food icons background */}
      <motion.div
        className="bg-float-icons"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 0.12, y: 0 }}
        transition={{ duration: 1.2, delay: 0.2 }}
        style={{
          position: 'absolute',
          top: 0, left: 0, width: '100%', height: '100%',
          pointerEvents: 'none',
          zIndex: 0,
          fontSize: '7rem',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          opacity: 0.12,
        }}
      >
        <span role="img" aria-label="utensils">🍴</span>
        <span role="img" aria-label="chef">👨‍🍳</span>
        <span role="img" aria-label="bowl">🥣</span>
        <span role="img" aria-label="salad">🥗</span>
      </motion.div>

      {/* Back Button */}
      <motion.button
        className="back-btn"
        onClick={() => navigate(-1)}
        whileHover={{ scale: 1.15, x: -6 }}
        whileTap={{ scale: 0.95 }}
        style={{
          position: 'absolute',
          top: 24,
          left: 32,
          zIndex: 2,
          background: 'rgba(255,255,255,0.85)',
          borderRadius: 12,
          boxShadow: '0 2px 8px rgba(255,112,67,0.08)',
          border: 'none',
          padding: '0.6rem 1.1rem',
          fontSize: '1.2rem',
          color: '#e64a19',
          display: 'flex', alignItems: 'center', gap: 8,
          cursor: 'pointer',
        }}
        title="Back"
      >
        <FaChevronLeft /> Back
      </motion.button>

      {/* Recipe Image & Favorite Button */}
      <motion.div
        className="meal-img-container"
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.1, type: 'spring', stiffness: 60 }}
        whileHover={{ scale: 1.04 }}
        style={{
          boxShadow: '0 8px 32px rgba(255, 112, 67, 0.13)',
          borderRadius: 24,
          overflow: 'hidden',
          background: '#fff',
          marginBottom: 24,
          position: 'relative',
          width: 'min(100%, 440px)',
        }}
      >
        <img src={img} alt={title} style={{ width: '100%', borderRadius: 24 }} />
        <motion.button
          className="fav-btn"
          onClick={handleClick}
          whileHover={{ scale: 1.18, rotate: -10, boxShadow: '0 0 0 8px #ffe0d1' }}
          whileTap={{ scale: 0.95 }}
          style={{
            position: 'absolute',
            top: 18,
            right: 18,
            zIndex: 2,
            background: 'rgba(255,255,255,0.95)',
            borderRadius: 16,
            boxShadow: '0 2px 8px rgba(255,112,67,0.10)',
            border: 'none',
            padding: '0.5rem 0.7rem',
            fontSize: '1.7rem',
            color: isFav ? '#e64a19' : '#bbb',
            cursor: 'pointer',
            display: 'flex', alignItems: 'center',
          }}
          title={isFav ? 'Remove from favorites' : 'Add to favorites'}
        >
          {isFav ? <FaHeart /> : <FaRegHeart />}
        </motion.button>
      </motion.div>

      {/* Title & Meta Info */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        style={{
          fontSize: '2.7rem', fontWeight: 900,
          background: 'linear-gradient(90deg, #ff7043, #e64a19)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          marginBottom: 8, textAlign: 'center', letterSpacing: 1.2,
        }}
      >
        {title}
      </motion.h1>
      <motion.div
        className="meta-info-row"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.5 }}
        style={{
          display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24, marginBottom: 18,
        }}
      >
        <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 600, fontSize: '1.1rem' }}><FaUtensils /> {props.strCategory}</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 600, fontSize: '1.1rem' }}>
          <FaFlag /> {props.strArea} 
          <img 
            src={url} 
            alt={props.strArea} 
            style={{ 
              width: 28, 
              height: 18, 
              borderRadius: 4, 
              marginLeft: 4, 
              boxShadow: '0 1px 4px rgba(255,112,67,0.10)',
              border: '1px solid rgba(255,112,67,0.2)'
            }} 
          />
        </span>
        {props.tags && <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 600, fontSize: '1.1rem' }}><FaListUl /> {props.tags}</span>}
      </motion.div>

      {/* Ingredients Card */}
      <motion.div
        className="glass-card ingredients-card"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6, type: 'spring', stiffness: 60 }}
        style={{
          background: 'rgba(255,255,255,0.85)',
          borderRadius: 18,
          boxShadow: '0 4px 24px rgba(255,112,67,0.10)',
          padding: '1.2rem 1.5rem',
          margin: '0 auto 18px',
          maxWidth: 500,
          width: '100%',
        }}
      >
        <h3 style={{ fontWeight: 700, fontSize: '1.15rem', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 8 }}><FaListUl /> Ingredients</h3>
        <ul style={{ margin: 0, paddingLeft: 18 }}>
          {ingredients.map((item, idx) => (
            <motion.li key={idx} initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.1 + idx * 0.04 }} style={{ marginBottom: 6, fontSize: '1.05rem', lineHeight: 1.5 }}>{item}</motion.li>
          ))}
        </ul>
      </motion.div>

      {/* Instructions Steps with Interactive Characters */}
      <motion.div
        className="glass-card instructions-card"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6, type: 'spring', stiffness: 60 }}
        style={{
          background: 'rgba(255,255,255,0.85)',
          borderRadius: 18,
          boxShadow: '0 4px 24px rgba(255,112,67,0.10)',
          padding: '1.2rem 1.5rem',
          margin: '0 auto 18px',
          maxWidth: 600,
          width: '100%',
        }}
      >
        <h3 style={{ fontWeight: 700, fontSize: '1.15rem', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
          <FaPlayCircle /> Cooking Instructions
        </h3>
        {steps.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {steps.map((step, idx) => {
              const StepIcon = stepIcons[idx % stepIcons.length];
              const isPreparationStep = step.toLowerCase().includes('preheat') || step.toLowerCase().includes('prepare') || step.toLowerCase().includes('chop') || step.toLowerCase().includes('cut');
              const isCookingStep = step.toLowerCase().includes('cook') || step.toLowerCase().includes('fry') || step.toLowerCase().includes('bake') || step.toLowerCase().includes('boil') || step.toLowerCase().includes('simmer');
              const isFinalStep = step.toLowerCase().includes('serve') || step.toLowerCase().includes('garnish') || step.toLowerCase().includes('plate');
              
              return (
                <motion.div
                  key={idx}
                  initial={{ x: 30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.6 + idx * 0.05, duration: 0.4 }}
                  whileHover={{ scale: 1.02, x: 5 }}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 12,
                    padding: '1rem',
                    borderRadius: 12,
                    background: isPreparationStep 
                      ? 'linear-gradient(135deg, rgba(255, 193, 7, 0.1) 0%, rgba(255, 193, 7, 0.05) 100%)'
                      : isCookingStep
                      ? 'linear-gradient(135deg, rgba(255, 112, 67, 0.1) 0%, rgba(255, 112, 67, 0.05) 100%)'
                      : isFinalStep
                      ? 'linear-gradient(135deg, rgba(76, 175, 80, 0.1) 0%, rgba(76, 175, 80, 0.05) 100%)'
                      : 'linear-gradient(135deg, rgba(255, 112, 67, 0.07) 0%, rgba(255, 112, 67, 0.03) 100%)',
                    border: `2px solid ${
                      isPreparationStep ? 'rgba(255, 193, 7, 0.3)' 
                      : isCookingStep ? 'rgba(255, 112, 67, 0.3)' 
                      : isFinalStep ? 'rgba(76, 175, 80, 0.3)' 
                      : 'rgba(255, 112, 67, 0.2)'
                    }`,
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  {/* Chef Character */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    style={{
                      fontSize: '2rem',
                      minWidth: '3rem',
                      textAlign: 'center',
                      padding: '0.5rem',
                      borderRadius: '50%',
                      background: 'rgba(255, 255, 255, 0.8)',
                      boxShadow: '0 2px 8px rgba(255,112,67,0.15)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {chefCharacters[idx % chefCharacters.length]}
                  </motion.div>
                  
                  {/* Step Content */}
                  <div style={{ flex: 1 }}>
                    <div style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: 8, 
                      marginBottom: 6,
                      fontSize: '0.9rem',
                      fontWeight: 600,
                      color: isPreparationStep ? '#f57c00' : isCookingStep ? '#e64a19' : isFinalStep ? '#388e3c' : '#ff7043'
                    }}>
                      <StepIcon />
                      {isPreparationStep ? 'Preparation Step' : isCookingStep ? 'Cooking Step' : isFinalStep ? 'Final Step' : 'Instruction Step'}
                    </div>
                    <p style={{ 
                      margin: 0, 
                      fontSize: '1.08rem', 
                      lineHeight: 1.7,
                      color: '#2c3e50'
                    }}>
                      {step}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <p>No instructions available for this dish.</p>
        )}
      </motion.div>

      {/* Video Section */}
      <motion.div
        className="glass-card video-card"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.6, type: 'spring', stiffness: 60 }}
        style={{
          background: 'rgba(255,255,255,0.92)',
          borderRadius: 18,
          boxShadow: '0 4px 24px rgba(255,112,67,0.10)',
          padding: '1.2rem 1.5rem',
          margin: '0 auto 18px',
          maxWidth: 700,
          width: '100%',
          display: 'flex', flexDirection: 'column', alignItems: 'center',
        }}
      >
        <h3 style={{ fontWeight: 700, fontSize: '1.15rem', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 8 }}><FaPlayCircle /> Recipe Video</h3>
        <div style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
          {embedUrl ? (
            <motion.iframe
              width="600"
              height="340"
              src={embedUrl}
              title="YouTube recipe video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              style={{ borderRadius: 16, boxShadow: '0 4px 24px rgba(255,112,67,0.13)' }}
            />
          ) : (
            <p>No video available for this dish.</p>
          )}
        </div>
      </motion.div>
    </motion.section>
  );
}
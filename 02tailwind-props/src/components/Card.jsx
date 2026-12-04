import './Card.css'

function Card({username,title, subtitle, brand, buttonText, onButtonClick}) {
  
  return (
    <div className="uiverse-card">
      <p className="uiverse-heading">
        Popular this month
      </p>
      <p>{subtitle}</p>
      <p>{brand}</p>

      <button
      className='card-button'
      onClick={onButtonClick}
      >
        {buttonText}

      </button>
    </div>
  )
}

export default Card
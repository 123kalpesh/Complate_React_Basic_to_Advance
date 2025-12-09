import profil from './assets/kalpeshpic.jpg';
//here understand about the importing css and images adding 
function Card() {
    return (
        <div className="card">
        <img src={profil} alt="Card Image" />
        <h2 className='card-title'>Card Title</h2>
        <p className='card-discription'>This is a simple card component.</p>
        </div>
    );
    }
    export default Card;
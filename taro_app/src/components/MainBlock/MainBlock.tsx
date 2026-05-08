import './MainBlock.css'
import Header from '../Header/Header'
import HeroTitle from '../HeroTitle/HeroTitle'
import KartaDnya from '../Cards/Card'

function MainBlock() {
  return (
    <>
      <div className="video-container">
        <video autoPlay loop muted playsInline>
          <source src="./video/space.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="overlay"></div>
      <Header />
      <HeroTitle />
      <KartaDnya />
    </>
  )
}

export default MainBlock
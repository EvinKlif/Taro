import './MainPage.css'
import MainBlock from '../MainBlock/MainBlock';
import About from '../About/About';
import News from '../News/News';
import Support from '../Support/Support';
import Footer from '../Footer/Footer';
function MainPage() {
  return (
    <>
    <MainBlock />
    <News />
    <About />
    <Support />
    <Footer />
    </>
  )
}

export default MainPage
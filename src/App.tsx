import Carousel from "./Components/Carousel";

const App = () => {
  return (
    <div style={{ height: "600px", position: "relative" }}>
  <Carousel
    baseWidth={300}
    autoplay={true}
    autoplayDelay={3000}
    pauseOnHover={true}
    loop={true}
    round={false}
  />
</div>
  )
}

export default App

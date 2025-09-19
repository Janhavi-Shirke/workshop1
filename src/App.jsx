
import Header from "./components/Header"
import Slider from "./components/Slider"
import Footer from "./components/Footer"
import Product from "./components/Product"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import About from "./Pages/About";
import Service from "./Pages/Service";
import Contact from "./Pages/Contact";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import PageNotFound from "./components/PageNotFound";

function App() {
  return (
    <>
      <Router>
        <div className="container-fluid">
        {/* Header */}
        <div className="row mb-1">
          <div className="col-12">
            <Header />
          </div>
        </div>

        <Routes>
          <Route path="/"element={
            <>
            {/* Slider */}
        <div className="row">
          <div className="col-12">
            <Slider />
          </div>
        </div>

        {/* Products */}
        <div className="container mt-5">
          <div className="row mb-2">
            <div className="col-sm-6 col-md-4 col-lg-3">
              <Product 
                imgSrc="/img/card1.png"
                title="Featured Packages "
                text=" Explore ready-to-go event packages with everything included to make your celebration effortless and memorable."
                btnText="Explore"
                />
            </div>
            <div className="col-sm-6 col-md-4 col-lg-3">
              <Product
                 imgSrc="/img/card2.png"
                 title="Top Venues"
                 text=" Discover our handpicked beautiful and stunning venues that perfectly match your event style and create lasting memories."
                 btnText="Explore"
                     />
            </div>
            <div className="col-sm-6 col-md-4 col-lg-3">
             <Product
                 imgSrc="/img/card3.png"
                 title="Entertainment & Activities "
                 text=" Book exciting entertainment and activities to keep your guests engaged and make your event unforgettable."
                 btnText="Explore" />
          </div>
            <div className="col-sm-6 col-md-4 col-lg-3">
              <Product 
                imgSrc="/img/card4.png"
                 title=" Seasonal Offers"
                 text="Enjoy amazing exclusive limited-time special seasonal deals and discounts to celebrate in style without overspending."
                  btnText="Explore" />
            </div>
          </div>
        </div>
          </>
          }
    
        ></Route>
          <Route path="/about" element={<About/>}></Route>
          <Route path="/service" element={<Service/>}></Route>
          <Route path="/contact" element={<Contact/>}></Route>
          <Route path="/login" element={<Login />}></Route>
          <Route path="/register" element={<Register />}></Route>
          <Route path="*" element={<PageNotFound />}></Route>


        </Routes>

    
          {/* Footer */}

        <div className="row">
          <div className="col-12">
            <Footer />
          </div>
        </div>
      </div>
    
      </Router>

    </>
  );
}

export default App

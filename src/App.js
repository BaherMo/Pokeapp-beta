
import './App.css';
import TopNavBar from "./TopNavBar";
import Header from "./Header";
import ShippingBanner from "./ShippingBanner";
import Footer from "./Footer";
import ProductDetails from "./ProductDetails";

function App() {
  return (
    <div className="App">
      <TopNavBar />
      <Header />
      <ShippingBanner />
      {/* PRODUCT DETAILS CONTAINER */}
      <ProductDetails />
      {/* PRODUCT DETAILS CONTAINER */}
      <Footer />
    </div>
  );
}

export default App;



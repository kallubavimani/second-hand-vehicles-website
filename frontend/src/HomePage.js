import { useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { CartContext } from './context/CartContext'; // ✅ import context
import './App.css';

function HomePage() {
  const navigate = useNavigate();
  const { addToCart, bookNow } = useContext(CartContext); // ✅ extract functions

  return (
    <div>cd 

      {/* Hero Section */}
<div className="container-fluid hero-gradient text-white py-5 position-relative">
  <div className="hero-overlay"></div> {/* RGBA Overlay Layer */}

  <div className="row align-items-center position-relative">
    <div className="col-md-6 text-center text-md-start px-5">
      <h1 className="display-4 fw-bold">WELCOME TO ONLINE SHOP</h1>
      <h2 className="text-primary fw-bold">
        BEST WAY TO FIND YOUR <span className="text-info">JOURNEY</span>
      </h2>
      <p className="mt-3">
        Find your dream vehicle today with our wide selection of reliable cars, bikes, and lorries.
      </p>
      <div className="mt-4">
        <button className="btn btn-primary me-3" onClick={() => navigate('/about')}>About More</button>
        <button className="btn btn-outline-light" onClick={() => navigate('/learn')}>Learn More</button>
      </div>
    </div>
    <div className="col-md-6 text-center">
      
    </div>
  </div>
</div>


      {/* Category Carousel */}
      <div className="container text-center my-5">
  <h2 className="mb-4 category-title">Shop by Category</h2>


        <div id="categoryCarousel" className="carousel slide" data-bs-ride="carousel" data-bs-interval="3000">
          <div className="carousel-inner">
            {/* Cars */}
            <div className="carousel-item active">
              <div className="d-flex justify-content-center">
                <div
                  className="card mx-2"
                  style={{ width: '100rem', height: '35rem', cursor: 'pointer' }}
                  onClick={() => navigate('/listings?category=Car')}
                >
                  <img
                    src="https://www.toyota.com.au/-/media/toyota/main-site/newsroom/2020/20200108_toyotahybrids.jpg"
                    className="card-img-top"
                    alt="Cars"
                    style={{ height: '70%', objectFit: 'cover' }}
                  />
                  <div className="card-body">
                    <h5 className="card-title">Cars</h5>
                    <p className="card-text">Find high-capacity lorries ideal for transport and commercial use.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bikes */}
            <div className="carousel-item">
              <div className="d-flex justify-content-center">
                <div
                  className="card mx-2"
                  style={{ width: '100rem', height: '35rem', cursor: 'pointer' }}
                  onClick={() => navigate('/listings?category=Bike')}
                >
                  <img
                    src="https://mcn-images.bauersecure.com/wp-images/199276/triumph-speed-400-01.jpg"
                    className="card-img-top"
                    alt="Bikes"
                    style={{ height: '70%', objectFit: 'cover' }}
                  />
                  <div className="card-body">
                    <h5 className="card-title">Bikes</h5>
                    <p className="card-text">Explore our top selection of bikes perfect for daily commuting, long rides, and adventure.</p>

<p>Choose from a wide range of models including sports bikes, cruisers, and scooters.</p>

<p>All bikes are in excellent condition, with verified documents and quality assurance.</p>

                  </div>
                </div>
              </div>
            </div>

            {/* Lorries */}
            <div className="carousel-item">
              <div className="d-flex justify-content-center">
                <div
                  className="card mx-2"
                  style={{ width: '100rem', height: '35rem', cursor: 'pointer' }}
                  onClick={() => navigate('/listings?category=Lorry')}
                >
                  <img
                    src="https://cdndailyexcelsior.b-cdn.net/wp-content/uploads/2023/04/download-18-10.jpg"
                    className="card-img-top"
                    alt="Lorries"
                    style={{ height: '70%', objectFit: 'cover' }}
                  />
                  <div className="card-body">
                    <h5 className="card-title">Lorries</h5>
                    <p className="card-text">
      We offer a wide range of certified second-hand vehicles, from premium cars to reliable bikes and sturdy lorries. 
      Every vehicle listed on our platform goes through strict quality checks to ensure customer satisfaction and safety.
      Join thousands of happy customers who’ve found their perfect ride through us!
    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Carousel Controls */}
          <button className="carousel-control-prev" type="button" data-bs-target="#categoryCarousel" data-bs-slide="prev">
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#categoryCarousel" data-bs-slide="next">
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
          </button>
        </div>
      </div>

      {/* CAR SECTION */}
      <VehicleSection
        title="Popular Cars"
        vehicles={[
          { id: 1, brand: "Toyota Camry", price: "₹15,00,000", image: "https://www.motortrend.com/uploads/2023/07/2024-Toyota-Camry-XSE-Hybrid-front-view-9.jpg" },
          { id: 2, brand: "Mahindra XUV700", price: "₹14,00,000", image: "https://images.carexpert.com.au/resize/3000/-/app/uploads/2023/06/2023-Mahindra-XUV700-overseas-review-85.jpg" },
          { id: 3, brand: "Tata Harrier", price: "₹18,00,000", image: "https://cdni.autocarindia.com/Utils/ImageResizer.ashx?n=http://cdni.autocarindia.com/News/Tata-Harrier-Kaziranga-front-static.jpg&c=0" },
          { id: 4, brand: "Hyundai Creta", price: "₹11,00,000", image: "https://gaadify.com/wp-content/uploads/2024/03/Creta-N-Line-Atlas-White.jpg" },
          { id: 5, brand: "Toyota Innova Hycross", price: "₹22,00,000", image: "https://www.indiacarnews.com/wp-content/uploads/2022/09/Toyota-Innova-Hycross-Zenix.jpg" },
          { id: 6, brand: "Mahindra Scorpio N", price: "₹16,00,000", image: "https://www.autobics.com/wp-content/uploads/2022/05/2023-Mahindra-Scorpio-N-Olive-Green.jpg" },
          { id: 7, brand: "Maruti Dzire", price: "₹7,00,000", image: "https://www.marutisuzuki.com/images/dzire_brand/images/threesixty/red/BluishBlack.webp" },
          { id: 8, brand: "Kia Seltos", price: "₹12,00,000", image: "https://bloximages.chicago2.vip.townnews.com/ourwindsor.ca/content/tncms/assets/v3/editorial/4/98/4982df8d-6539-5fba-8113-cb82c0b5a8c1/63f50a8bd9048.image.jpg" }
        ]}
        navigate={navigate}
        bookNow={bookNow}
        addToCart={addToCart}
      />

      {/* BIKE SECTION */}
      <VehicleSection
        title="Popular Bikes"
        vehicles={[
          { id: 9, brand: "Honda Hness CB350", price: "₹1,90,000", image: "https://cdn1.smartprix.com/rx-iiAd4y43E-w420-h420/honda-hness-cb350-le.jpg" },
          { id: 10, brand: "Royal Enfield Hunter 350", price: "₹1,50,000", image: "https://media.zigcdn.com/media/model/2022/Aug/re-hunter-350-mn-right-side-view_360x240.jpg" },
          { id: 11, brand: "Yamaha R15 V4", price: "₹1,85,000", image: "https://tse1.mm.bing.net/th/id/OIP.qXb3Ow7KHERHDdUeyEgssgHaE7?rs=1&pid=ImgDetMain&o=7&rm=3" },
          { id: 12, brand: "KTM Duke 200", price: "₹1,90,000", image: "https://i.pinimg.com/originals/df/95/cd/df95cd82b66d9d95a506fc631f4fa9c1.jpg" },
          { id: 13, brand: "TVS Apache RTR 160", price: "₹1,30,000", image: "https://imgsgdibzr.gaadibazaar.in/vehicle-images/cf7ea51a-c993-419b-a466-1a63adea5073.png" },
          { id: 14, brand: "Bajaj Pulsar NS200", price: "₹1,48,000", image: "https://www.carandbike.com/_next/image?url=https:%2F%2Fimages.carandbike.com%2Fcms%2Farticles%2F2024%2F4%2F3212530%2FBajaj_Pulsar_N250_m1_be6b47d003.jpg&w=640&q=75" },
          { id: 15, brand: "Hero Xtreme 160R", price: "₹1,20,000", image: "https://motonewsworld.com/wp-content/uploads/2023/06/2024-hero-xtreme-160r-4v-pro-black-right-side.jpg" },
          { id: 16, brand: "Suzuki Gixxer SF", price: "₹1,37,000", image: "https://media.zigcdn.com/media/content/2019/Jul/suzuki_gixxer_sf_12.jpg" }
        ]}
        navigate={navigate}
        bookNow={bookNow}
        addToCart={addToCart}
      />

      {/* LORRY SECTION */}
      <VehicleSection
        title="Popular Lorries"
        vehicles={[
          { id: 17, brand: "Ashok Leyland Dost", price: "₹8,00,000", image: "https://cdn.trucksfloor.com/vehicles/truck/trf/ashok-leyland-bada-dost-i5/ashok-leyland-bada-dost-i5-1.jpg" },
          { id: 18, brand: "Tata 407", price: "₹9,50,000", image: "https://res.cloudinary.com/busdetail/image/fetch/q_30,h_450/l_text:Arial_24_bold:TrucksBuses.com,co_rgb:d81416/https://www.trucksbuses.com/uploads/15892_e11fd14cc0214346a6cda5f767b67356IMG_20221210_121034.jpg" },
          { id: 19, brand: "Mahindra Bolero Pickup", price: "₹9,00,000", image: "https://i.ytimg.com/vi/oIIDpKlJebY/maxresdefault.jpg" },
          { id: 20, brand: "Eicher Pro 2049", price: "₹10,50,000", image: "https://assets.tractorjunction.com/truck-junction/assets/images/truck/pro-2049-1661426664-0.webp" },
          { id: 21, brand: "BharatBenz 1217C", price: "₹18,00,000", image: "https://5.imimg.com/data5/SELLER/Default/2024/4/409699350/VF/WE/CO/219218290/bharatbenz-trucks-tipper-1217c-500x500.png" },
          { id: 22, brand: "Force Kargo King", price: "₹7,50,000", image: "https://images.91wheels.com/assets/b_images/main/models/profile/profile1662811678.jpg?width=480" },
          { id: 23, brand: "Piaggio Ape HT", price: "₹4,00,000", image: "https://5.imimg.com/data5/SELLER/Default/2022/5/YS/DI/CP/105068665/piaggio-ape-xtra-ldx-ht-500x500.png" },
          { id: 24, brand: "Tata Ace Gold", price: "₹5,50,000", image: "https://5.imimg.com/data5/SELLER/Default/2022/5/IC/EP/EQ/152435986/tata-ace-gold-diesel-bs-vi-500x500-png-1000x1000.png" }
        ]}
        navigate={navigate}
        bookNow={bookNow}
        addToCart={addToCart}
      />

      {/* Footer */}
      <footer className="bg-dark text-white text-center py-3">
        <div className="container my-5">
          <h2 className="text-center mb-4">About Us</h2>
          <p className="text-center">
            We offer the best selection of used vehicles at affordable prices. Trusted by thousands of customers.
          </p>
        </div>

        <div className="container my-5">
          <h2 className="text-center mb-4">Contact Us</h2>
          <p className="text-center">Email: contact@vehicleshop.com | Phone: +91 9876543210</p>
        </div>

        <p>&copy; 2025 VehicleShop. All rights reserved.</p>
      </footer>
    </div>
  );
}

// ✅ Reusable section component
function VehicleSection({ title, vehicles, navigate, bookNow, addToCart }) {
  return (
    <div className="container my-5">
      <h2 className="text-center mb-4 vehicle-section-title">{title}</h2>
      <div className="row">
        {vehicles.map(vehicle => (
          <div className="col-md-3 mb-4" key={vehicle.id}>
            <div className="card shadow-sm" onClick={() => navigate(`/vehicles/${vehicle.id}`)}>
              <img src={vehicle.image} className="card-img-top" alt={vehicle.brand} />
              <div className="card-body text-center">
                <h5 className="card-title">Brand: {vehicle.brand}</h5>
                <p className="card-text">Price: {vehicle.price}</p>
                <div className="d-flex justify-content-center gap-2">
                  <button className="btn btn-sm btn-success" onClick={(e) => { e.stopPropagation(); bookNow(vehicle); }}>Book Now</button>
                  <button className="btn btn-sm btn-outline-primary" onClick={(e) => { e.stopPropagation(); addToCart(vehicle); }}>Add to Cart</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HomePage;

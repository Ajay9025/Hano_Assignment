import './App.css'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import EastIcon from '@mui/icons-material/East';
import { FaInstagram, FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { PiXLogoBold } from "react-icons/pi";

function App() {
  const categories = [
  { img: "/bagtype1.jpg", name: "Fashion" },
  { img: "/bagtype2.jpeg", name: "Shoes" },
  { img: "/bagtype3.jpg", name: "Boots" },
  { img: "/bagtype4.jpeg", name: "Women Shoes" },
  { img: "/bagtype5.jpeg", name: "Heels" },
];
  return (
    <>
      <div>
        <div className='freedeleveries'>
          <p>FREE DELIVERIES,FREE RETURNS</p>
        </div>

        <div className="Navdiv">
          <nav className="logo">
            <img src="/Hano.png" alt="logo" />
            <h5 className='navhead'>New</h5>
            <h5>Women</h5>
            <h5>Men</h5>
            <h5>Kids</h5>
            <h5>Luka X HANO</h5>
            <h5>Sports</h5>

            <input type="text" placeholder='SEARCH' className='Searchinput' />
            <p><FavoriteBorderIcon className='hearticon'/></p>
            <p><AddShoppingCartIcon className='hearticon'/></p>
             <p><PersonOutlineIcon className='hearticon'/></p>
          </nav>
        </div>
        <div className="hero-section">
          <div className="left-content">
            <h1 className="title">
              Step Into Style,<br />
              Stride With<br />
              Confidence
            </h1>

            <button className="shop-btn">SHOP NOW</button>
          </div>
          <div className="right-content">
            <img src="/bag.png" className="bag-img" alt="shoe" />
          </div>
        </div>
        <br/>
        <div class="marquee">
          <div class="marquee-content">
            <img src="/coupon.png" alt=""  className='scroll-img'/>
          <img src="/coupon.png" alt=""  className='scroll-img'/>
          </div>
        </div>
        <br />
        <div className='trending'>
          <h5>TRENDING CATEGORIES</h5>
        </div>
        <br />
        <br />


        <div className="category-row">
          {categories.map((cat, i) => (
            <div key={i} className="circle-card">
              <img src={cat.img} alt="" />
            </div>
          ))}
        </div>
        <br />
        <br />
        <br />
        <br />
        <div className='carddiv'>
        <EastIcon  className='Moreicon'/>
        </div>

        <div className="card-container">
          <div className="card">
            <img src="/bagcat1.jpeg" alt="Product" className="card-img" />
            <h3 className="card-title">School Bag</h3>
            <div className="card-footer">
              <span className="price">1,000</span>
              <button className="btn">Buy Now</button>
            </div>
          </div>

          <div className="card">
            <img src="/bagcat2.webp" alt="Product" className="card-img" />
            <h3 className="card-title">College Bag</h3>
            <div className="card-footer">
              <span className="price">2,000</span>
              <button className="btn">Buy Now</button>
            </div>
          </div>

          <div className="card">
            <img src="/bagcat3.jpg" alt="Product" className="card-img" />
            <h3 className="card-title">Office Bag</h3>
            <div className="card-footer">
              <span className="price">3,000</span>
              <button className="btn">Buy Now</button>
            </div>
          </div>
         </div>
         <br />
         <br />


         <div className='bagimageshow'>
         <img src="/bagimageshow.png" alt="" className='bagimageshowsrc' />
         </div>
          
           <br />
        <br />
        <div className='carddiv'>
      
        <EastIcon  className='Moreicon'/>
        </div>
       <p className='Womenp'>Women</p>
        <div className="card-container">
          
          <div className="card">
            <img src="/bagcat1.jpeg" alt="Product" className="card-img" />
            <h3 className="card-title">School Bag</h3>
            <div className="card-footer">
              <span className="price">1,000</span>
              <button className="btn">Buy Now</button>
            </div>
          </div>

          <div className="card">
            <img src="/bagcat2.webp" alt="Product" className="card-img" />
            <h3 className="card-title">College Bag</h3>
            <div className="card-footer">
              <span className="price">2,000</span>
              <button className="btn">Buy Now</button>
            </div>
          </div>

          <div className="card">
            <img src="/bagcat3.jpg" alt="Product" className="card-img" />
            <h3 className="card-title">Office Bag</h3>
            <div className="card-footer">
              <span className="price">3,000</span>
              <button className="btn">Buy Now</button>
            </div>
          </div>
         </div>
         <br />
         <br />
        <div className='carddiv'>
      
        <EastIcon  className='Moreicon'/>
        </div>
       <p className='Womenp'>KIDS</p>
        <div className="card-container">
          
          <div className="card">
            <img src="/bagcat1.jpeg" alt="Product" className="card-img" />
            <h3 className="card-title">School Bag</h3>
            <div className="card-footer">
              <span className="price">1,000</span>
              <button className="btn">Buy Now</button>
            </div>
          </div>

          <div className="card">
            <img src="/bagcat2.webp" alt="Product" className="card-img" />
            <h3 className="card-title">College Bag</h3>
            <div className="card-footer">
              <span className="price">2,000</span>
              <button className="btn">Buy Now</button>
            </div>
          </div>

          <div className="card">
            <img src="/bagcat3.jpg" alt="Product" className="card-img" />
            <h3 className="card-title">Office Bag</h3>
            <div className="card-footer">
              <span className="price">3,000</span>
              <button className="btn">Buy Now</button>
            </div>
          </div>
         </div>
         <br />
         <br />

         
         <div className='bagimageshow'>
         <img src="/bagshow2.png" alt="" className='bagimageshowsrc' />
         </div>


        <footer className="footer">
      <div className="footer-content">

        <div className="footer-section">
          <h3>SUPPORT</h3>
          <p>Contact us</p>
          <p>Promotions & Sale</p>
          <p>Track Order</p>
          <p>Privacy Policy</p>
          <p>Terms & Conditions</p>
          <p>Cookie Settings</p>
        </div>

        <div className="footer-section">
          <h3>FAQs</h3>
          <p>My Account</p>
          <p>Return Policy</p>
          <p>Tech Glossary</p>
          <p>Initiate Return</p>
        </div>

        <div className="footer-section">
          <h3>ABOUT</h3>
          <p>Company</p>
          <p>Corporate News</p>
          <p>Press Center</p>
          <p>Investors</p>
          <p>Sustainability</p>
          <p>Careers</p>
          <p>Store Finder</p>
        </div>

        <div className="footer-social">
          <h3>STAY UP TO DATE</h3>
          <div className="social-icons">
            <FaInstagram />
            <PiXLogoBold />
            <FaFacebookF />
            <FaLinkedinIn />
          </div>
        </div>

      </div>
    </footer>


      </div>
    </>
  )
}

export default App
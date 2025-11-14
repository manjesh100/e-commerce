import {consImage} from "../../../../public/constImage";
import { useEffect} from "react";
import {section} from "../index/section";

import {RootState} from "../../../store/store";
import {fetchProductList} from "../../../store/features/homeSlice";
import { useDispatch, useSelector} from "react-redux";
export default function home() {
const dispatch = useDispatch();
const { prdList, isLoading } = useSelector((state: RootState) => state.productSlice)
function fetchUser() { dispatch(fetchProductList()); }
useEffect(() => { fetchUser();}, []);
//console.log(prdList); 
return (   
     <>  
     
 
<div className="section">
  {/* container */}
  <div className="container">
    {/* row */}
    <div className="row">
      {/* shop */}
       {prdList?.products?.map((data)=>{
        return (     
          <div className="col-md-2 col-sm-2">
          <div className="card shadow-sm">
            
            <div className="card-img-top"> 
              <img src={data.thumbnail || data.images[0]} alt={data.title} className="img-fluid rounded" />
              
            </div>
            <div className="card-body text-center">
              <h5 className="card-title">{data.title}</h5>
              <h6 className="card-subtitle text-muted">{data.brand}</h6>
              <h6 className="card-subtitle text-muted">Price {data.price}</h6>
              <a href="#" className="btn btn-primary mt-3">
                Shop now <i className="fa fa-arrow-circle-right"></i>
              </a>
            </div>
          </div>
        </div>        
      )
        })} 
    </div>
    {/* /row */}
  </div>
  {/* /container */}




</div>
 {/* SECTION */}
 <div className="section">
  {/* container */}
  <div className="container">
    {/* row */}
    <div className="row">
     
      <div className="col-md-12">
        <div className="row">
          <div className="products-tabs">
            {/* tab */}
            <div id="tab1" className="tab-pane active">
              <div className="products-slick" data-nav="#slick-nav-1">
                {/* product */}
                <div className="product">
                   <div className="product-img">
                  <img src={`${consImage.baseURL}${consImage.product01}`}/>                     
                    <div className="product-label">
                      <span className="sale">-30%</span>
                      <span className="new">NEW</span>
                    </div>
                  </div>
                  <div className="product-body">
                    <p className="product-category">Category</p>
                    <h3 className="product-name">
                      <a href="#">product name goes here</a>
                    </h3>
                    <h4 className="product-price">
                      $980.00 <del className="product-old-price">$990.00</del>
                    </h4>
                    <div className="product-rating">
                      <i className="fa fa-star" />
                      <i className="fa fa-star" />
                      <i className="fa fa-star" />
                      <i className="fa fa-star" />
                      <i className="fa fa-star" />
                    </div>
                    
                  </div>
                  <div className="add-to-cart">
                    <button className="add-to-cart-btn">
                      <i className="fa fa-shopping-cart" /> add to cart
                    </button>
                  </div>
                </div>
                {/* /product */}
                {/* product */}
                <div className="product">
                  <div className="product-img">
                  <img src={`${consImage.baseURL}${consImage.product02}`}/>                     
                    <div className="product-label">
                      <span className="new">NEW</span>
                    </div>
                  </div>
                  <div className="product-body">
                    <p className="product-category">Category</p>
                    <h3 className="product-name">
                      <a href="#">product name goes here</a>
                    </h3>
                    <h4 className="product-price">
                      $980.00 <del className="product-old-price">$990.00</del>
                    </h4>
                    <div className="product-rating">
                      <i className="fa fa-star" />
                      <i className="fa fa-star" />
                      <i className="fa fa-star" />
                      <i className="fa fa-star" />
                      <i className="fa fa-star-o" />
                    </div>                    
                  </div>
                  <div className="add-to-cart">
                    <button className="add-to-cart-btn">
                      <i className="fa fa-shopping-cart" /> add to cart
                    </button>
                  </div>
                </div>
                {/* /product */}
                {/* product */}
                <div className="product">
                  <div className="product-img">
                  <img src={`${consImage.baseURL}${consImage.product03}`}/> 
                    
                    <div className="product-label">
                      <span className="sale">-30%</span>
                    </div>
                  </div>
                  <div className="product-body">
                    <p className="product-category">Category</p>
                    <h3 className="product-name">
                      <a href="#">product name goes here</a>
                    </h3>
                    <h4 className="product-price">
                      $980.00 <del className="product-old-price">$990.00</del>
                    </h4>
                    <div className="product-rating"></div>
                    
                  </div>
                  <div className="add-to-cart">
                    <button className="add-to-cart-btn">
                      <i className="fa fa-shopping-cart" /> add to cart
                    </button>
                  </div>
                </div>
                {/* /product */}
                {/* product */}
                <div className="product">
                  <div className="product-img">
                  <img src={`${consImage.baseURL}${consImage.product04}`}/>
                
                  </div>
                  <div className="product-body">
                    <p className="product-category">Category</p>
                    <h3 className="product-name">
                      <a href="#">product name goes here</a>
                    </h3>
                    <h4 className="product-price">
                      $980.00 <del className="product-old-price">$990.00</del>
                    </h4>
                    <div className="product-rating">
                      <i className="fa fa-star" />
                      <i className="fa fa-star" />
                      <i className="fa fa-star" />
                      <i className="fa fa-star" />
                      <i className="fa fa-star" />
                    </div>
                     
                  </div>
                  <div className="add-to-cart">
                    <button className="add-to-cart-btn">
                      <i className="fa fa-shopping-cart" /> add to cart
                    </button>
                  </div>
                </div>
                {/* /product */}
                {/* product */}
                <div className="product">
                  <div className="product-img">
                  <img src={`${consImage.baseURL}${consImage.product05}`}/>
                    
                  </div>
                  <div className="product-body">
                    <p className="product-category">Category</p>
                    <h3 className="product-name">
                      <a href="#">product name goes here</a>
                    </h3>
                    <h4 className="product-price">
                      $980.00 <del className="product-old-price">$990.00</del>
                    </h4>
                    <div className="product-rating">
                      <i className="fa fa-star" />
                      <i className="fa fa-star" />
                      <i className="fa fa-star" />
                      <i className="fa fa-star" />
                      <i className="fa fa-star" />
                    </div>
                    
                  </div>
                  <div className="add-to-cart">
                    <button className="add-to-cart-btn">
                      <i className="fa fa-shopping-cart" /> add to cart
                    </button>
                  </div>
                </div>
                {/* /product */}
              </div>
              <div id="slick-nav-1" className="products-slick-nav" />
            </div>
            {/* /tab */}
          </div>
        </div>
      </div>
      {/* Products tab & slick */}
    </div>
    
  </div>
   
</div>


<>
  {/* HOT DEAL SECTION */}
  <div id="hot-deal"  className="section">
    {/* container */}
    <div className="container">
      {/* row */}
      <div className="row">
      <img src={`${consImage.baseURL}${consImage.hotdeal}`}/> 
        <div className="col-md-12">            
          <div className="hot-deal">
            <ul className="hot-deal-countdown">
              <li>
                <div>
                  <h3>02</h3>
                  <span>Days</span>
                </div>
              </li>
              <li>
                <div>
                  <h3>10</h3>
                  <span>Hours</span>
                </div>
              </li>
              <li>
                <div>
                  <h3>34</h3>
                  <span>Mins</span>
                </div>
              </li>
              <li>
                <div>
                  <h3>60</h3>
                  <span>Secs</span>
                </div>
              </li>
            </ul>
              
            <h2 className="text-uppercase">hot deal this week</h2>
            <p>New Collection Up to 50% OFF</p>
            <a className="primary-btn cta-btn" href="#">
              Shop now
            </a>
          </div>
        </div>
      </div>
      {/* /row */}
    </div>
    {/* /container */}
  </div>
  {/* /HOT DEAL SECTION */}

  <>
  {/* NEWSLETTER */}
  <div id="newsletter" className="section">
    {/* container */}
    <div className="container">
      {/* row */}
      <div className="row">
        <div className="col-md-12">
          <div className="newsletter">
            <p>
              Sign Up for the <strong>NEWSLETTER</strong>
            </p>
            <form>
              <input
                className="input"
                type="email"
                placeholder="Enter Your Email"
              />
              <button className="newsletter-btn">
                <i className="fa fa-envelope" /> Subscribe
              </button>
            </form>
            
          </div>
        </div>
      </div>
      {/* /row */}
    </div>
    {/* /container */}
  </div>
  {/* /NEWSLETTER */}
</>

</>


  
    
    </>
  )
}

import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
// Ensure you use the correct CSS file name if you use the one above
import "./App.css";
import "./elementar/post-6.css";
import "./elementar/post-13.css";
import "./elementar/post-2348.css";
import "./elementar/post.2494.css";
import "./elementar/post-2800.css";
import "./elementar/post-2865.css";

function App() {
  return (
    // Component must return a single element. We wrap the body content.
    <div className="wrapper ovh mm-page mm-slideout" id="mm-20">
      {/* The preloader is typically controlled by state */}
      <div className="preloader" style={{ display: "none" }}></div>
      <div className="body_content_wrapper">
        {/* ======================= Home Banner Style V1 ======================= */}
        <section className="home-banner-style1 p0">
          <div className="home-style1">
            <div className="container">
              <div className="row">
                <div className="col-xl-11 mx-auto">
                  <div className="inner-banner-style1 text-center">
                    <h6 className="hero-sub-title animate-up-1">
                      THE BEST WAY TO
                    </h6>
                    <h2 className="hero-title animate-up-2">
                      Find Your Dream Home
                    </h2>
                    <p className="hero-text fz15 animate-up-3">
                      We’ve more than 745,000 apartments, place &amp; plot.
                    </p>
                    <div className="advance-search-tab mt70 mt30-md mx-auto animate-up-3">
                      <ul
                        className="nav nav-tabs p-0 m-0"
                        id="myTab"
                        role="tablist"
                      >
                        <li className="nav-item" role="presentation">
                          <button
                            className="nav-link active"
                            id="home-tab"
                            data-bs-toggle="tab"
                            data-bs-target="#home"
                            type="button"
                            role="tab"
                            aria-controls="home"
                            aria-selected="true"
                          >
                            Buy
                          </button>
                        </li>
                        <li className="nav-item" role="presentation">
                          <button
                            className="nav-link"
                            id="profile-tab"
                            data-bs-toggle="tab"
                            data-bs-target="#profile"
                            type="button"
                            role="tab"
                            aria-controls="profile"
                            aria-selected="false"
                          >
                            Rent
                          </button>
                        </li>
                        <li className="nav-item" role="presentation">
                          <button
                            className="nav-link"
                            id="contact-tab"
                            data-bs-toggle="tab"
                            data-bs-target="#contact"
                            type="button"
                            role="tab"
                            aria-controls="contact"
                            aria-selected="false"
                          >
                            Sold
                          </button>
                        </li>
                      </ul>
                      <div className="tab-content" id="myTabContent">
                        <div
                          className="tab-pane fade show active"
                          id="home"
                          role="tabpanel"
                          aria-labelledby="home-tab"
                        >
                          <div className="advance-content-style1">
                            <div className="row">
                              <div className="col-md-8 col-lg-9">
                                <div className="advance-search-field position-relative text-start">
                                  <form
                                    action="#"
                                    method="get"
                                    className="form-search position-relative"
                                    acceptcharset="utf-8"
                                  >
                                    <div className="box-search">
                                      <span className="icon flaticon-home-1"></span>
                                      <input
                                        className="form-control bgc-f7 bdrs12"
                                        type="text"
                                        name="search"
                                        placeholder="Enter an address, neighborhood, city, or ZIP code"
                                      />
                                    </div>
                                  </form>
                                </div>
                              </div>
                              <div className="col-md-4 col-lg-3">
                                <div className="d-flex align-items-center justify-content-start justify-content-md-center mt-3 mt-md-0">
                                  <button
                                    className="advance-search-btn"
                                    type="button"
                                    data-bs-toggle="modal"
                                    data-bs-target="#exampleModal"
                                  >
                                    <span className="flaticon-settings"></span>{" "}
                                    Advanced
                                  </button>
                                  <button
                                    className="advance-search-icon ud-btn btn-thm ms-4"
                                    type="button"
                                  >
                                    <span className="flaticon-search"></span>
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div
                          className="tab-pane fade"
                          id="profile"
                          role="tabpanel"
                          aria-labelledby="profile-tab"
                        >
                          <div className="advance-content-style1">
                            <div className="row">
                              <div className="col-md-8 col-lg-9">
                                <div className="advance-search-field position-relative text-start">
                                  <form
                                    action="#"
                                    method="get"
                                    className="form-search position-relative"
                                    acceptcharset="utf-8"
                                  >
                                    <div className="box-search">
                                      <span className="icon flaticon-home-1"></span>
                                      <input
                                        className="form-control bgc-f7 bdrs12"
                                        type="text"
                                        name="search"
                                        placeholder="Enter an address, neighborhood, city, or ZIP code"
                                      />
                                    </div>
                                  </form>
                                </div>
                              </div>
                              <div className="col-md-4 col-lg-3">
                                <div className="d-flex align-items-center justify-content-start justify-content-md-center mt-3 mt-md-0">
                                  <button
                                    className="advance-search-btn"
                                    type="button"
                                    data-bs-toggle="modal"
                                    data-bs-target="#exampleModal"
                                  >
                                    <span className="flaticon-settings"></span>{" "}
                                    Advanced
                                  </button>
                                  <button
                                    className="advance-search-icon ud-btn btn-thm ms-4"
                                    type="button"
                                  >
                                    <span className="flaticon-search"></span>
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div
                          className="tab-pane fade"
                          id="contact"
                          role="tabpanel"
                          aria-labelledby="contact-tab"
                        >
                          <div className="advance-content-style1">
                            <div className="row">
                              <div className="col-md-8 col-lg-9">
                                <div className="advance-search-field position-relative text-start">
                                  <form
                                    action="#"
                                    method="get"
                                    className="form-search position-relative"
                                    acceptcharset="utf-8"
                                  >
                                    <div className="box-search">
                                      <span className="icon flaticon-home-1"></span>
                                      <input
                                        className="form-control bgc-f7 bdrs12"
                                        type="text"
                                        name="search"
                                        placeholder="Enter an address, neighborhood, city, or ZIP code"
                                      />
                                    </div>
                                  </form>
                                </div>
                              </div>
                              <div className="col-md-4 col-lg-3">
                                <div className="d-flex align-items-center justify-content-start justify-content-md-center mt-3 mt-md-0">
                                  <button
                                    className="advance-search-btn"
                                    type="button"
                                    data-bs-toggle="modal"
                                    data-bs-target="#exampleModal"
                                  >
                                    <span className="flaticon-settings"></span>{" "}
                                    Advanced
                                  </button>
                                  <button
                                    className="advance-search-icon ud-btn btn-thm ms-4"
                                    type="button"
                                  >
                                    <span className="flaticon-search"></span>
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <a href="#explore-property">
              <div className="mouse_scroll animate-up-4">
                <img public="/home-1.jpg" alt="" />
              </div>
            </a>
          </div>
        </section>

        {/* ======================= Explore Apartment ======================= */}
        <section id="explore-property" className="pb90 pb30-md">
          <div className="container">
            <div className="row">
              <div className="col-lg-6">
                <div
                  className="main-title wow fadeInUp"
                  data-wow-delay="300ms"
                  style={{
                    visibility: "visible",
                    animationdelay: "300ms",
                    animationname: "fadeInUp",
                  }}
                >
                  <h2 className="title">Explore Apartment Types</h2>
                  <p className="paragraph">
                    Get some Inspirations from 1800+ skills
                  </p>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-lg-12">
                <div
                  className="explore-apartment-slider navi_pagi_top_right slider-5-grid owl-carousel owl-theme wow fadeInUp owl-loaded owl-drag"
                  data-wow-delay="300ms"
                  style={{
                    visibility: "visible",
                    animationdelay: "300ms",
                    animationname: "fadeInUp",
                  }}
                >
                  <div className="owl-stage-outer">
                    <div
                      className="owl-stage"
                      style={{
                        transform: "translate3d(-1483px, 0px, 0px)",
                        transition: "all",
                        width: "5686px",
                      }}
                    >
                      <div
                        className="owl-item cloned"
                        style={{ width: "217.2px", marginright: "30px" }}
                      >
                        <div className="item">
                          <a href="page-property-single-v1.html">
                            <div className="iconbox-style1">
                              <span class="icon flaticon-home">::before</span>
                              <div className="iconbox-content">
                                <h6 className="title">Bungalow</h6>
                                <p className="text mb-0">22 Properties</p>
                              </div>
                            </div>
                          </a>
                        </div>
                      </div>
                      <div
                        className="owl-item cloned"
                        style={{ width: "217.2px", marginright: "30px" }}
                      >
                        <div className="item">
                          <a href="page-property-single-v1.html">
                            <div className="iconbox-style1">
                              <span className="icon flaticon-bird-house"></span>
                              <div className="iconbox-content">
                                <h6 className="title">Loft</h6>
                                <p className="text mb-0">22 Properties</p>
                              </div>
                            </div>
                          </a>
                        </div>
                      </div>
                      <div
                        className="owl-item cloned"
                        style={{ width: "217.2px", marginright: "30px" }}
                      >
                        <div className="item">
                          <a href="page-property-single-v1.html">
                            <div className="iconbox-style1">
                              <span className="icon flaticon-garden"></span>
                              <div className="iconbox-content">
                                <h6 className="title">Villa</h6>
                                <p className="text mb-0">22 Properties</p>
                              </div>
                            </div>
                          </a>
                        </div>
                      </div>
                      <div
                        className="owl-item cloned"
                        style={{ width: "217.2px", marginright: "30px" }}
                      >
                        <div className="item">
                          <a href="page-property-single-v1.html">
                            <div className="iconbox-style1">
                              <span className="icon flaticon-chat"></span>
                              <div className="iconbox-content">
                                <h6 className="title">Townhome</h6>
                                <p className="text mb-0">22 Properties</p>
                              </div>
                            </div>
                          </a>
                        </div>
                      </div>
                      <div
                        className="owl-item cloned"
                        style={{ width: "217.2px", marginright: "30px" }}
                      >
                        <div className="item">
                          <a href="page-property-single-v1.html">
                            <div className="iconbox-style1">
                              <span className="icon flaticon-window"></span>
                              <div className="iconbox-content">
                                <h6 className="title">Bungalow</h6>
                                <p className="text mb-0">22 Properties</p>
                              </div>
                            </div>
                          </a>
                        </div>
                      </div>
                      <div
                        className="owl-item cloned"
                        style={{ width: "217.2px", marginright: "30px" }}
                      >
                        <div className="item">
                          <a href="page-property-single-v1.html">
                            <div className="iconbox-style1">
                              <span className="icon flaticon-bird-house"></span>
                              <div className="iconbox-content">
                                <h6 className="title">Loft</h6>
                                <p className="text mb-0">22 Properties</p>
                              </div>
                            </div>
                          </a>
                        </div>
                      </div>
                      <div
                        className="owl-item active"
                        style={{ width: "217.2px", marginright: "30px" }}
                      >
                        <div className="item">
                          <a href="page-property-single-v1.html">
                            <div className="iconbox-style1">
                              <span className="icon flaticon-home"></span>
                              <div className="iconbox-content">
                                <h6 className="title">Houses</h6>
                                <p className="text mb-0">22 Properties</p>
                              </div>
                            </div>
                          </a>
                        </div>
                      </div>
                      <div
                        className="owl-item active"
                        style={{ width: "217.2px", marginright: "30px" }}
                      >
                        <div className="item">
                          <a href="page-property-single-v1.html">
                            <div className="iconbox-style1">
                              <span className="icon flaticon-corporation"></span>
                              <div className="iconbox-content">
                                <h6 className="title">Apartments</h6>
                                <p className="text mb-0">22 Properties</p>
                              </div>
                            </div>
                          </a>
                        </div>
                      </div>
                      <div
                        className="owl-item active"
                        style={{ width: "217.2px", marginright: "30px" }}
                      >
                        <div className="item">
                          <a href="page-property-single-v1.html">
                            <div className="iconbox-style1">
                              <span className="icon flaticon-network"></span>
                              <div className="iconbox-content">
                                <h6 className="title">Office</h6>
                                <p className="text mb-0">22 Properties</p>
                              </div>
                            </div>
                          </a>
                        </div>
                      </div>
                      <div
                        className="owl-item active"
                        style={{ width: "217.2px", marginright: "30px" }}
                      >
                        <div className="item">
                          <a href="page-property-single-v1.html">
                            <div className="iconbox-style1">
                              <span className="icon flaticon-garden"></span>
                              <div className="iconbox-content">
                                <h6 className="title">Villa</h6>
                                <p className="text mb-0">22 Properties</p>
                              </div>
                            </div>
                          </a>
                        </div>
                      </div>
                      <div
                        className="owl-item active"
                        style={{ width: "217.2px", marginright: "30px" }}
                      >
                        <div className="item">
                          <a href="page-property-single-v1.html">
                            <div className="iconbox-style1">
                              <span className="icon flaticon-chat"></span>
                              <div className="iconbox-content">
                                <h6 className="title">Townhome</h6>
                                <p className="text mb-0">22 Properties</p>
                              </div>
                            </div>
                          </a>
                        </div>
                      </div>
                      <div
                        className="owl-item"
                        style={{ width: "217.2px", marginright: "30px" }}
                      >
                        <div className="item">
                          <a href="page-property-single-v1.html">
                            <div className="iconbox-style1">
                              <span className="icon flaticon-window"></span>
                              <div className="iconbox-content">
                                <h6 className="title">Bungalow</h6>
                                <p className="text mb-0">22 Properties</p>
                              </div>
                            </div>
                          </a>
                        </div>
                      </div>
                      <div
                        className="owl-item"
                        style={{ width: "217.2px", marginright: "30px" }}
                      >
                        <div className="item">
                          <a href="page-property-single-v1.html">
                            <div className="iconbox-style1">
                              <span className="icon flaticon-bird-house"></span>
                              <div className="iconbox-content">
                                <h6 className="title">Loft</h6>
                                <p className="text mb-0">22 Properties</p>
                              </div>
                            </div>
                          </a>
                        </div>
                      </div>
                      <div
                        className="owl-item"
                        style={{ width: "217.2px", marginright: "30px" }}
                      >
                        <div className="item">
                          <a href="page-property-single-v1.html">
                            <div className="iconbox-style1">
                              <span className="icon flaticon-garden"></span>
                              <div className="iconbox-content">
                                <h6 className="title">Villa</h6>
                                <p className="text mb-0">22 Properties</p>
                              </div>
                            </div>
                          </a>
                        </div>
                      </div>
                      <div
                        className="owl-item"
                        style={{ width: "217.2px", marginright: "30px" }}
                      >
                        <div className="item">
                          <a href="page-property-single-v1.html">
                            <div className="iconbox-style1">
                              <span className="icon flaticon-chat"></span>
                              <div className="iconbox-content">
                                <h6 className="title">Townhome</h6>
                                <p className="text mb-0">22 Properties</p>
                              </div>
                            </div>
                          </a>
                        </div>
                      </div>
                      <div
                        className="owl-item"
                        style={{ width: "217.2px", marginright: "30px" }}
                      >
                        <div className="item">
                          <a href="page-property-single-v1.html">
                            <div className="iconbox-style1">
                              <span className="icon flaticon-window"></span>
                              <div className="iconbox-content">
                                <h6 className="title">Bungalow</h6>
                                <p className="text mb-0">22 Properties</p>
                              </div>
                            </div>
                          </a>
                        </div>
                      </div>
                      <div
                        className="owl-item"
                        style={{ width: "217.2px", marginright: "30px" }}
                      >
                        <div className="item">
                          <a href="page-property-single-v1.html">
                            <div className="iconbox-style1">
                              <span className="icon flaticon-bird-house"></span>
                              <div className="iconbox-content">
                                <h6 className="title">Loft</h6>
                                <p className="text mb-0">22 Properties</p>
                              </div>
                            </div>
                          </a>
                        </div>
                      </div>
                      <div
                        className="owl-item cloned"
                        style={{ width: "217.2px", marginright: "30px" }}
                      >
                        <div className="item">
                          <a href="page-property-single-v1.html">
                            <div className="iconbox-style1">
                              <span className="icon flaticon-home"></span>
                              <div className="iconbox-content">
                                <h6 className="title">Houses</h6>
                                <p className="text mb-0">22 Properties</p>
                              </div>
                            </div>
                          </a>
                        </div>
                      </div>
                      <div
                        className="owl-item cloned"
                        style={{ width: "217.2px", marginright: "30px" }}
                      >
                        <div className="item">
                          <a href="page-property-single-v1.html">
                            <div className="iconbox-style1">
                              <span className="icon flaticon-corporation"></span>
                              <div className="iconbox-content">
                                <h6 className="title">Apartments</h6>
                                <p className="text mb-0">22 Properties</p>
                              </div>
                            </div>
                          </a>
                        </div>
                      </div>
                      <div
                        className="owl-item cloned"
                        style={{ width: "217.2px", marginright: "30px" }}
                      >
                        <div className="item">
                          <a href="page-property-single-v1.html">
                            <div className="iconbox-style1">
                              <span className="icon flaticon-network"></span>
                              <div className="iconbox-content">
                                <h6 className="title">Office</h6>
                                <p className="text mb-0">22 Properties</p>
                              </div>
                            </div>
                          </a>
                        </div>
                      </div>
                      <div
                        className="owl-item cloned"
                        style={{ width: "217.2px", marginright: "30px" }}
                      >
                        <div className="item">
                          <a href="page-property-single-v1.html">
                            <div className="iconbox-style1">
                              <span className="icon flaticon-garden"></span>
                              <div className="iconbox-content">
                                <h6 className="title">Villa</h6>
                                <p className="text mb-0">22 Properties</p>
                              </div>
                            </div>
                          </a>
                        </div>
                      </div>
                      <div
                        className="owl-item cloned"
                        style={{ width: "217.2px", marginright: "30px" }}
                      >
                        <div className="item">
                          <a href="page-property-single-v1.html">
                            <div className="iconbox-style1">
                              <span className="icon flaticon-chat"></span>
                              <div className="iconbox-content">
                                <h6 className="title">Townhome</h6>
                                <p className="text mb-0">22 Properties</p>
                              </div>
                            </div>
                          </a>
                        </div>
                      </div>
                      <div
                        className="owl-item cloned"
                        style={{ width: "217.2px", marginright: "30px" }}
                      >
                        <div className="item">
                          <a href="page-property-single-v1.html">
                            <div className="iconbox-style1">
                              <span className="icon flaticon-window"></span>
                              <div className="iconbox-content">
                                <h6 className="title">Bungalow</h6>
                                <p className="text mb-0">22 Properties</p>
                              </div>
                            </div>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="owl-nav">
                    <button
                      type="button"
                      role="presentation"
                      className="owl-prev"
                    >
                      <i className="far fa-arrow-left-long"></i>
                    </button>
                    <button
                      type="button"
                      role="presentation"
                      className="owl-next"
                    >
                      <i className="far fa-arrow-right-long"></i>
                    </button>
                  </div>
                  <div className="owl-dots">
                    <button role="button" className="owl-dot active">
                      <span></span>
                    </button>
                    <button role="button" className="owl-dot">
                      <span></span>
                    </button>
                    <button role="button" className="owl-dot">
                      <span></span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/*========================Explore Apartment======================== */}
        <section className="pt0 pb90 pb10-md">
          <div className="container">
            <div className="row">
              <div
                className="col-lg-6 m-auto wow fadeInUp"
                data-wow-delay="300ms"
                style={{
                  visibility: "visible",
                  animationdelay: "300ms",
                  animationname: "fadeInUp",
                }}
              >
                <div className="main-title text-center">
                  <h2 className="title">See how Realton can help</h2>
                  <p className="paragraph">
                    Aliquam lacinia diam quis lacus euismod
                  </p>
                </div>
              </div>
            </div>
            <div className="row">
              <div
                className="col-sm-6 col-lg-4 wow fadeInLeft"
                data-wow-delay="00ms"
                style={{
                  visibility: "visible",
                  animationdelay: "0ms",
                  animationname: "fadeInLeft",
                }}
              >
                <div className="iconbox-style2 text-center">
                  <div className="icon">
                    <img src="/property-buy.svg" alt="" />
                  </div>
                  <div className="iconbox-content">
                    <h4 className="title">Buy a property</h4>
                    <p className="text">
                      Nullam sollicitudin blandit eros eu pretium. Nullam
                      maximus ultricies auctor.
                    </p>
                    <a
                      href="page-property-single-v1.html"
                      className="ud-btn btn-white2"
                    >
                      Find a home<i className="fal fa-arrow-right-long"></i>
                    </a>
                  </div>
                </div>
              </div>
              <div
                className="col-sm-6 col-lg-4 wow fadeInUp"
                data-wow-delay="300ms"
                style={{
                  visibility: "visible",
                  animationdelay: "300ms",
                  animationname: "fadeInUp",
                }}
              >
                <div className="iconbox-style2 active text-center">
                  <div className="icon">
                    <img src="/property-sell.svg" alt="" />
                  </div>
                  <div className="iconbox-content">
                    <h4 className="title">Sell a property</h4>
                    <p className="text">
                      Nullam sollicitudin blandit eros eu pretium. Nullam
                      maximus ultricies auctor.
                    </p>
                    <a
                      href="page-property-single-v1.html"
                      className="ud-btn btn-white2"
                    >
                      Place an ad<i className="fal fa-arrow-right-long"></i>
                    </a>
                  </div>
                </div>
              </div>
              <div
                className="col-sm-6 col-lg-4 wow fadeInRight"
                data-wow-delay="300ms"
                style={{
                  visibility: "visible",
                  animationdelay: "300ms",
                  animationname: "fadeInRight",
                }}
              >
                <div className="iconbox-style2 text-center">
                  <div className="icon">
                    <img src="/property-rent.svg" alt="" />
                  </div>
                  <div className="iconbox-content">
                    <h4 className="title">Rent a property</h4>
                    <p className="text">
                      Nullam sollicitudin blandit eros eu pretium. Nullam
                      maximus ultricies auctor.
                    </p>
                    <a
                      href="page-property-single-v1.html"
                      className="ud-btn btn-white2"
                    >
                      Find a rental<i className="fal fa-arrow-right-long"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* =======================Explore Apartment======================= */}
        <section className="bgc-f7">
          <div className="container">
            <div
              className="row align-items-center wow fadeInUp"
              data-wow-delay="00ms"
              style={{
                visibility: "visible",
                animationdelay: "0ms",
                animationname: "fadeInUp",
              }}
            >
              <div className="col-lg-9">
                <div className="main-title2">
                  <h2 className="title">Discover Our Featured Listings</h2>
                  <p className="paragraph">
                    Aliquam lacinia diam quis lacus euismod
                  </p>
                </div>
              </div>
              <div className="col-lg-3">
                <div className="text-start text-lg-end mb-3">
                  <a className="ud-btn2" href="">
                    See All Properties
                    <i className="fal fa-arrow-right-long"></i>
                  </a>
                </div>
              </div>
            </div>
            <div className="row">
              <div
                className="col-lg-12 wow fadeInUp"
                data-wow-delay="300ms"
                style={{
                  visibility: "visible",
                  animationdelay: "300ms",
                  animationname: "fadeInUp",
                }}
              >
                <div className="feature-listing-slider navi_pagi_bottom_center slider-dib-sm slider-3-grid owl-carousel owl-theme owl-loaded owl-drag">
                  <div className="owl-stage-outer">
                    <div
                      className="owl-stage"
                      style={{
                        transform: "translate3d(-1236px, 0px, 0px)",
                        transition: "all",
                        width: "4532px",
                      }}
                    >
                      <div
                        className="owl-item cloned"
                        style={{ width: "382px", marginright: "30px" }}
                      >
                        <div className="item">
                          <div className="listing-style1">
                            <div className="list-thumb">
                              <img className="w-100" src="/g1-3.jpg" alt="" />
                              <div className="list-price">
                                $63,000 / <span>mo</span>
                              </div>
                            </div>
                            <div className="list-content">
                              <h6 className="list-title">
                                <a href="page-property-single-v1.html">
                                  Villa on Hollywood Boulevard
                                </a>
                              </h6>
                              <p className="list-text">
                                California City, CA, USA
                              </p>
                              <div className="list-meta d-flex align-items-center">
                                <a href="">
                                  <span className="flaticon-bed"></span>3 bed
                                </a>
                                <a href="">
                                  <span className="flaticon-shower"></span>4
                                  bath
                                </a>
                                <a href="">
                                  <span className="flaticon-expand"></span>1200
                                  sqft
                                </a>
                              </div>
                              <hr className="mt-2 mb-2" />
                              <div className="list-meta2 d-flex justify-content-between align-items-center">
                                <span className="for-what">For Rent</span>
                                <div className="icons d-flex align-items-center">
                                  <a href="">
                                    <span className="flaticon-fullscreen"></span>
                                  </a>
                                  <a href="">
                                    <span className="flaticon-new-tab"></span>
                                  </a>
                                  <a href="">
                                    <span className="flaticon-like"></span>
                                  </a>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="owl-item cloned"
                        style={{ width: "382px", marginright: "30px" }}
                      >
                        <div className="item">
                          <div className="listing-style1">
                            <div className="list-thumb">
                              <img className="w-100" src="/g1-4.jpg" alt="" />
                              <div className="list-price">
                                $63,000 / <span>mo</span>
                              </div>
                            </div>
                            <div className="list-content">
                              <h6 className="list-title">
                                <a href="page-property-single-v1.html">
                                  Triple Story House for Rent
                                </a>
                              </h6>
                              <p className="list-text">
                                California City, CA, USA
                              </p>
                              <div className="list-meta d-flex align-items-center">
                                <a href="">
                                  <span className="flaticon-bed"></span>3 bed
                                </a>
                                <a href="">
                                  <span className="flaticon-shower"></span>4
                                  bath
                                </a>
                                <a href="">
                                  <span className="flaticon-expand"></span>1200
                                  sqft
                                </a>
                              </div>
                              <hr className="mt-2 mb-2" />
                              <div className="list-meta2 d-flex justify-content-between align-items-center">
                                <span className="for-what">For Rent</span>
                                <div className="icons d-flex align-items-center">
                                  <a href="">
                                    <span className="flaticon-fullscreen"></span>
                                  </a>
                                  <a href="">
                                    <span className="flaticon-new-tab"></span>
                                  </a>
                                  <a href="">
                                    <span className="flaticon-like"></span>
                                  </a>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="owl-item cloned"
                        style={{ width: "382px", marginright: "30px" }}
                      >
                        <div className="item">
                          <div className="listing-style1">
                            <div className="list-thumb">
                              <img
                                className="w-100"
                                src="images/listings/g1-5.jpg"
                                alt=""
                              />
                              <div className="list-price">
                                $14,000 / <span>mo</span>
                              </div>
                            </div>
                            <div className="list-content">
                              <h6 className="list-title">
                                <a href="page-property-single-v1.html">
                                  Northwest Office Space
                                </a>
                              </h6>
                              <p className="list-text">
                                California City, CA, USA
                              </p>
                              <div className="list-meta d-flex align-items-center">
                                <a href="">
                                  <span className="flaticon-bed"></span>3 bed
                                </a>
                                <a href="">
                                  <span className="flaticon-shower"></span>4
                                  bath
                                </a>
                                <a href="">
                                  <span className="flaticon-expand"></span>1200
                                  sqft
                                </a>
                              </div>
                              <hr className="mt-2 mb-2" />
                              <div className="list-meta2 d-flex justify-content-between align-items-center">
                                <span className="for-what">For Rent</span>
                                <div className="icons d-flex align-items-center">
                                  <a href="">
                                    <span className="flaticon-fullscreen"></span>
                                  </a>
                                  <a href="">
                                    <span className="flaticon-new-tab"></span>
                                  </a>
                                  <a href="">
                                    <span className="flaticon-like"></span>
                                  </a>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="owl-item active"
                        style={{ width: "382px", marginright: "30px" }}
                      >
                        <div className="item">
                          <div className="listing-style1">
                            <div className="list-thumb">
                              <img className="w-100" src="/g1-1.jpg" alt="" />
                              <div className="list-tag fz12">
                                <span className="flaticon-electricity me-2"></span>
                                FEATURED
                              </div>
                              <div className="list-price">
                                $14,000 / <span>mo</span>
                              </div>
                            </div>
                            <div className="list-content">
                              <h6 className="list-title">
                                <a href="page-property-single-v1.html">
                                  Equestrian Family Home
                                </a>
                              </h6>
                              <p className="list-text">
                                California City, CA, USA
                              </p>
                              <div className="list-meta d-flex align-items-center">
                                <a href="">
                                  <span className="flaticon-bed"></span>3 bed
                                </a>
                                <a href="">
                                  <span className="flaticon-shower"></span>4
                                  bath
                                </a>
                                <a href="">
                                  <span className="flaticon-expand"></span>1200
                                  sqft
                                </a>
                              </div>
                              <hr className="mt-2 mb-2" />
                              <div className="list-meta2 d-flex justify-content-between align-items-center">
                                <span className="for-what">For Rent</span>
                                <div className="icons d-flex align-items-center">
                                  <a href="">
                                    <span className="flaticon-fullscreen"></span>
                                  </a>
                                  <a href="">
                                    <span className="flaticon-new-tab"></span>
                                  </a>
                                  <a href="">
                                    <span className="flaticon-like"></span>
                                  </a>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="owl-item active"
                        style={{ width: "382px", marginright: "30px" }}
                      >
                        <div className="item">
                          <div className="listing-style1">
                            <div className="list-thumb">
                              <img className="w-100" src="/g1-2.jpg" alt="" />
                              <div className="list-price">
                                $82,000 / <span>mo</span>
                              </div>
                            </div>
                            <div className="list-content">
                              <h6 className="list-title">
                                <a href="page-property-single-v1.html">
                                  Luxury villa in Rego Park
                                </a>
                              </h6>
                              <p className="list-text">
                                California City, CA, USA
                              </p>
                              <div className="list-meta d-flex align-items-center">
                                <a href="">
                                  <span className="flaticon-bed"></span>3 bed
                                </a>
                                <a href="">
                                  <span className="flaticon-shower"></span>4
                                  bath
                                </a>
                                <a href="">
                                  <span className="flaticon-expand"></span>1200
                                  sqft
                                </a>
                              </div>
                              <hr className="mt-2 mb-2" />
                              <div className="list-meta2 d-flex justify-content-between align-items-center">
                                <span className="for-what">For Rent</span>
                                <div className="icons d-flex align-items-center">
                                  <a href="">
                                    <span className="flaticon-fullscreen"></span>
                                  </a>
                                  <a href="">
                                    <span className="flaticon-new-tab"></span>
                                  </a>
                                  <a href="">
                                    <span className="flaticon-like"></span>
                                  </a>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="owl-item active"
                        style={{ width: "382px", marginright: "30px" }}
                      >
                        <div className="item">
                          <div className="listing-style1">
                            <div className="list-thumb">
                              <img className="w-100" src="/g1-3.jpg" alt="" />
                              <div className="list-price">
                                $63,000 / <span>mo</span>
                              </div>
                            </div>
                            <div className="list-content">
                              <h6 className="list-title">
                                <a href="page-property-single-v1.html">
                                  Villa on Hollywood Boulevard
                                </a>
                              </h6>
                              <p className="list-text">
                                California City, CA, USA
                              </p>
                              <div className="list-meta d-flex align-items-center">
                                <a href="">
                                  <span className="flaticon-bed"></span>3 bed
                                </a>
                                <a href="">
                                  <span className="flaticon-shower"></span>4
                                  bath
                                </a>
                                <a href="">
                                  <span className="flaticon-expand"></span>1200
                                  sqft
                                </a>
                              </div>
                              <hr className="mt-2 mb-2" />
                              <div className="list-meta2 d-flex justify-content-between align-items-center">
                                <span className="for-what">For Rent</span>
                                <div className="icons d-flex align-items-center">
                                  <a href="">
                                    <span className="flaticon-fullscreen"></span>
                                  </a>
                                  <a href="">
                                    <span className="flaticon-new-tab"></span>
                                  </a>
                                  <a href="">
                                    <span className="flaticon-like"></span>
                                  </a>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="owl-item"
                        style={{ width: "382px", marginright: "30px" }}
                      >
                        <div className="item">
                          <div className="listing-style1">
                            <div className="list-thumb">
                              <img className="w-100" src="/g1-4.jpg" alt="" />
                              <div className="list-price">
                                $63,000 / <span>mo</span>
                              </div>
                            </div>
                            <div className="list-content">
                              <h6 className="list-title">
                                <a href="page-property-single-v1.html">
                                  Triple Story House for Rent
                                </a>
                              </h6>
                              <p className="list-text">
                                California City, CA, USA
                              </p>
                              <div className="list-meta d-flex align-items-center">
                                <a href="">
                                  <span className="flaticon-bed"></span>3 bed
                                </a>
                                <a href="">
                                  <span className="flaticon-shower"></span>4
                                  bath
                                </a>
                                <a href="">
                                  <span className="flaticon-expand"></span>1200
                                  sqft
                                </a>
                              </div>
                              <hr className="mt-2 mb-2" />
                              <div className="list-meta2 d-flex justify-content-between align-items-center">
                                <span className="for-what">For Rent</span>
                                <div className="icons d-flex align-items-center">
                                  <a href="">
                                    <span className="flaticon-fullscreen"></span>
                                  </a>
                                  <a href="">
                                    <span className="flaticon-new-tab"></span>
                                  </a>
                                  <a href="">
                                    <span className="flaticon-like"></span>
                                  </a>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="owl-item"
                        style={{ width: "382px", marginright: "30px" }}
                      >
                        <div className="item">
                          <div className="listing-style1">
                            <div className="list-thumb">
                              <img
                                className="w-100"
                                src="images/listings/g1-5.jpg"
                                alt=""
                              />
                              <div className="list-price">
                                $14,000 / <span>mo</span>
                              </div>
                            </div>
                            <div className="list-content">
                              <h6 className="list-title">
                                <a href="page-property-single-v1.html">
                                  Northwest Office Space
                                </a>
                              </h6>
                              <p className="list-text">
                                California City, CA, USA
                              </p>
                              <div className="list-meta d-flex align-items-center">
                                <a href="">
                                  <span className="flaticon-bed"></span>3 bed
                                </a>
                                <a href="">
                                  <span className="flaticon-shower"></span>4
                                  bath
                                </a>
                                <a href="">
                                  <span className="flaticon-expand"></span>1200
                                  sqft
                                </a>
                              </div>
                              <hr className="mt-2 mb-2" />
                              <div className="list-meta2 d-flex justify-content-between align-items-center">
                                <span className="for-what">For Rent</span>
                                <div className="icons d-flex align-items-center">
                                  <a href="">
                                    <span className="flaticon-fullscreen"></span>
                                  </a>
                                  <a href="">
                                    <span className="flaticon-new-tab"></span>
                                  </a>
                                  <a href="">
                                    <span className="flaticon-like"></span>
                                  </a>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="owl-item cloned"
                        style={{ width: "382px", marginright: "30px" }}
                      >
                        <div className="item">
                          <div className="listing-style1">
                            <div className="list-thumb">
                              <img className="w-100" src="/g1-1.jpg" alt="" />
                              <div className="list-tag fz12">
                                <span className="flaticon-electricity me-2"></span>
                                FEATURED
                              </div>
                              <div className="list-price">
                                $14,000 / <span>mo</span>
                              </div>
                            </div>
                            <div className="list-content">
                              <h6 className="list-title">
                                <a href="page-property-single-v1.html">
                                  Equestrian Family Home
                                </a>
                              </h6>
                              <p className="list-text">
                                California City, CA, USA
                              </p>
                              <div className="list-meta d-flex align-items-center">
                                <a href="">
                                  <span className="flaticon-bed"></span>3 bed
                                </a>
                                <a href="">
                                  <span className="flaticon-shower"></span>4
                                  bath
                                </a>
                                <a href="">
                                  <span className="flaticon-expand"></span>1200
                                  sqft
                                </a>
                              </div>
                              <hr className="mt-2 mb-2" />
                              <div className="list-meta2 d-flex justify-content-between align-items-center">
                                <span className="for-what">For Rent</span>
                                <div className="icons d-flex align-items-center">
                                  <a href="">
                                    <span className="flaticon-fullscreen"></span>
                                  </a>
                                  <a href="">
                                    <span className="flaticon-new-tab"></span>
                                  </a>
                                  <a href="">
                                    <span className="flaticon-like"></span>
                                  </a>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="owl-item cloned"
                        style={{ width: "382px", marginright: "30px" }}
                      >
                        <div className="item">
                          <div className="listing-style1">
                            <div className="list-thumb">
                              <img className="w-100" src="/g1-2.jpg" alt="" />
                              <div className="list-price">
                                $82,000 / <span>mo</span>
                              </div>
                            </div>
                            <div className="list-content">
                              <h6 className="list-title">
                                <a href="page-property-single-v1.html">
                                  Luxury villa in Rego Park
                                </a>
                              </h6>
                              <p className="list-text">
                                California City, CA, USA
                              </p>
                              <div className="list-meta d-flex align-items-center">
                                <a href="">
                                  <span className="flaticon-bed"></span>3 bed
                                </a>
                                <a href="">
                                  <span className="flaticon-shower"></span>4
                                  bath
                                </a>
                                <a href="">
                                  <span className="flaticon-expand"></span>1200
                                  sqft
                                </a>
                              </div>
                              <hr className="mt-2 mb-2" />
                              <div className="list-meta2 d-flex justify-content-between align-items-center">
                                <span className="for-what">For Rent</span>
                                <div className="icons d-flex align-items-center">
                                  <a href="">
                                    <span className="flaticon-fullscreen"></span>
                                  </a>
                                  <a href="">
                                    <span className="flaticon-new-tab"></span>
                                  </a>
                                  <a href="">
                                    <span className="flaticon-like"></span>
                                  </a>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="owl-item cloned"
                        style={{ width: "382px", marginright: "30px" }}
                      >
                        <div className="item">
                          <div className="listing-style1">
                            <div className="list-thumb">
                              <img className="w-100" src="/g1-3.jpg" alt="" />
                              <div className="list-price">
                                $63,000 / <span>mo</span>
                              </div>
                            </div>
                            <div className="list-content">
                              <h6 className="list-title">
                                <a href="page-property-single-v1.html">
                                  Villa on Hollywood Boulevard
                                </a>
                              </h6>
                              <p className="list-text">
                                California City, CA, USA
                              </p>
                              <div className="list-meta d-flex align-items-center">
                                <a href="">
                                  <span className="flaticon-bed"></span>3 bed
                                </a>
                                <a href="">
                                  <span className="flaticon-shower"></span>4
                                  bath
                                </a>
                                <a href="">
                                  <span className="flaticon-expand"></span>1200
                                  sqft
                                </a>
                              </div>
                              <hr className="mt-2 mb-2" />
                              <div className="list-meta2 d-flex justify-content-between align-items-center">
                                <span className="for-what">For Rent</span>
                                <div className="icons d-flex align-items-center">
                                  <a href="">
                                    <span className="flaticon-fullscreen"></span>
                                  </a>
                                  <a href="">
                                    <span className="flaticon-new-tab"></span>
                                  </a>
                                  <a href="">
                                    <span className="flaticon-like"></span>
                                  </a>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="owl-nav">
                    <button
                      type="button"
                      role="presentation"
                      className="owl-prev"
                    >
                      <i className="far fa-arrow-left-long"></i>
                    </button>
                    <button
                      type="button"
                      role="presentation"
                      className="owl-next"
                    >
                      <i className="far fa-arrow-right-long"></i>
                    </button>
                  </div>
                  <div className="owl-dots">
                    <button role="button" className="owl-dot active">
                      <span></span>
                    </button>
                    <button role="button" className="owl-dot">
                      <span></span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* =======================Property Cities ====================== */}
        <section className="pb40-md pb90">
          <div className="container">
            <div
              className="row align-items-center wow fadeInUp"
              data-wow-delay="300ms"
              style={{
                visibility: "visible",
                animationdelay: "300ms",
                animationname: "fadeInUp",
              }}
            >
              <div className="col-lg-9">
                <div className="main-title2">
                  <h2 className="title">Properties by Cities</h2>
                  <p className="paragraph">
                    Aliquam lacinia diam quis lacus euismod
                  </p>
                </div>
              </div>
              <div className="col-lg-3">
                <div className="text-start text-lg-end mb-3">
                  <a className="ud-btn2" href="page-property-single-v1.html">
                    See All Cities<i className="fal fa-arrow-right-long"></i>
                  </a>
                </div>
              </div>
            </div>
            <div className="row">
              <div
                className="col-lg-12 wow fadeInUp"
                data-wow-delay="300ms"
                style={{
                  visibility: "visible",
                  animationdelay: "300ms",
                  animationname: "fadeInUp",
                }}
              >
                <div className="property-city-slider dots_none slider-dib-sm slider-4-grid2 vam_nav_style owl-theme owl-carousel owl-loaded owl-drag">
                  <div className="owl-stage-outer">
                    <div
                      className="owl-stage"
                      style={{
                        transform: "translate3d(-1236px, 0px, 0px)",
                        transition: "all",
                        width: "3708px",
                      }}
                    >
                      {" "}
                      <div
                        className="owl-item cloned"
                        style={{ width: "279px", marginright: "30px" }}
                      >
                        <div className="item">
                          <div className="feature-style1 mb30">
                            <div className="feature-img">
                              <img
                                className="w-100"
                                src="/city-listing-1.png"
                                alt=""
                              />
                            </div>
                            <div className="feature-content">
                              <div className="top-area">
                                <h6 className="title mb-1">Los Angeles</h6>
                                <p className="text">12 Properties</p>
                              </div>
                              <div className="bottom-area">
                                <a
                                  className="ud-btn2"
                                  href="page-property-single-v1.html"
                                >
                                  See All Cities
                                  <i className="fal fa-arrow-right-long"></i>
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="owl-item cloned"
                        style={{ width: "279px", marginright: "30px" }}
                      >
                        <div className="item">
                          <div className="feature-style1 mb30">
                            <div className="feature-img">
                              <img
                                className="w-100"
                                src="/city-listing-2.png"
                                alt=""
                              />
                            </div>
                            <div className="feature-content">
                              <div className="top-area">
                                <h6 className="title mb-1">Miami</h6>
                                <p className="text">12 Properties</p>
                              </div>
                              <div className="bottom-area">
                                <a
                                  className="ud-btn2"
                                  href="page-property-single-v1.html"
                                >
                                  See All Cities
                                  <i className="fal fa-arrow-right-long"></i>
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="owl-item cloned"
                        style={{ width: "279px", marginright: "30px" }}
                      >
                        <div className="item">
                          <div className="feature-style1 mb30">
                            <div className="feature-img">
                              <img
                                className="w-100"
                                src="/city-listing-3.png"
                                alt=""
                              />
                            </div>
                            <div className="feature-content">
                              <div className="top-area">
                                <h6 className="title mb-1">New York</h6>
                                <p className="text">12 Properties</p>
                              </div>
                              <div className="bottom-area">
                                <a
                                  className="ud-btn2"
                                  href="page-property-single-v1.html"
                                >
                                  See All Cities
                                  <i className="fal fa-arrow-right-long"></i>
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="owl-item cloned"
                        style={{ width: "279px", marginright: "30px" }}
                      >
                        <div className="item">
                          <div className="feature-style1 mb30">
                            <div className="feature-img">
                              <img
                                className="w-100"
                                src="/city-listing-4.png"
                                alt=""
                              />
                            </div>
                            <div className="feature-content">
                              <div className="top-area">
                                <h6 className="title mb-1">Chicago</h6>
                                <p className="text">12 Properties</p>
                              </div>
                              <div className="bottom-area">
                                <a
                                  className="ud-btn2"
                                  href="page-property-single-v1.html"
                                >
                                  See All Cities
                                  <i className="fal fa-arrow-right-long"></i>
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="owl-item active"
                        style={{ width: "279px", marginright: "30px" }}
                      >
                        <div className="item">
                          <div className="feature-style1 mb30">
                            <div className="feature-img">
                              <img
                                className="w-100"
                                src="/city-listing-1.png"
                                alt=""
                              />
                            </div>
                            <div className="feature-content">
                              <div className="top-area">
                                <h6 className="title mb-1">Los Angeles</h6>
                                <p className="text">12 Properties</p>
                              </div>
                              <div className="bottom-area">
                                <a
                                  className="ud-btn2"
                                  href="page-property-single-v1.html"
                                >
                                  See All Cities
                                  <i className="fal fa-arrow-right-long"></i>
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="owl-item active"
                        style={{ width: "279px", marginright: "30px" }}
                      >
                        <div className="item">
                          <div className="feature-style1 mb30">
                            <div className="feature-img">
                              <img
                                className="w-100"
                                src="/city-listing-2.png"
                                alt=""
                              />
                            </div>
                            <div className="feature-content">
                              <div className="top-area">
                                <h6 className="title mb-1">Miami</h6>
                                <p className="text">12 Properties</p>
                              </div>
                              <div className="bottom-area">
                                <a
                                  className="ud-btn2"
                                  href="page-property-single-v1.html"
                                >
                                  See All Cities
                                  <i className="fal fa-arrow-right-long"></i>
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="owl-item active"
                        style={{ width: "279px", marginright: "30px" }}
                      >
                        <div className="item">
                          <div className="feature-style1 mb30">
                            <div className="feature-img">
                              <img
                                className="w-100"
                                src="/city-listing-3.png"
                                alt=""
                              />
                            </div>
                            <div className="feature-content">
                              <div className="top-area">
                                <h6 className="title mb-1">New York</h6>
                                <p className="text">12 Properties</p>
                              </div>
                              <div className="bottom-area">
                                <a
                                  className="ud-btn2"
                                  href="page-property-single-v1.html"
                                >
                                  See All Cities
                                  <i className="fal fa-arrow-right-long"></i>
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="owl-item active"
                        style={{ width: "279px", marginright: "30px" }}
                      >
                        <div className="item">
                          <div className="feature-style1 mb30">
                            <div className="feature-img">
                              <img
                                className="w-100"
                                src="/city-listing-4.png"
                                alt=""
                              />
                            </div>
                            <div className="feature-content">
                              <div className="top-area">
                                <h6 className="title mb-1">Chicago</h6>
                                <p className="text">12 Properties</p>
                              </div>
                              <div className="bottom-area">
                                <a
                                  className="ud-btn2"
                                  href="page-property-single-v1.html"
                                >
                                  See All Cities
                                  <i className="fal fa-arrow-right-long"></i>
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="owl-item cloned"
                        style={{ width: "279px", marginright: "30px" }}
                      >
                        <div className="item">
                          <div className="feature-style1 mb30">
                            <div className="feature-img">
                              <img
                                className="w-100"
                                src="images/listings/city-listing-1.png"
                                alt=""
                              />
                            </div>
                            <div className="feature-content">
                              <div className="top-area">
                                <h6 className="title mb-1">Los Angeles</h6>
                                <p className="text">12 Properties</p>
                              </div>
                              <div className="bottom-area">
                                <a
                                  className="ud-btn2"
                                  href="page-property-single-v1.html"
                                >
                                  See All Cities
                                  <i className="fal fa-arrow-right-long"></i>
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="owl-item cloned"
                        style={{ width: "279px", marginright: "30px" }}
                      >
                        <div className="item">
                          <div className="feature-style1 mb30">
                            <div className="feature-img">
                              <img
                                className="w-100"
                                src="images/listings/city-listing-2.png"
                                alt=""
                              />
                            </div>
                            <div className="feature-content">
                              <div className="top-area">
                                <h6 className="title mb-1">Miami</h6>
                                <p className="text">12 Properties</p>
                              </div>
                              <div className="bottom-area">
                                <a
                                  className="ud-btn2"
                                  href="page-property-single-v1.html"
                                >
                                  See All Cities
                                  <i className="fal fa-arrow-right-long"></i>
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="owl-item cloned"
                        style={{ width: "279px", marginright: "30px" }}
                      >
                        <div className="item">
                          <div className="feature-style1 mb30">
                            <div className="feature-img">
                              <img
                                className="w-100"
                                src="images/listings/city-listing-3.png"
                                alt=""
                              />
                            </div>
                            <div className="feature-content">
                              <div className="top-area">
                                <h6 className="title mb-1">New York</h6>
                                <p className="text">12 Properties</p>
                              </div>
                              <div className="bottom-area">
                                <a
                                  className="ud-btn2"
                                  href="page-property-single-v1.html"
                                >
                                  See All Cities
                                  <i className="fal fa-arrow-right-long"></i>
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="owl-item cloned"
                        style={{ width: "279px", marginright: "30px" }}
                      >
                        <div className="item">
                          <div className="feature-style1 mb30">
                            <div className="feature-img">
                              <img
                                className="w-100"
                                src="images/listings/city-listing-4.png"
                                alt=""
                              />
                            </div>
                            <div className="feature-content">
                              <div className="top-area">
                                <h6 className="title mb-1">Chicago</h6>
                                <p className="text">12 Properties</p>
                              </div>
                              <div className="bottom-area">
                                <a
                                  className="ud-btn2"
                                  href="page-property-single-v1.html"
                                >
                                  See All Cities
                                  <i className="fal fa-arrow-right-long"></i>
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="owl-nav disabled">
                    <button
                      type="button"
                      role="presentation"
                      className="owl-prev"
                    >
                      <i className="far fa-chevron-left"></i>
                    </button>
                    <button
                      type="button"
                      role="presentation"
                      className="owl-next"
                    >
                      <i className="far fa-chevron-right"></i>
                    </button>
                  </div>
                  <div className="owl-dots disabled">
                    <button role="button" className="owl-dot active">
                      <span></span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/*========================About Us======================== */}
        <section className="pt0 pb40-md">
          <div className="container">
            <div className="row">
              <div className="col-lg-6 col-xl-4">
                <div
                  className="about-box-1 pe-4 mt100 mt0-lg mb30-lg wow fadeInRight"
                  data-wow-delay="300ms"
                  style={{
                    visibility: "visible",
                    animationdelay: "300ms",
                    animationname: "fadeInRight",
                  }}
                >
                  <h2 className="title mb30">
                    Let’s find the right selling option for you
                  </h2>
                  <p className="text mb25 fz15">
                    As the complexity of buildings to increase, the field of
                    architecture
                  </p>
                  <div className="list-style1 mb50">
                    <ul>
                      <li>
                        <i className="far fa-check text-white bgc-dark fz15"></i>
                        Find excellent deals
                      </li>
                      <li>
                        <i className="far fa-check text-white bgc-dark fz15"></i>
                        Friendly host &amp; Fast support
                      </li>
                      <li>
                        <i className="far fa-check text-white bgc-dark fz15"></i>
                        List your own property
                      </li>
                    </ul>
                  </div>
                  <a
                    href="page-property-single-v1.html"
                    className="ud-btn btn-white2"
                  >
                    Learn More<i className="fal fa-arrow-right-long"></i>
                  </a>
                </div>
              </div>
              <div className="col-lg-9 col-xl-8 col-xxl-7 offset-xxl-1">
                <div
                  className="position-relative mb35 mb0-sm wow fadeInLeft"
                  data-wow-delay="300ms"
                  style={{
                    visibility: "visible",
                    animationdelay: "300ms",
                    animationname: "fadeInLeft",
                  }}
                >
                  <div className="img-box-1 list-inline-item me-0">
                    <img className="img-1" src="/about-1.jpg" alt="" />
                  </div>
                  <div className="img-box-2 list-inline-item me-0">
                    <img className="img-1" src="/about-2.jpg" alt="" />
                  </div>
                  <div className="img-box-3">
                    <img className="img-1 bounce-y" src="/about-1.png" alt="" />
                  </div>
                  <div className="img-box-4">
                    <img
                      className="img-1 spin-right"
                      src="/element-1.png"
                      alt=""
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* ======================Popular Property===================== */}
        <section className="bgc-dark">
          <div className="container">
            <div
              className="row wow fadeInUp"
              data-wow-delay="00ms"
              style={{
                visibility: "visible",
                animationdelay: "0ms",
                animationname: "fadeInUp",
              }}
            >
              <div className="col-lg-9">
                <div className="main-title2">
                  <h2 className="title text-white">
                    Discover Popular Properties
                  </h2>
                  <p className="paragraph text-white">
                    Aliquam lacinia diam quis lacus euismod
                  </p>
                </div>
              </div>
              <div className="col-lg-3">
                <div className="dark-light-navtab text-start text-lg-end mt-0 mt-lg-4 mb-4">
                  <ul
                    className="nav nav-pills justify-content-start justify-content-lg-end"
                    id="pills-tab"
                    role="tablist"
                  >
                    <li className="nav-item" role="presentation">
                      <button
                        className="nav-link active"
                        id="pills-home-tab"
                        data-bs-toggle="pill"
                        data-bs-target="#pills-home"
                        type="button"
                        role="tab"
                        aria-controls="pills-home"
                        aria-selected="true"
                      >
                        For Rent
                      </button>
                    </li>
                    <li className="nav-item" role="presentation">
                      <button
                        className="nav-link me-0"
                        id="pills-profile-tab"
                        data-bs-toggle="pill"
                        data-bs-target="#pills-profile"
                        type="button"
                        role="tab"
                        aria-controls="pills-profile"
                        aria-selected="false"
                      >
                        For Sale
                      </button>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="row">
              <div
                className="col-lg-12 wow fadeInUp"
                data-wow-delay="300ms"
                style={{
                  visibility: "visible",
                  animationdelay: "300ms",
                  animationname: "fadeInUp",
                }}
              >
                <div className="tab-content" id="pills-tabContent">
                  <div
                    className="tab-pane fade show active"
                    id="pills-home"
                    role="tabpanel"
                    aria-labelledby="pills-home-tab"
                  >
                    <div className="row">
                      <div className="col-lg-12">
                        <div className="dots_none nav_none slider-dib-sm slider-4-grid3 vam_nav_style owl-theme owl-carousel owl-loaded owl-drag">
                          <div className="owl-stage-outer">
                            <div
                              className="owl-stage"
                              style={{
                                transform: "translate3d(-1236px, 0px, 0px)",
                                transition: "all",
                                width: "3708px",
                              }}
                            >
                              <div
                                className="owl-item cloned"
                                style={{ width: "279px", marginright: "30px" }}
                              >
                                <div className="item">
                                  <div className="listing-style1">
                                    <div className="list-thumb">
                                      <img
                                        className="w-100"
                                        src="/g1-1.jpg"
                                        alt=""
                                      />
                                      <div className="list-tag fz12">
                                        <span className="flaticon-electricity me-2"></span>
                                        FEATURED
                                      </div>
                                      <div className="list-price">
                                        $84,000 / <span>mo</span>
                                      </div>
                                    </div>
                                    <div className="list-content pb-2">
                                      <h6 className="list-title">
                                        <a href="page-property-single-v1.html">
                                          Equestrian Family Home
                                        </a>
                                      </h6>
                                      <p className="list-text">
                                        California City, CA, USA
                                      </p>
                                      <div className="list-meta d-flex align-items-center">
                                        <a className="me-2" href="">
                                          <span className="flaticon-bed"></span>
                                          3 bed
                                        </a>
                                        <a className="me-2" href="">
                                          <span className="flaticon-shower"></span>
                                          4 bath
                                        </a>
                                        <a className="me-2" href="">
                                          <span className="flaticon-expand"></span>
                                          1200 sqft
                                        </a>
                                      </div>
                                      <hr className="mt-2 mb-2" />
                                      <div className="list-meta2 d-flex justify-content-between align-items-center">
                                        <span className="for-what">
                                          For Rent
                                        </span>
                                        <div className="icons d-flex align-items-center">
                                          <a href="">
                                            <span className="flaticon-fullscreen"></span>
                                          </a>
                                          <a href="">
                                            <span className="flaticon-new-tab"></span>
                                          </a>
                                          <a href="">
                                            <span className="flaticon-like"></span>
                                          </a>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div
                                className="owl-item cloned"
                                style={{ width: "279px", marginright: "30px" }}
                              >
                                <div className="item">
                                  <div className="listing-style1">
                                    <div className="list-thumb">
                                      <img
                                        className="w-100"
                                        src="/g1-2.jpg"
                                        alt=""
                                      />
                                      <div className="list-price">
                                        $12,000 / <span>mo</span>
                                      </div>
                                    </div>
                                    <div className="list-content pb-2">
                                      <h6 className="list-title">
                                        <a href="page-property-single-v1.html">
                                          Luxury villa in Rego Park
                                        </a>
                                      </h6>
                                      <p className="list-text">
                                        California City, CA, USA
                                      </p>
                                      <div className="list-meta d-flex align-items-center">
                                        <a className="me-2" href="">
                                          <span className="flaticon-bed"></span>
                                          3 bed
                                        </a>
                                        <a className="me-2" href="">
                                          <span className="flaticon-shower"></span>
                                          4 bath
                                        </a>
                                        <a className="me-2" href="">
                                          <span className="flaticon-expand"></span>
                                          1200 sqft
                                        </a>
                                      </div>
                                      <hr className="mt-2 mb-2" />
                                      <div className="list-meta2 d-flex justify-content-between align-items-center">
                                        <span className="for-what">
                                          For Rent
                                        </span>
                                        <div className="icons d-flex align-items-center">
                                          <a href="">
                                            <span className="flaticon-fullscreen"></span>
                                          </a>
                                          <a href="">
                                            <span className="flaticon-new-tab"></span>
                                          </a>
                                          <a href="">
                                            <span className="flaticon-like"></span>
                                          </a>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div
                                className="owl-item cloned"
                                style={{ width: "279px", marginright: "30px" }}
                              >
                                <div className="item">
                                  <div className="listing-style1">
                                    <div className="list-thumb">
                                      <img
                                        className="w-100"
                                        src="/g1-3.jpg"
                                        alt=""
                                      />
                                      <div className="list-price">
                                        $19,000 / <span>mo</span>
                                      </div>
                                    </div>
                                    <div className="list-content pb-2">
                                      <h6 className="list-title">
                                        <a href="page-property-single-v1.html">
                                          Villa on Hollywood Boulevard
                                        </a>
                                      </h6>
                                      <p className="list-text">
                                        California City, CA, USA
                                      </p>
                                      <div className="list-meta d-flex align-items-center">
                                        <a className="me-2" href="">
                                          <span className="flaticon-bed"></span>
                                          3 bed
                                        </a>
                                        <a className="me-2" href="">
                                          <span className="flaticon-shower"></span>
                                          4 bath
                                        </a>
                                        <a className="me-2" href="">
                                          <span className="flaticon-expand"></span>
                                          1200 sqft
                                        </a>
                                      </div>
                                      <hr className="mt-2 mb-2" />
                                      <div className="list-meta2 d-flex justify-content-between align-items-center">
                                        <span className="for-what">
                                          For Rent
                                        </span>
                                        <div className="icons d-flex align-items-center">
                                          <a href="">
                                            <span className="flaticon-fullscreen"></span>
                                          </a>
                                          <a href="">
                                            <span className="flaticon-new-tab"></span>
                                          </a>
                                          <a href="">
                                            <span className="flaticon-like"></span>
                                          </a>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div
                                className="owl-item cloned"
                                style={{ width: "279px", marginright: "30px" }}
                              >
                                <div className="item">
                                  <div className="listing-style1">
                                    <div className="list-thumb">
                                      <img
                                        className="w-100"
                                        src="/g1-4.jpg"
                                        alt=""
                                      />
                                      <div className="list-price">
                                        $17,000 / <span>mo</span>
                                      </div>
                                    </div>
                                    <div className="list-content pb-2">
                                      <h6 className="list-title">
                                        <a href="page-property-single-v1.html">
                                          Villa on Hollywood Boulevard
                                        </a>
                                      </h6>
                                      <p className="list-text">
                                        California City, CA, USA
                                      </p>
                                      <div className="list-meta d-flex align-items-center">
                                        <a className="me-2" href="">
                                          <span className="flaticon-bed"></span>
                                          3 bed
                                        </a>
                                        <a className="me-2" href="">
                                          <span className="flaticon-shower"></span>
                                          4 bath
                                        </a>
                                        <a className="me-2" href="">
                                          <span className="flaticon-expand"></span>
                                          1200 sqft
                                        </a>
                                      </div>
                                      <hr className="mt-2 mb-2" />
                                      <div className="list-meta2 d-flex justify-content-between align-items-center">
                                        <span className="for-what">
                                          For Rent
                                        </span>
                                        <div className="icons d-flex align-items-center">
                                          <a href="">
                                            <span className="flaticon-fullscreen"></span>
                                          </a>
                                          <a href="">
                                            <span className="flaticon-new-tab"></span>
                                          </a>
                                          <a href="">
                                            <span className="flaticon-like"></span>
                                          </a>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div
                                className="owl-item active"
                                style={{ width: "279px", marginright: "30px" }}
                              >
                                <div className="item">
                                  <div className="listing-style1">
                                    <div className="list-thumb">
                                      <img
                                        className="w-100"
                                        src="/g1-1.jpg"
                                        alt=""
                                      />
                                      <div className="list-tag fz12">
                                        <span className="flaticon-electricity me-2"></span>
                                        FEATURED
                                      </div>
                                      <div className="list-price">
                                        $84,000 / <span>mo</span>
                                      </div>
                                    </div>
                                    <div className="list-content pb-2">
                                      <h6 className="list-title">
                                        <a href="page-property-single-v1.html">
                                          Equestrian Family Home
                                        </a>
                                      </h6>
                                      <p className="list-text">
                                        California City, CA, USA
                                      </p>
                                      <div className="list-meta d-flex align-items-center">
                                        <a className="me-2" href="">
                                          <span className="flaticon-bed"></span>
                                          3 bed
                                        </a>
                                        <a className="me-2" href="">
                                          <span className="flaticon-shower"></span>
                                          4 bath
                                        </a>
                                        <a className="me-2" href="">
                                          <span className="flaticon-expand"></span>
                                          1200 sqft
                                        </a>
                                      </div>
                                      <hr className="mt-2 mb-2" />
                                      <div className="list-meta2 d-flex justify-content-between align-items-center">
                                        <span className="for-what">
                                          For Rent
                                        </span>
                                        <div className="icons d-flex align-items-center">
                                          <a href="">
                                            <span className="flaticon-fullscreen"></span>
                                          </a>
                                          <a href="">
                                            <span className="flaticon-new-tab"></span>
                                          </a>
                                          <a href="">
                                            <span className="flaticon-like"></span>
                                          </a>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div
                                className="owl-item active"
                                style={{ width: "279px", marginright: "30px" }}
                              >
                                <div className="item">
                                  <div className="listing-style1">
                                    <div className="list-thumb">
                                      <img
                                        className="w-100"
                                        src="/g1-2.jpg"
                                        alt=""
                                      />
                                      <div className="list-price">
                                        $12,000 / <span>mo</span>
                                      </div>
                                    </div>
                                    <div className="list-content pb-2">
                                      <h6 className="list-title">
                                        <a href="page-property-single-v1.html">
                                          Luxury villa in Rego Park
                                        </a>
                                      </h6>
                                      <p className="list-text">
                                        California City, CA, USA
                                      </p>
                                      <div className="list-meta d-flex align-items-center">
                                        <a className="me-2" href="">
                                          <span className="flaticon-bed"></span>
                                          3 bed
                                        </a>
                                        <a className="me-2" href="">
                                          <span className="flaticon-shower"></span>
                                          4 bath
                                        </a>
                                        <a className="me-2" href="">
                                          <span className="flaticon-expand"></span>
                                          1200 sqft
                                        </a>
                                      </div>
                                      <hr className="mt-2 mb-2" />
                                      <div className="list-meta2 d-flex justify-content-between align-items-center">
                                        <span className="for-what">
                                          For Rent
                                        </span>
                                        <div className="icons d-flex align-items-center">
                                          <a href="">
                                            <span className="flaticon-fullscreen"></span>
                                          </a>
                                          <a href="">
                                            <span className="flaticon-new-tab"></span>
                                          </a>
                                          <a href="">
                                            <span className="flaticon-like"></span>
                                          </a>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div
                                className="owl-item active"
                                style={{ width: "279px", marginright: "30px" }}
                              >
                                <div className="item">
                                  <div className="listing-style1">
                                    <div className="list-thumb">
                                      <img
                                        className="w-100"
                                        src="/g1-3.jpg"
                                        alt=""
                                      />
                                      <div className="list-price">
                                        $19,000 / <span>mo</span>
                                      </div>
                                    </div>
                                    <div className="list-content pb-2">
                                      <h6 className="list-title">
                                        <a href="page-property-single-v1.html">
                                          Villa on Hollywood Boulevard
                                        </a>
                                      </h6>
                                      <p className="list-text">
                                        California City, CA, USA
                                      </p>
                                      <div className="list-meta d-flex align-items-center">
                                        <a className="me-2" href="">
                                          <span className="flaticon-bed"></span>
                                          3 bed
                                        </a>
                                        <a className="me-2" href="">
                                          <span className="flaticon-shower"></span>
                                          4 bath
                                        </a>
                                        <a className="me-2" href="">
                                          <span className="flaticon-expand"></span>
                                          1200 sqft
                                        </a>
                                      </div>
                                      <hr className="mt-2 mb-2" />
                                      <div className="list-meta2 d-flex justify-content-between align-items-center">
                                        <span className="for-what">
                                          For Rent
                                        </span>
                                        <div className="icons d-flex align-items-center">
                                          <a href="">
                                            <span className="flaticon-fullscreen"></span>
                                          </a>
                                          <a href="">
                                            <span className="flaticon-new-tab"></span>
                                          </a>
                                          <a href="">
                                            <span className="flaticon-like"></span>
                                          </a>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div
                                className="owl-item active"
                                style={{ width: "279px", marginright: "30px" }}
                              >
                                <div className="item">
                                  <div className="listing-style1">
                                    <div className="list-thumb">
                                      <img
                                        className="w-100"
                                        src="/g1-4.jpg"
                                        alt=""
                                      />
                                      <div className="list-price">
                                        $17,000 / <span>mo</span>
                                      </div>
                                    </div>
                                    <div className="list-content pb-2">
                                      <h6 className="list-title">
                                        <a href="page-property-single-v1.html">
                                          Villa on Hollywood Boulevard
                                        </a>
                                      </h6>
                                      <p className="list-text">
                                        California City, CA, USA
                                      </p>
                                      <div className="list-meta d-flex align-items-center">
                                        <a className="me-2" href="">
                                          <span className="flaticon-bed"></span>
                                          3 bed
                                        </a>
                                        <a className="me-2" href="">
                                          <span className="flaticon-shower"></span>
                                          4 bath
                                        </a>
                                        <a className="me-2" href="">
                                          <span className="flaticon-expand"></span>
                                          1200 sqft
                                        </a>
                                      </div>
                                      <hr className="mt-2 mb-2" />
                                      <div className="list-meta2 d-flex justify-content-between align-items-center">
                                        <span className="for-what">
                                          For Rent
                                        </span>
                                        <div className="icons d-flex align-items-center">
                                          <a href="">
                                            <span className="flaticon-fullscreen"></span>
                                          </a>
                                          <a href="">
                                            <span className="flaticon-new-tab"></span>
                                          </a>
                                          <a href="">
                                            <span className="flaticon-like"></span>
                                          </a>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div
                                className="owl-item cloned"
                                style={{ width: "279px", marginright: "30px" }}
                              >
                                <div className="item">
                                  <div className="listing-style1">
                                    <div className="list-thumb">
                                      <img
                                        className="w-100"
                                        src="/g1-1.jpg"
                                        alt=""
                                      />
                                      <div className="list-tag fz12">
                                        <span className="flaticon-electricity me-2"></span>
                                        FEATURED
                                      </div>
                                      <div className="list-price">
                                        $84,000 / <span>mo</span>
                                      </div>
                                    </div>
                                    <div className="list-content pb-2">
                                      <h6 className="list-title">
                                        <a href="page-property-single-v1.html">
                                          Equestrian Family Home
                                        </a>
                                      </h6>
                                      <p className="list-text">
                                        California City, CA, USA
                                      </p>
                                      <div className="list-meta d-flex align-items-center">
                                        <a className="me-2" href="">
                                          <span className="flaticon-bed"></span>
                                          3 bed
                                        </a>
                                        <a className="me-2" href="">
                                          <span className="flaticon-shower"></span>
                                          4 bath
                                        </a>
                                        <a className="me-2" href="">
                                          <span className="flaticon-expand"></span>
                                          1200 sqft
                                        </a>
                                      </div>
                                      <hr className="mt-2 mb-2" />
                                      <div className="list-meta2 d-flex justify-content-between align-items-center">
                                        <span className="for-what">
                                          For Rent
                                        </span>
                                        <div className="icons d-flex align-items-center">
                                          <a href="">
                                            <span className="flaticon-fullscreen"></span>
                                          </a>
                                          <a href="">
                                            <span className="flaticon-new-tab"></span>
                                          </a>
                                          <a href="">
                                            <span className="flaticon-like"></span>
                                          </a>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div
                                className="owl-item cloned"
                                style={{ width: "279px", marginright: "30px" }}
                              >
                                <div className="item">
                                  <div className="listing-style1">
                                    <div className="list-thumb">
                                      <img
                                        className="w-100"
                                        src="/g1-2.jpg"
                                        alt=""
                                      />
                                      <div className="list-price">
                                        $12,000 / <span>mo</span>
                                      </div>
                                    </div>
                                    <div className="list-content pb-2">
                                      <h6 className="list-title">
                                        <a href="page-property-single-v1.html">
                                          Luxury villa in Rego Park
                                        </a>
                                      </h6>
                                      <p className="list-text">
                                        California City, CA, USA
                                      </p>
                                      <div className="list-meta d-flex align-items-center">
                                        <a className="me-2" href="">
                                          <span className="flaticon-bed"></span>
                                          3 bed
                                        </a>
                                        <a className="me-2" href="">
                                          <span className="flaticon-shower"></span>
                                          4 bath
                                        </a>
                                        <a className="me-2" href="">
                                          <span className="flaticon-expand"></span>
                                          1200 sqft
                                        </a>
                                      </div>
                                      <hr className="mt-2 mb-2" />
                                      <div className="list-meta2 d-flex justify-content-between align-items-center">
                                        <span className="for-what">
                                          For Rent
                                        </span>
                                        <div className="icons d-flex align-items-center">
                                          <a href="">
                                            <span className="flaticon-fullscreen"></span>
                                          </a>
                                          <a href="">
                                            <span className="flaticon-new-tab"></span>
                                          </a>
                                          <a href="">
                                            <span className="flaticon-like"></span>
                                          </a>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div
                                className="owl-item cloned"
                                style={{ width: "279px", marginright: "30px" }}
                              >
                                <div className="item">
                                  <div className="listing-style1">
                                    <div className="list-thumb">
                                      <img
                                        className="w-100"
                                        src="/g1-3.jpg"
                                        alt=""
                                      />
                                      <div className="list-price">
                                        $19,000 / <span>mo</span>
                                      </div>
                                    </div>
                                    <div className="list-content pb-2">
                                      <h6 className="list-title">
                                        <a href="page-property-single-v1.html">
                                          Villa on Hollywood Boulevard
                                        </a>
                                      </h6>
                                      <p className="list-text">
                                        California City, CA, USA
                                      </p>
                                      <div className="list-meta d-flex align-items-center">
                                        <a className="me-2" href="">
                                          <span className="flaticon-bed"></span>
                                          3 bed
                                        </a>
                                        <a className="me-2" href="">
                                          <span className="flaticon-shower"></span>
                                          4 bath
                                        </a>
                                        <a className="me-2" href="">
                                          <span className="flaticon-expand"></span>
                                          1200 sqft
                                        </a>
                                      </div>
                                      <hr className="mt-2 mb-2" />
                                      <div className="list-meta2 d-flex justify-content-between align-items-center">
                                        <span className="for-what">
                                          For Rent
                                        </span>
                                        <div className="icons d-flex align-items-center">
                                          <a href="">
                                            <span className="flaticon-fullscreen"></span>
                                          </a>
                                          <a href="">
                                            <span className="flaticon-new-tab"></span>
                                          </a>
                                          <a href="">
                                            <span className="flaticon-like"></span>
                                          </a>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div
                                className="owl-item cloned"
                                style={{ width: "279px", marginright: "30px" }}
                              >
                                <div className="item">
                                  <div className="listing-style1">
                                    <div className="list-thumb">
                                      <img
                                        className="w-100"
                                        src="/g1-4.jpg"
                                        alt=""
                                      />
                                      <div className="list-price">
                                        $17,000 / <span>mo</span>
                                      </div>
                                    </div>
                                    <div className="list-content pb-2">
                                      <h6 className="list-title">
                                        <a href="page-property-single-v1.html">
                                          Villa on Hollywood Boulevard
                                        </a>
                                      </h6>
                                      <p className="list-text">
                                        California City, CA, USA
                                      </p>
                                      <div className="list-meta d-flex align-items-center">
                                        <a className="me-2" href="">
                                          <span className="flaticon-bed"></span>
                                          3 bed
                                        </a>
                                        <a className="me-2" href="">
                                          <span className="flaticon-shower"></span>
                                          4 bath
                                        </a>
                                        <a className="me-2" href="">
                                          <span className="flaticon-expand"></span>
                                          1200 sqft
                                        </a>
                                      </div>
                                      <hr className="mt-2 mb-2" />
                                      <div className="list-meta2 d-flex justify-content-between align-items-center">
                                        <span className="for-what">
                                          For Rent
                                        </span>
                                        <div className="icons d-flex align-items-center">
                                          <a href="">
                                            <span className="flaticon-fullscreen"></span>
                                          </a>
                                          <a href="">
                                            <span className="flaticon-new-tab"></span>
                                          </a>
                                          <a href="">
                                            <span className="flaticon-like"></span>
                                          </a>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="owl-nav disabled">
                            <button
                              type="button"
                              role="presentation"
                              className="owl-prev"
                            >
                              <i className="far fa-arrow-left-long"></i>
                            </button>
                            <button
                              type="button"
                              role="presentation"
                              className="owl-next"
                            >
                              <i className="far fa-arrow-right-long"></i>
                            </button>
                          </div>
                          <div className="owl-dots disabled">
                            <button role="button" className="owl-dot active">
                              <span></span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    className="tab-pane fade"
                    id="pills-profile"
                    role="tabpanel"
                    aria-labelledby="pills-profile-tab"
                  >
                    <div className="row">
                      <div className="col-lg-12">
                        <div className="dots_none nav_none slider-dib-sm slider-4-grid3 vam_nav_style owl-theme owl-carousel owl-loaded owl-drag">
                          <div className="owl-stage-outer">
                            <div
                              className="owl-stage"
                              style={{
                                transform: "translate3d(0px, 0px, 0px)",
                                transition: "all",
                              }}
                            >
                              <div className="owl-item">
                                <div className="item">
                                  <div className="listing-style1">
                                    <div className="list-thumb">
                                      <img
                                        className="w-100"
                                        src="/g1-1.jpg"
                                        alt=""
                                      />
                                      <div className="list-tag fz12">
                                        <span className="flaticon-electricity me-2"></span>
                                        FEATURED
                                      </div>
                                      <div className="list-price">
                                        $84,000 / <span>mo</span>
                                      </div>
                                    </div>
                                    <div className="list-content pb-2">
                                      <h6 className="list-title">
                                        <a href="page-property-single-v1.html">
                                          Equestrian Family Home
                                        </a>
                                      </h6>
                                      <p className="list-text">
                                        California City, CA, USA
                                      </p>
                                      <div className="list-meta d-flex align-items-center">
                                        <a className="me-2" href="">
                                          <span className="flaticon-bed"></span>
                                          3 bed
                                        </a>
                                        <a className="me-2" href="">
                                          <span className="flaticon-shower"></span>
                                          4 bath
                                        </a>
                                        <a className="me-2" href="">
                                          <span className="flaticon-expand"></span>
                                          1200 sqft
                                        </a>
                                      </div>
                                      <hr className="mt-2 mb-2" />
                                      <div className="list-meta2 d-flex justify-content-between align-items-center">
                                        <span className="for-what">
                                          For Rent
                                        </span>
                                        <div className="icons d-flex align-items-center">
                                          <a href="">
                                            <span className="flaticon-fullscreen"></span>
                                          </a>
                                          <a href="">
                                            <span className="flaticon-new-tab"></span>
                                          </a>
                                          <a href="">
                                            <span className="flaticon-like"></span>
                                          </a>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="owl-item">
                                <div className="item">
                                  <div className="listing-style1">
                                    <div className="list-thumb">
                                      <img
                                        className="w-100"
                                        src="/g1-2.jpg"
                                        alt=""
                                      />
                                      <div className="list-price">
                                        $12,000 / <span>mo</span>
                                      </div>
                                    </div>
                                    <div className="list-content pb-2">
                                      <h6 className="list-title">
                                        <a href="page-property-single-v1.html">
                                          Luxury villa in Rego Park
                                        </a>
                                      </h6>
                                      <p className="list-text">
                                        California City, CA, USA
                                      </p>
                                      <div className="list-meta d-flex align-items-center">
                                        <a className="me-2" href="">
                                          <span className="flaticon-bed"></span>
                                          3 bed
                                        </a>
                                        <a className="me-2" href="">
                                          <span className="flaticon-shower"></span>
                                          4 bath
                                        </a>
                                        <a className="me-2" href="">
                                          <span className="flaticon-expand"></span>
                                          1200 sqft
                                        </a>
                                      </div>
                                      <hr className="mt-2 mb-2" />
                                      <div className="list-meta2 d-flex justify-content-between align-items-center">
                                        <span className="for-what">
                                          For Rent
                                        </span>
                                        <div className="icons d-flex align-items-center">
                                          <a href="">
                                            <span className="flaticon-fullscreen"></span>
                                          </a>
                                          <a href="">
                                            <span className="flaticon-new-tab"></span>
                                          </a>
                                          <a href="">
                                            <span className="flaticon-like"></span>
                                          </a>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="owl-item">
                                <div className="item">
                                  <div className="listing-style1">
                                    <div className="list-thumb">
                                      <img
                                        className="w-100"
                                        src="/g1-3.jpg"
                                        alt=""
                                      />
                                      <div className="list-price">
                                        $19,000 / <span>mo</span>
                                      </div>
                                    </div>
                                    <div className="list-content pb-2">
                                      <h6 className="list-title">
                                        <a href="page-property-single-v1.html">
                                          Villa on Hollywood Boulevard
                                        </a>
                                      </h6>
                                      <p className="list-text">
                                        California City, CA, USA
                                      </p>
                                      <div className="list-meta d-flex align-items-center">
                                        <a className="me-2" href="">
                                          <span className="flaticon-bed"></span>
                                          3 bed
                                        </a>
                                        <a className="me-2" href="">
                                          <span className="flaticon-shower"></span>
                                          4 bath
                                        </a>
                                        <a className="me-2" href="">
                                          <span className="flaticon-expand"></span>
                                          1200 sqft
                                        </a>
                                      </div>
                                      <hr className="mt-2 mb-2" />
                                      <div className="list-meta2 d-flex justify-content-between align-items-center">
                                        <span className="for-what">
                                          For Rent
                                        </span>
                                        <div className="icons d-flex align-items-center">
                                          <a href="">
                                            <span className="flaticon-fullscreen"></span>
                                          </a>
                                          <a href="">
                                            <span className="flaticon-new-tab"></span>
                                          </a>
                                          <a href="">
                                            <span className="flaticon-like"></span>
                                          </a>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="owl-item">
                                <div className="item">
                                  <div className="listing-style1">
                                    <div className="list-thumb">
                                      <img
                                        className="w-100"
                                        src="/g1-4.jpg"
                                        alt=""
                                      />
                                      <div className="list-price">
                                        $17,000 / <span>mo</span>
                                      </div>
                                    </div>
                                    <div className="list-content pb-2">
                                      <h6 className="list-title">
                                        <a href="page-property-single-v1.html">
                                          Villa on Hollywood Boulevard
                                        </a>
                                      </h6>
                                      <p className="list-text">
                                        California City, CA, USA
                                      </p>
                                      <div className="list-meta d-flex align-items-center">
                                        <a className="me-2" href="">
                                          <span className="flaticon-bed"></span>
                                          3 bed
                                        </a>
                                        <a className="me-2" href="">
                                          <span className="flaticon-shower"></span>
                                          4 bath
                                        </a>
                                        <a className="me-2" href="">
                                          <span className="flaticon-expand"></span>
                                          1200 sqft
                                        </a>
                                      </div>
                                      <hr className="mt-2 mb-2" />
                                      <div className="list-meta2 d-flex justify-content-between align-items-center">
                                        <span className="for-what">
                                          For Rent
                                        </span>
                                        <div className="icons d-flex align-items-center">
                                          <a href="">
                                            <span className="flaticon-fullscreen"></span>
                                          </a>
                                          <a href="">
                                            <span className="flaticon-new-tab"></span>
                                          </a>
                                          <a href="">
                                            <span className="flaticon-like"></span>
                                          </a>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="owl-nav disabled">
                            <button
                              type="button"
                              role="presentation"
                              className="owl-prev"
                            >
                              <i className="far fa-arrow-left-long"></i>
                            </button>
                            <button
                              type="button"
                              role="presentation"
                              className="owl-next"
                            >
                              <i className="far fa-arrow-right-long"></i>
                            </button>
                          </div>
                          <div className="owl-dots disabled">
                            <button role="button" className="owl-dot active">
                              <span></span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="d-grid d-md-block text-center mt30 mt0-md">
                  <a
                    href="page-grid-default-v1.html"
                    className="ud-btn btn-thm"
                  >
                    See All Properties
                    <i className="fal fa-arrow-right-long"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* =======================Our Testimonials======================  */}
        <section className="pb100 pb50-md bgc-thm-light">
          <div className="container">
            <div className="row">
              <div
                className="col-lg-6 wow fadeInUp"
                data-wow-delay="00ms"
                style={{
                  visibility: "visible",
                  animationdelay: "0ms",
                  animationname: "fadeInUp",
                }}
              >
                <div className="main-title">
                  <h2 className="title">People Love Living with Realton</h2>
                  <p className="paragraph">
                    Aliquam lacinia diam quis lacus euismod
                  </p>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-lg-12">
                <div
                  className="testimonial-slider navi_pagi_top_right slider-3-grid owl-carousel owl-theme wow fadeInUp owl-loaded owl-drag"
                  data-wow-delay="300ms"
                  style={{
                    visibility: "visible",
                    animationdelay: "300ms",
                    animationname: "fadeInUp",
                  }}
                >
                  <div className="owl-stage-outer">
                    <div
                      className="owl-stage"
                      style={{
                        transform: "translate3d(-1236px, 0px, 0px)",
                        transition: "all",
                        width: "4532px",
                      }}
                    >
                      <div
                        className="owl-item cloned"
                        style={{ width: "382px", marginight: "30px" }}
                      >
                        <div className="item">
                          <div className="testimonial-style1 position-relative">
                            <div className="testimonial-content">
                              <h5 className="title">Great Work</h5>
                              <span className="icon fas fa-quote-left"></span>
                              <p className="text">
                                “Amazing design, easy to customize and a design
                                quality superlative account on its cloud
                                platform for the optimized performance. And we
                                didn’t on our original designs.”
                              </p>
                              <div className="testimonial-review">
                                <a className="me-1" href="">
                                  <i className="fas fa-star"></i>
                                </a>
                                <a className="me-1" href="">
                                  <i className="fas fa-star"></i>
                                </a>
                                <a className="me-1" href="">
                                  <i className="fas fa-star"></i>
                                </a>
                                <a className="me-1" href="">
                                  <i className="fas fa-star"></i>
                                </a>
                                <a href="">
                                  <i className="fas fa-star"></i>
                                </a>
                              </div>
                            </div>
                            <div className="thumb d-flex align-items-center">
                              <div className="flex-shrink-0">
                                <img
                                  className="wa"
                                  src="images/testimonials/testimonial-3.png"
                                  alt=""
                                />
                              </div>
                              <div className="flex-grow-1 ms-3">
                                <h6 className="mb-0">Dianne Russell</h6>
                                <p className="mb-0">Facebook</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="owl-item cloned"
                        style={{ width: "382px", marginright: "30px" }}
                      >
                        <div className="item">
                          <div className="testimonial-style1 position-relative">
                            <div className="testimonial-content">
                              <h5 className="title">Great Work</h5>
                              <span className="icon fas fa-quote-left"></span>
                              <p className="text">
                                “Amazing design, easy to customize and a design
                                quality superlative account on its cloud
                                platform for the optimized performance. And we
                                didn’t on our original designs.”
                              </p>
                              <div className="testimonial-review">
                                <a className="me-1" href="">
                                  <i className="fas fa-star"></i>
                                </a>
                                <a className="me-1" href="">
                                  <i className="fas fa-star"></i>
                                </a>
                                <a className="me-1" href="">
                                  <i className="fas fa-star"></i>
                                </a>
                                <a className="me-1" href="">
                                  <i className="fas fa-star"></i>
                                </a>
                                <a href="">
                                  <i className="fas fa-star"></i>
                                </a>
                              </div>
                            </div>
                            <div className="thumb d-flex align-items-center">
                              <div className="flex-shrink-0">
                                <img
                                  className="wa"
                                  src="images/testimonials/testimonial-3.png"
                                  alt=""
                                />
                              </div>
                              <div className="flex-grow-1 ms-3">
                                <h6 className="mb-0">Dianne Russell</h6>
                                <p className="mb-0">Facebook</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="owl-item cloned"
                        style={{ width: "382px", marginright: "30px" }}
                      >
                        <div className="item">
                          <div className="testimonial-style1 position-relative">
                            <div className="testimonial-content">
                              <h5 className="title">Great Work</h5>
                              <span className="icon fas fa-quote-left"></span>
                              <p className="text">
                                “Amazing design, easy to customize and a design
                                quality superlative account on its cloud
                                platform for the optimized performance. And we
                                didn’t on our original designs.”
                              </p>
                              <div className="testimonial-review">
                                <a className="me-1" href="">
                                  <i className="fas fa-star"></i>
                                </a>
                                <a className="me-1" href="">
                                  <i className="fas fa-star"></i>
                                </a>
                                <a className="me-1" href="">
                                  <i className="fas fa-star"></i>
                                </a>
                                <a className="me-1" href="">
                                  <i className="fas fa-star"></i>
                                </a>
                                <a href="">
                                  <i className="fas fa-star"></i>
                                </a>
                              </div>
                            </div>
                            <div className="thumb d-flex align-items-center">
                              <div className="flex-shrink-0">
                                <img
                                  className="wa"
                                  src="images/testimonials/testimonial-3.png"
                                  alt=""
                                />
                              </div>
                              <div className="flex-grow-1 ms-3">
                                <h6 className="mb-0">Dianne Russell</h6>
                                <p className="mb-0">Facebook</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="owl-item active"
                        style={{ width: "382px", marginright: "30px" }}
                      >
                        <div className="item">
                          <div className="testimonial-style1 position-relative">
                            <div className="testimonial-content">
                              <h5 className="title">Great Work</h5>
                              <span className="icon fas fa-quote-left"></span>
                              <p className="text">
                                “Amazing design, easy to customize and a design
                                quality superlative account on its cloud
                                platform for the optimized performance. And we
                                didn’t on our original designs.”
                              </p>
                              <div className="testimonial-review">
                                <a className="me-1" href="">
                                  <i className="fas fa-star"></i>
                                </a>
                                <a className="me-1" href="">
                                  <i className="fas fa-star"></i>
                                </a>
                                <a className="me-1" href="">
                                  <i className="fas fa-star"></i>
                                </a>
                                <a className="me-1" href="">
                                  <i className="fas fa-star"></i>
                                </a>
                                <a href="">
                                  <i className="fas fa-star"></i>
                                </a>
                              </div>
                            </div>
                            <div className="thumb d-flex align-items-center">
                              <div className="flex-shrink-0">
                                <img
                                  className="wa"
                                  src="images/testimonials/testimonial-1.png"
                                  alt=""
                                />
                              </div>
                              <div className="flex-grow-1 ms-3">
                                <h6 className="mb-0">Leslie Alexander</h6>
                                <p className="mb-0">Nintendo</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="owl-item active"
                        style={{ width: "382px", marginright: "30px" }}
                      >
                        <div className="item">
                          <div className="testimonial-style1 position-relative">
                            <div className="testimonial-content">
                              <h5 className="title">Great Work</h5>
                              <span className="icon fas fa-quote-left"></span>
                              <p className="text">
                                “Amazing design, easy to customize and a design
                                quality superlative account on its cloud
                                platform for the optimized performance. And we
                                didn’t on our original designs.”
                              </p>
                              <div className="testimonial-review">
                                <a className="me-1" href="">
                                  <i className="fas fa-star"></i>
                                </a>
                                <a className="me-1" href="">
                                  <i className="fas fa-star"></i>
                                </a>
                                <a className="me-1" href="">
                                  <i className="fas fa-star"></i>
                                </a>
                                <a className="me-1" href="">
                                  <i className="fas fa-star"></i>
                                </a>
                                <a href="">
                                  <i className="fas fa-star"></i>
                                </a>
                              </div>
                            </div>
                            <div className="thumb d-flex align-items-center">
                              <div className="flex-shrink-0">
                                <img
                                  className="wa"
                                  src="images/testimonials/testimonial-2.png"
                                  alt=""
                                />
                              </div>
                              <div className="flex-grow-1 ms-3">
                                <h6 className="mb-0">Floyd Miles</h6>
                                <p className="mb-0">Bank of America</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="owl-item active"
                        style={{ width: "382px", marginright: "30px" }}
                      >
                        <div className="item">
                          <div className="testimonial-style1 position-relative">
                            <div className="testimonial-content">
                              <h5 className="title">Great Work</h5>
                              <span className="icon fas fa-quote-left"></span>
                              <p className="text">
                                “Amazing design, easy to customize and a design
                                quality superlative account on its cloud
                                platform for the optimized performance. And we
                                didn’t on our original designs.”
                              </p>
                              <div className="testimonial-review">
                                <a className="me-1" href="">
                                  <i className="fas fa-star"></i>
                                </a>
                                <a className="me-1" href="">
                                  <i className="fas fa-star"></i>
                                </a>
                                <a className="me-1" href="">
                                  <i className="fas fa-star"></i>
                                </a>
                                <a className="me-1" href="">
                                  <i className="fas fa-star"></i>
                                </a>
                                <a href="">
                                  <i className="fas fa-star"></i>
                                </a>
                              </div>
                            </div>
                            <div className="thumb d-flex align-items-center">
                              <div className="flex-shrink-0">
                                <img
                                  className="wa"
                                  src="images/testimonials/testimonial-3.png"
                                  alt=""
                                />
                              </div>
                              <div className="flex-grow-1 ms-3">
                                <h6 className="mb-0">Dianne Russell</h6>
                                <p className="mb-0">Facebook</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="owl-item"
                        style={{ width: "382px", marginright: "30px" }}
                      >
                        <div className="item">
                          <div className="testimonial-style1 position-relative">
                            <div className="testimonial-content">
                              <h5 className="title">Great Work</h5>
                              <span className="icon fas fa-quote-left"></span>
                              <p className="text">
                                “Amazing design, easy to customize and a design
                                quality superlative account on its cloud
                                platform for the optimized performance. And we
                                didn’t on our original designs.”
                              </p>
                              <div className="testimonial-review">
                                <a className="me-1" href="">
                                  <i className="fas fa-star"></i>
                                </a>
                                <a className="me-1" href="">
                                  <i className="fas fa-star"></i>
                                </a>
                                <a className="me-1" href="">
                                  <i className="fas fa-star"></i>
                                </a>
                                <a className="me-1" href="">
                                  <i className="fas fa-star"></i>
                                </a>
                                <a href="">
                                  <i className="fas fa-star"></i>
                                </a>
                              </div>
                            </div>
                            <div className="thumb d-flex align-items-center">
                              <div className="flex-shrink-0">
                                <img
                                  className="wa"
                                  src="images/testimonials/testimonial-3.png"
                                  alt=""
                                />
                              </div>
                              <div className="flex-grow-1 ms-3">
                                <h6 className="mb-0">Dianne Russell</h6>
                                <p className="mb-0">Facebook</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="owl-item"
                        style={{ width: "382px", marginright: "30px" }}
                      >
                        <div className="item">
                          <div className="testimonial-style1 position-relative">
                            <div className="testimonial-content">
                              <h5 className="title">Great Work</h5>
                              <span className="icon fas fa-quote-left"></span>
                              <p className="text">
                                “Amazing design, easy to customize and a design
                                quality superlative account on its cloud
                                platform for the optimized performance. And we
                                didn’t on our original designs.”
                              </p>
                              <div className="testimonial-review">
                                <a className="me-1" href="">
                                  <i className="fas fa-star"></i>
                                </a>
                                <a className="me-1" href="">
                                  <i className="fas fa-star"></i>
                                </a>
                                <a className="me-1" href="">
                                  <i className="fas fa-star"></i>
                                </a>
                                <a className="me-1" href="">
                                  <i className="fas fa-star"></i>
                                </a>
                                <a href="">
                                  <i className="fas fa-star"></i>
                                </a>
                              </div>
                            </div>
                            <div className="thumb d-flex align-items-center">
                              <div className="flex-shrink-0">
                                <img
                                  className="wa"
                                  src="images/testimonials/testimonial-3.png"
                                  alt=""
                                />
                              </div>
                              <div className="flex-grow-1 ms-3">
                                <h6 className="mb-0">Dianne Russell</h6>
                                <p className="mb-0">Facebook</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="owl-item cloned"
                        style={{ width: "382px", marginright: "30px" }}
                      >
                        <div className="item">
                          <div className="testimonial-style1 position-relative">
                            <div className="testimonial-content">
                              <h5 className="title">Great Work</h5>
                              <span className="icon fas fa-quote-left"></span>
                              <p className="text">
                                “Amazing design, easy to customize and a design
                                quality superlative account on its cloud
                                platform for the optimized performance. And we
                                didn’t on our original designs.”
                              </p>
                              <div className="testimonial-review">
                                <a className="me-1" href="">
                                  <i className="fas fa-star"></i>
                                </a>
                                <a className="me-1" href="">
                                  <i className="fas fa-star"></i>
                                </a>
                                <a className="me-1" href="">
                                  <i className="fas fa-star"></i>
                                </a>
                                <a className="me-1" href="">
                                  <i className="fas fa-star"></i>
                                </a>
                                <a href="">
                                  <i className="fas fa-star"></i>
                                </a>
                              </div>
                            </div>
                            <div className="thumb d-flex align-items-center">
                              <div className="flex-shrink-0">
                                <img
                                  className="wa"
                                  src="images/testimonials/testimonial-1.png"
                                  alt=""
                                />
                              </div>
                              <div className="flex-grow-1 ms-3">
                                <h6 className="mb-0">Leslie Alexander</h6>
                                <p className="mb-0">Nintendo</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="owl-item cloned"
                        style={{ width: "382px", marginright: "30px" }}
                      >
                        <div className="item">
                          <div className="testimonial-style1 position-relative">
                            <div className="testimonial-content">
                              <h5 className="title">Great Work</h5>
                              <span className="icon fas fa-quote-left"></span>
                              <p className="text">
                                “Amazing design, easy to customize and a design
                                quality superlative account on its cloud
                                platform for the optimized performance. And we
                                didn’t on our original designs.”
                              </p>
                              <div className="testimonial-review">
                                <a className="me-1" href="">
                                  <i className="fas fa-star"></i>
                                </a>
                                <a className="me-1" href="">
                                  <i className="fas fa-star"></i>
                                </a>
                                <a className="me-1" href="">
                                  <i className="fas fa-star"></i>
                                </a>
                                <a className="me-1" href="">
                                  <i className="fas fa-star"></i>
                                </a>
                                <a href="">
                                  <i className="fas fa-star"></i>
                                </a>
                              </div>
                            </div>
                            <div className="thumb d-flex align-items-center">
                              <div className="flex-shrink-0">
                                <img
                                  className="wa"
                                  src="images/testimonials/testimonial-2.png"
                                  alt=""
                                />
                              </div>
                              <div className="flex-grow-1 ms-3">
                                <h6 className="mb-0">Floyd Miles</h6>
                                <p className="mb-0">Bank of America</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="owl-item cloned"
                        style={{ width: "382px", marginright: "30px" }}
                      >
                        <div className="item">
                          <div className="testimonial-style1 position-relative">
                            <div className="testimonial-content">
                              <h5 className="title">Great Work</h5>
                              <span className="icon fas fa-quote-left"></span>
                              <p className="text">
                                “Amazing design, easy to customize and a design
                                quality superlative account on its cloud
                                platform for the optimized performance. And we
                                didn’t on our original designs.”
                              </p>
                              <div className="testimonial-review">
                                <a className="me-1" href="">
                                  <i className="fas fa-star"></i>
                                </a>
                                <a className="me-1" href="">
                                  <i className="fas fa-star"></i>
                                </a>
                                <a className="me-1" href="">
                                  <i className="fas fa-star"></i>
                                </a>
                                <a className="me-1" href="">
                                  <i className="fas fa-star"></i>
                                </a>
                                <a href="">
                                  <i className="fas fa-star"></i>
                                </a>
                              </div>
                            </div>
                            <div className="thumb d-flex align-items-center">
                              <div className="flex-shrink-0">
                                <img
                                  className="wa"
                                  src="images/testimonials/testimonial-3.png"
                                  alt=""
                                />
                              </div>
                              <div className="flex-grow-1 ms-3">
                                <h6 className="mb-0">Dianne Russell</h6>
                                <p className="mb-0">Facebook</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="owl-nav">
                    <button
                      type="button"
                      role="presentation"
                      className="owl-prev"
                    >
                      <i className="far fa-arrow-left-long"></i>
                    </button>
                    <button
                      type="button"
                      role="presentation"
                      className="owl-next"
                    >
                      <i className="far fa-arrow-right-long"></i>
                    </button>
                  </div>
                  <div className="owl-dots">
                    <button role="button" className="owl-dot active">
                      <span></span>
                    </button>
                    <button role="button" className="owl-dot">
                      <span></span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* =========================Explore Apartment========================= */}
        <section className="pb90 pb20-md">
          <div className="container">
            <div className="row">
              <div
                className="col-lg-6 m-auto wow fadeInUp"
                data-wow-delay="00ms"
                style={{
                  visibility: "visible",
                  animationdelay: "0ms",
                  animationname: "fadeInUp",
                }}
              >
                <div className="main-title text-start text-md-center">
                  <h2 className="title">From Our Blog</h2>
                  <p className="paragraph">
                    Aliquam lacinia diam quis lacus euismod
                  </p>
                </div>
              </div>
            </div>
            <div
              className="row wow fadeInUp"
              data-wow-delay="300ms"
              style={{
                visibility: "visible",
                animationdelay: "300ms",
                animationname: "fadeInUp",
              }}
            >
              <div className="col-sm-6 col-lg-4">
                <div className="blog-style1">
                  <div className="blog-img">
                    <img
                      className="w-100"
                      public="/blog-1.jpg"
                      alt=""
                    />
                  </div>
                  <div className="blog-content">
                    <div className="date">
                      <span className="month">July</span>
                      <span className="day">28</span>
                    </div>
                    <a className="tag" href="">
                      Living Room
                    </a>
                    <h6 className="title mt-1">
                      <a href="page-blog-single.html">
                        Private Contemporary Home Balancing Openness
                      </a>
                    </h6>
                  </div>
                </div>
              </div>
              <div className="col-sm-6 col-lg-4">
                <div className="blog-style1">
                  <div className="blog-img">
                    <img
                      className="w-100"
                      public="/blog-2.jpg"
                      alt=""
                    />
                  </div>
                  <div className="blog-content">
                    <div className="date">
                      <span className="month">July</span>
                      <span className="day">28</span>
                    </div>
                    <a className="tag" href="">
                      Living Room
                    </a>
                    <h6 className="title mt-1">
                      <a href="page-blog-single.html">
                        Private Contemporary Home Balancing Openness
                      </a>
                    </h6>
                  </div>
                </div>
              </div>
              <div className="col-sm-6 col-lg-4">
                <div className="blog-style1">
                  <div className="blog-img">
                    <img
                      className="w-100"
                      public="/blog-3.jpg"
                      alt=""
                    />
                  </div>
                  <div className="blog-content">
                    <div className="date">
                      <span className="month">July</span>
                      <span className="day">28</span>
                    </div>
                    <a className="tag" href="">
                      Living Room
                    </a>
                    <h6 className="title mt-1">
                      <a href="page-blog-single.html">
                        Private Contemporary Home Balancing Openness
                      </a>
                    </h6>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* =========================Our Partners================================= */}
        <section className="our-partners pt0">
          <div className="container">
            <div className="row">
              <div
                className="col-lg-12 wow fadeInUp"
                style={{ visibility: "visible", animationname: "fadeInUp" }}
              >
                <div className="main-title text-center">
                  <h6>Trusted by the world’s best</h6>
                </div>
              </div>
              <div className="col-lg-12">
                <div
                  className="dots_none nav_none slider-dib-sm slider-6-grid owl-carousel owl-theme wow fadeInUp owl-loaded owl-drag"
                  data-wow-delay="300ms"
                  style={{
                    visibility: "visible",
                    animationdelay: "300ms",
                    animationname: "fadeInUp",
                  }}
                >
                  <div className="owl-stage-outer">
                    <div
                      className="owl-stage"
                      style={{
                        transform: "translate3d(-1236px, 0px, 0px)",
                        transition: "all",
                        width: "3708px",
                      }}
                    >
                      <div
                        className="owl-item cloned"
                        style={{ width: "176px", marginright: "30px" }}
                      >
                        <div className="item">
                          <div className="partner_item">
                            <img
                              className="wa m-auto"
                              src="images/partners/1.png"
                              alt="1.png"
                            />
                          </div>
                        </div>
                      </div>
                      <div
                        className="owl-item cloned"
                        style={{ width: "176px", marginright: "30px" }}
                      >
                        <div className="item">
                          <div className="partner_item">
                            <img
                              className="wa m-auto"
                              src="images/partners/2.png"
                              alt="2.png"
                            />
                          </div>
                        </div>
                      </div>
                      <div
                        className="owl-item cloned"
                        style={{ width: "176px", marginright: "30px" }}
                      >
                        <div className="item">
                          <div className="partner_item">
                            <img
                              className="wa m-auto"
                              src="images/partners/3.png"
                              alt="3.png"
                            />
                          </div>
                        </div>
                      </div>
                      <div
                        className="owl-item cloned"
                        style={{ width: "176px", marginright: "30px" }}
                      >
                        <div className="item">
                          <div className="partner_item">
                            <img
                              className="wa m-auto"
                              src="images/partners/4.png"
                              alt="4.png"
                            />
                          </div>
                        </div>
                      </div>
                      <div
                        className="owl-item cloned"
                        style={{ width: "176px", marginright: "30px" }}
                      >
                        <div className="item">
                          <div className="partner_item">
                            <img
                              className="wa m-auto"
                              src="images/partners/5.png"
                              alt="5.png"
                            />
                          </div>
                        </div>
                      </div>
                      <div
                        className="owl-item cloned"
                        style={{ width: "176px", marginright: "30px" }}
                      >
                        <div className="item">
                          <div className="partner_item">
                            <img
                              className="wa m-auto"
                              src="images/partners/6.png"
                              alt="6.png"
                            />
                          </div>
                        </div>
                      </div>
                      <div
                        className="owl-item active"
                        style={{ width: "176px", marginright: "30px" }}
                      >
                        <div className="item">
                          <div className="partner_item">
                            <img
                              className="wa m-auto"
                              src="images/partners/1.png"
                              alt="1.png"
                            />
                          </div>
                        </div>
                      </div>
                      <div
                        className="owl-item active"
                        style={{ width: "176px", marginright: "30px" }}
                      >
                        <div className="item">
                          <div className="partner_item">
                            <img
                              className="wa m-auto"
                              src="images/partners/2.png"
                              alt="2.png"
                            />
                          </div>
                        </div>
                      </div>
                      <div
                        className="owl-item active"
                        style={{ width: "176px", marginright: "30px" }}
                      >
                        <div className="item">
                          <div className="partner_item">
                            <img
                              className="wa m-auto"
                              src="images/partners/3.png"
                              alt="3.png"
                            />
                          </div>
                        </div>
                      </div>
                      <div
                        className="owl-item active"
                        style={{ width: "176px", marginright: "30px" }}
                      >
                        <div className="item">
                          <div className="partner_item">
                            <img
                              className="wa m-auto"
                              src="images/partners/4.png"
                              alt="4.png"
                            />
                          </div>
                        </div>
                      </div>
                      <div
                        className="owl-item active"
                        style={{ width: "176px", marginright: "30px" }}
                      >
                        <div className="item">
                          <div className="partner_item">
                            <img
                              className="wa m-auto"
                              src="images/partners/5.png"
                              alt="5.png"
                            />
                          </div>
                        </div>
                      </div>
                      <div
                        className="owl-item active"
                        style={{ width: "176px", marginright: "30px" }}
                      >
                        <div className="item">
                          <div className="partner_item">
                            <img
                              className="wa m-auto"
                              src="images/partners/6.png"
                              alt="6.png"
                            />
                          </div>
                        </div>
                      </div>
                      <div
                        className="owl-item cloned"
                        style={{ width: "176px", marginright: "30px" }}
                      >
                        <div className="item">
                          <div className="partner_item">
                            <img
                              className="wa m-auto"
                              src="images/partners/1.png"
                              alt="1.png"
                            />
                          </div>
                        </div>
                      </div>
                      <div
                        className="owl-item cloned"
                        style={{ width: "176px", marginright: "30px" }}
                      >
                        <div className="item">
                          <div className="partner_item">
                            <img
                              className="wa m-auto"
                              src="images/partners/2.png"
                              alt="2.png"
                            />
                          </div>
                        </div>
                      </div>
                      <div
                        className="owl-item cloned"
                        style={{ width: "176px", marginright: "30px" }}
                      >
                        <div className="item">
                          <div className="partner_item">
                            <img
                              className="wa m-auto"
                              src="images/partners/3.png"
                              alt="3.png"
                            />
                          </div>
                        </div>
                      </div>
                      <div
                        className="owl-item cloned"
                        style={{ width: "176px", marginright: "30px" }}
                      >
                        <div className="item">
                          <div className="partner_item">
                            <img
                              className="wa m-auto"
                              src="images/partners/4.png"
                              alt="4.png"
                            />
                          </div>
                        </div>
                      </div>
                      <div
                        className="owl-item cloned"
                        style={{ width: "176px", marginright: "30px" }}
                      >
                        <div className="item">
                          <div className="partner_item">
                            <img
                              className="wa m-auto"
                              src="images/partners/5.png"
                              alt="5.png"
                            />
                          </div>
                        </div>
                      </div>
                      <div
                        className="owl-item cloned"
                        style={{ width: "176px", marginright: "30px" }}
                      >
                        <div className="item">
                          <div className="partner_item">
                            <img
                              className="wa m-auto"
                              src="images/partners/6.png"
                              alt="6.png"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="owl-nav disabled">
                    <button
                      type="button"
                      role="presentation"
                      className="owl-prev"
                    >
                      <i className="far fa-arrow-left-long"></i>
                    </button>
                    <button
                      type="button"
                      role="presentation"
                      className="owl-next"
                    >
                      <i className="far fa-arrow-right-long"></i>
                    </button>
                  </div>
                  <div className="owl-dots disabled">
                    <button role="button" className="owl-dot active">
                      <span></span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* =========================Our CTA================================  */}
        <section className="our-cta pt0">
          <div className="cta-banner bgc-f7 mx-auto maxw1600 pt120 pt60-md pb120 pb60-md bdrs12 position-relative mx20-lg">
            <div className="img-box-5">
              <img
                className="img-1 spin-right"
                src="images/about/element-1.png"
                alt=""
              />
            </div>
            <div className="img-box-6">
              <img
                className="img-1 spin-left"
                src="images/about/element-1.png"
                alt=""
              />
            </div>
            <div className="container">
              <div className="row align-items-center">
                <div
                  className="col-lg-7 col-xl-6 wow fadeInLeft"
                  style={{ visibility: "visible", animationname: "fadeInLeft" }}
                >
                  <div className="cta-style1">
                    <h2 className="cta-title">
                      Need help? Talk to our expert.
                    </h2>
                    <p className="cta-text mb-0">
                      Talk to our experts or Browse through more properties.
                    </p>
                  </div>
                </div>
                <div
                  className="col-lg-5 col-xl-6 wow fadeInRight"
                  data-wow-delay="300ms"
                  style={{
                    visibility: "visible",
                    animationdelay: "300ms",
                    animationname: "fadeInRight",
                  }}
                >
                  <div className="cta-btns-style1 d-block d-sm-flex align-items-center justify-content-lg-end">
                    <a
                      href="page-contact.html"
                      className="ud-btn btn-transparent mr30 mr0-xs"
                    >
                      Contact Us<i className="fal fa-arrow-right-long"></i>
                    </a>
                    <a href="page-contact.html" className="ud-btn btn-dark">
                      <span className="flaticon-call vam pe-2"></span>920 851
                      9087
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* ========================= Our Footer================================  */}
        <section className="footer-style1 pt60 pb-0">
          <div className="container">
            <div className="row">
              <div className="col-lg-5">
                <div className="footer-widget mb-4 mb-lg-5">
                  <a className="footer-logo" href="index.html">
                    <img className="mb40" src="/header-logo.svg" alt="" />
                  </a>
                  <div className="row mb-4 mb-lg-5">
                    <div className="col-auto">
                      <div className="contact-info">
                        <p className="info-title">Total Free Customer Care</p>
                        <h6 className="info-phone">
                          <a href="+(0)-123-050-945-02">+(0) 123 050 945 02</a>
                        </h6>
                      </div>
                    </div>
                    <div className="col-auto">
                      <div className="contact-info">
                        <p className="info-title">Nee Live Support?</p>
                        <h6 className="info-mail">
                          <a href="mailto:hi@homez.com">hi@homez.com</a>
                        </h6>
                      </div>
                    </div>
                  </div>
                  <div className="app-widget">
                    <h5 className="title text-white mb10">Apps</h5>
                    <div className="row mb-4 mb-lg-5">
                      <div className="col-auto">
                        <a href="">
                          <div className="app-info d-flex align-items-center mb10">
                            <div className="flex-shrink-0">
                              <i className="fab fa-apple fz30 text-white"></i>
                            </div>
                            <div className="flex-grow-1 ml20">
                              <p className="app-text fz13 mb0">
                                Download on the
                              </p>
                              <h6 className="app-title text-white fz14">
                                Apple Store
                              </h6>
                            </div>
                          </div>
                        </a>
                      </div>
                      <div className="col-auto">
                        <a href="">
                          <div className="app-info d-flex align-items-center mb10">
                            <div className="flex-shrink-0">
                              <i className="fab fa-google-play fz30 text-white"></i>
                            </div>
                            <div className="flex-grow-1 ml20">
                              <p className="app-text fz13 mb0">Get in on</p>
                              <h6 className="app-title text-white fz14">
                                Google Play
                              </h6>
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="social-widget">
                    <h6 className="text-white mb20">
                      Follow us on social media
                    </h6>
                    <div className="social-style1">
                      <a href="">
                        <i className="fab fa-facebook-f list-inline-item"></i>
                      </a>
                      <a href="">
                        <i className="fab fa-twitter list-inline-item"></i>
                      </a>
                      <a href="">
                        <i className="fab fa-instagram list-inline-item"></i>
                      </a>
                      <a href="">
                        <i className="fab fa-linkedin-in list-inline-item"></i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-7">
                <div className="footer-widget mb-4 mb-lg-5">
                  <div className="mailchimp-widget mb-4 mb-lg-5">
                    <h6 className="title text-white mb20">
                      Keep Yourself Up to Date
                    </h6>
                    <div className="mailchimp-style1">
                      <input
                        type="email"
                        className="form-control"
                        placeholder="Your Email"
                      />
                      <button type="submit">Subscribe</button>
                    </div>
                  </div>
                  <div className="row justify-content-between">
                    <div className="col-auto">
                      <div className="link-style1 mb-3">
                        <h6 className="text-white mb25">Popular Search</h6>
                        <div className="link-list">
                          <a href="">Apartment for Rent</a>
                          <a href="">Apartment Low to hide</a>
                          <a href="">Offices for Buy</a>
                          <a href="">Offices for Rent</a>
                        </div>
                      </div>
                    </div>
                    <div className="col-auto">
                      <div className="link-style1 mb-3">
                        <h6 className="text-white mb25">Quick Links</h6>
                        <ul className="ps-0">
                          <li>
                            <a href="">Terms of Use</a>
                          </li>
                          <li>
                            <a href="">Privacy Policy</a>
                          </li>
                          <li>
                            <a href="">Pricing Plans</a>
                          </li>
                          <li>
                            <a href="">Our Services</a>
                          </li>
                          <li>
                            <a href="">Contact Support</a>
                          </li>
                          <li>
                            <a href="">Careers</a>
                          </li>
                          <li>
                            <a href="">FAQs</a>
                          </li>
                        </ul>
                      </div>
                    </div>
                    <div className="col-auto">
                      <div className="link-style1 mb-3">
                        <h6 className="text-white mb25">Discover</h6>
                        <ul className="ps-0">
                          <li>
                            <a href="">Miami</a>
                          </li>
                          <li>
                            <a href="">Los Angeles</a>
                          </li>
                          <li>
                            <a href="">Chicago</a>
                          </li>
                          <li>
                            <a href="">New York</a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="container white-bdrt1 py-4">
            <div className="row">
              <div className="col-sm-6">
                <div className="text-center text-lg-start">
                  <p className="copyright-text text-gray ff-heading">
                    © Homez - All rights reserved
                  </p>
                </div>
              </div>
              <div className="col-sm-6">
                <div className="text-center text-lg-end">
                  <p className="footer-menu ff-heading text-gray">
                    <a className="text-gray" href="#">
                      Privacy
                    </a>{" "}
                    ·{" "}
                    <a className="text-gray" href="#">
                      Terms
                    </a>{" "}
                    ·{" "}
                    <a className="text-gray" href="#">
                      Sitemap
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default App;

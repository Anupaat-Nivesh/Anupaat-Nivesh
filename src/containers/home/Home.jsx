import React from 'react'
import { Link } from 'react-router-dom';
import './home.css';
import { Carousel } from './Carousel';
import { Testimonials } from '../testimonials/Testimonials';
import { SkillCounter } from '../skillCounter/SkillCounter';

import Whyanupaat from '../whyanupaat/Whyanupaat';
import Offerings from '../offerings/Offerings';
import Contact from '../../components/contact/Contact';
import { OurApp, TrustHighlights, MediaPresence } from '../../components';
import HowWeWork from '../../components/HowWeWork/HowWeWork';
import BasketHomePromo from '../../basket/components/basket-analytics/BasketHomePromo';

const Home = () => {
    const img1 = require('../../assets/ImpanelmentsImages/empanelment1.png')
    const img2 = require('../../assets/ImpanelmentsImages/empanelment2.png')
    const img3 = require('../../assets/ImpanelmentsImages/empanelment3.png')
    const img4 = require('../../assets/ImpanelmentsImages/empanelment4.png')
    const img5 = require('../../assets/ImpanelmentsImages/empanelment5.png')
    const img6 = require('../../assets/ImpanelmentsImages/empanelment6.png')
    const img7 = require('../../assets/ImpanelmentsImages/empanelment7.png')
    const img8 = require('../../assets/ImpanelmentsImages/empanelment8.png')
    const img9 = require('../../assets/ImpanelmentsImages/empanelment9.png')
    const img10 = require('../../assets/ImpanelmentsImages/empanelment10.png')
    const img11 = require('../../assets/ImpanelmentsImages/empanelment11.png')
    const img12 = require('../../assets/ImpanelmentsImages/empanelment12.png')

    return (
        <>
            <div className='anupaat_home' id="home">
                <section className="home-hero home-section">
                    <div className="hero-slider-container">
                        <div className="hero-screen active">
                            <div className="hero-content">
                                <p className="eyebrow">AMFI Registered Mutual Fund Distributor</p>
                                <h1>Build Long-Term Wealth<br />Through Clarity & Discipline</h1>
                                <p className="hero-benefit">Goal-based SIPs, regular reviews, and simple tools for mutual fund investing.</p>
                                <div className="hero-actions">
                                    <Link to="/talk-to-us" className="btn btn-primary hero-cta-btn">Talk to Anupaat Nivesh</Link>
                                </div>
                                <div className="hero-pills">
                                    <span>✓ Free call, no charges</span>
                                    <span>✓ Mutual fund education</span>
                                    <span>✓ SIP &amp; SWP support</span>
                                </div>
                            </div>
                            <div className="hero-panel" data-aos="fade-up">
                                <div className="hero-panel__badge">Trusted by growing families & professionals</div>
                                <div className="hero-panel__stat">
                                    <div className="stat-item">
                                        <p className="stat-label">AUM managed</p>
                                        <p className="stat-value">₹30 Cr+</p>
                                        <p className="stat-hint">Goal ₹100 Cr by 2027</p>
                                    </div>
                                    <div className="stat-item">
                                        <p className="stat-label">Monthly SIPs</p>
                                        <p className="stat-value">₹50 Lac+</p>
                                        <p className="stat-hint">Disciplined, goal-aligned</p>
                                    </div>
                                </div>
                                <div className="hero-panel__stat">
                                    <div className="stat-item">
                                        <p className="stat-label">Happy clients</p>
                                        <p className="stat-value">500+</p>
                                        <p className="stat-hint">Across India & abroad</p>
                                    </div>
                                    <div className="stat-item">
                                        <p className="stat-label">Experience</p>
                                        <p className="stat-value">10 Years+</p>
                                        <p className="stat-hint">Mutual fund distribution</p>
                                    </div>
                                </div>
                                <div className="hero-panel__note">
                                    Our team pairs human support with digital tracking so you always know where your money stands.
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <div className="home-section hero-carousel">
                    <Carousel />
                </div>

                <section className='home-section offerings-section'>   <Offerings /></section>

                <BasketHomePromo />

                <section className='home-section about-section'>
                    <TrustHighlights />
                    <Whyanupaat />
                </section>

                <section className='home-section how-we-work-section'><HowWeWork /></section>
                <SkillCounter />
                <section className='home-section media-presence-section'><MediaPresence /></section>
                <section className='home-section testimonials-section'><Testimonials /></section>

                <section className='home-section contact-section'><Contact /></section>
                <section className='home-section our-app-section'><OurApp /></section>

                <section className="empanelment section__padding section__margin home-section">
                    <div >
                        <h1>Our <span className='section-heading-focus'>Empanelments</span></h1>
                        <p className="lead"> </p></div>
                    <div className="empanelment_container">
                        <div data-aos="fade-up">
                            <img src={img1} alt='empanels' />
                            <img src={img2} alt='empanels' />
                            <img src={img3} alt='empanels' />
                            <img src={img4} alt='empanels' />
                            <img src={img5} alt='empanels' />
                            <img src={img6} alt='empanels' />
                            <img src={img7} alt='empanels' />
                            <img src={img8} alt='empanels' />
                            <img src={img9} alt='empanels' />
                            <img src={img10} alt='empanels' />
                            <img src={img11} alt='empanels' />
                            <img src={img12} alt='empanels' />
                        </div>
                    </div>
                </section>
            </div>
        </>
    )
}

export default Home

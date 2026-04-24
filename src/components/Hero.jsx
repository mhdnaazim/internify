import React from "react";
import './Hero.css';
import banner from '../assets/Banner Image.svg'


export const Hero = () => {
    return (
        <>
            <div className="hero_container">
                <div className="hero-wrapper">
                    <img src={banner} alt="" />
                </div>
            </div>
            <div className="enroll-section">
                <div className="enroll-section-wrapper">
                    <div className="enroll-section-wrapper-left">
                        <p>Choose. Enroll. Achieve</p>
                    </div>
                    <div className="enroll-section-wrapper-right">
                        <p>From code to creativity, management to media, explore verified internships aligned with FYUGP scheme across multiple domains and enroll seamlessly!</p>
                    </div>
                </div>
                <div className="blank-frame">
                    <div className="blank-frame-wrapper"></div>
                </div>
            </div>

        </>
    )
}
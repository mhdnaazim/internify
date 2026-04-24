import React from "react";
import './Footer.css';
import footerLogo from '../assets/footer_logo.svg';
import linkedin from '../assets/linkedin (2).svg';
import insta from '../assets/instagram.svg';
import appstore from '../assets/AppStore.svg';
import playstore from '../assets/PlayStore.svg';

export const Footer = () => {
    return (
        <>
            <div className="footer-container">
                <div className="blank-frame-footer">
                    <div className="blank-frame-wrapper-footer"></div>
                </div>
                <div className="footer-contents">
                    <div className="footer-contents-wrapper">
                        <div className="footer-logo-wrapper">
                            <div className="footer-logo-top">
                                <img src={footerLogo} alt="" />
                            </div>
                            <div className="footer-logo-btm">
                                <p>Connect with us</p>
                                <div className="social-logo">
                                    <img src={insta} alt="" />
                                <img src={linkedin} alt="" />
                                </div>
                            </div>
                        </div>
                        <div className="footer-contact">
                            <h3>Contact</h3>
                            <p>internship@internify.online</p>
                            <p>Ernakulam, Kerala 682016</p>
                            <p>Contact us</p>
                        </div>
                        <div className="footer-resources">
                            <h3>Resources</h3>
                            <p>Internships</p>
                            <p>About us</p>
                        </div>
                        <div className="footer-legal">
                            <h3>Legal</h3>
                            <p>Terms & Conditions</p>
                            <p>Privacy Policy</p>
                            <p>Refund Policy</p>
                        </div>
                        <div className="footer-end">
                            <div className="footer-end-top">
                                <h3>Enroll on the go</h3>
                                <p>Get real time internship updates on our app</p>
                            </div>
                            <div className="footer-end-bottom">
                                <img src={appstore} alt="" />
                                <img src={playstore} alt="" />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="footer-bottom">
                    <div className="footer-bottom-wrappper">
                        <div className="footer-bottom-left">
                            <p>Qelora Technologies</p>
                        </div>
                        <div className="footer-bottom-right">
                            <p>All trademarks are the property of their respective owners</p>
                            <p>All rights reserved © 2026 Internify by Qelora Technologies Pvt. Ltd.</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
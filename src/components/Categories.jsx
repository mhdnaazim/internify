import React, { useState } from "react";
import "./Categories.css";
import search from '../assets/search-md.svg'
import arrow from '../assets/arrow-left.svg'
import { internshipCategories } from '../InternCategories.js'

export const Categories = () => {
    const [activeTab, setActiveTab] = useState("Explore All");
    const [currentPage, setCurrentPage] = useState(1);

    const itemsPerPage = 10;
    const totalPages = Math.ceil(internshipCategories.length / itemsPerPage);
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = internshipCategories.slice(indexOfFirstItem, indexOfLastItem);

    return (
        <>
            <div className="categories-container">
                <div className="categories-container-wrapper">
                    <div className="category-left">
                        <div className="search-wrapper">
                            <img src={search} alt="" />
                            <input type="text" placeholder="Search Internships..." />
                            <img src={arrow} alt="" />
                        </div>
                        <button className={activeTab === "Explore All" ? "active" : ""} onClick={() => setActiveTab("Explore All")}>Explore All</button>
                        <button className={activeTab === "Computer Science" ? "active" : ""} onClick={() => setActiveTab("Computer Science")}>Computer Science</button>
                        <button className={activeTab === "Management" ? "active" : ""} onClick={() => setActiveTab("Management")}>Management</button>
                        <button className={activeTab === "Commerce" ? "active" : ""} onClick={() => setActiveTab("Commerce")}>Commerce</button>
                        <button className={activeTab === "Arts & Science" ? "active" : ""} onClick={() => setActiveTab("Arts & Science")}>Arts & Science</button>
                    </div>
                    <div className="category-right">
                        <div className="cards-grid">
                            {currentItems.map((item, index) => (
                                <div key={item.id} className="internship-card">
                                    <div className="card-badge">
                                        {item.field}
                                    </div>
                                    <h3 className="card-title">{item.title}</h3>
                                    <p className="streams">
                                        Eligible streams: {item.streams} <span className="see-more">See more</span>
                                    </p>
                                    <div className="card-footer">
                                        <div className="format">
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
                                            <span>{item.format}</span>
                                        </div>
                                        <svg className="arrow-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="8" y1="12" x2="16" y2="12"></line><polyline points="12 16 16 12 12 8"></polyline></svg>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="pagination">
                            <button className="page-nav" onClick={() => setCurrentPage(p => Math.max(1, p - 1))}>&lt;</button>
                            {[...Array(totalPages)].map((_, i) => (
                                <button
                                    key={i}
                                    className={`page-number ${currentPage === i + 1 ? 'active-page' : ''}`}
                                    onClick={() => setCurrentPage(i + 1)}
                                >
                                    {i + 1}
                                </button>
                            ))}
                            <button className="page-nav" onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}>&gt;</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
};
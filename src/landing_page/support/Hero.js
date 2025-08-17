import React from 'react';

function Hero() {
    return (
        <section className="container-fluid" id="supportHero" style={{ backgroundColor: "#387ed1", color: "white" }}>
            <div className="p-5" id="supportWrapper">
                <h4>Support Portal</h4>
                <a href="#" style={{ textDecoration: "none", lineHeight: "1.8", color: "white" }}>
                    Track tickets
                </a>
            </div>
            <div className="row p-3 m-3">
                <div className="col-6 p-3">
                    <h1 className="fs-3">
                        Search for an answer or browse help topics to create a ticket
                    </h1>
                    <input 
                        className="p-3 mt-3 mb-3" 
                        placeholder="Eg: how to activate F&O, why is my order getting rejected ..." 
                        style={{ width: "100%", border: "1px solid #ccc", fontSize: "16px" }}
                    />
                    <br />
                    <a href="#" style={{ textDecoration: "none", lineHeight: "1.8", color: "white" }}>
                        Track account opening
                    </a>
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                    <a href="#" style={{ textDecoration: "none", lineHeight: "1.8", color: "white" }}>
                        Track segment activation
                    </a>
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                    <a href="#" style={{ textDecoration: "none", lineHeight: "1.8", color: "white" }}>
                        Intraday margins
                    </a>
                    <br />
                    <a href="#" style={{ textDecoration: "none", lineHeight: "1.8", color: "white" }}>
                        Kite user manual
                    </a>
                </div>
                <div className="col-6 p-3">
                    <h1 className="fs-3">Featured</h1>
                    <ol>
                        <li style={{ lineHeight: "2.5" }}>
                            <a href="#" style={{ textDecoration: "none", lineHeight: "1.8", color: "white" }}>
                                Suspension of trading - IDFC Limited
                            </a>
                        </li>
                        <li style={{ lineHeight: "2.5" }}>
                            <a href="#" style={{ textDecoration: "none", lineHeight: "1.8", color: "white" }}>
                                Rights Entitlements listing in October 2024
                            </a>
                        </li>
                        <li style={{ lineHeight: "2.5" }}>
                            <a href="#" style={{ textDecoration: "none", lineHeight: "1.8", color: "white" }}>
                                Offer for sale (OFS) - October 2024
                            </a>
                        </li>
                    </ol>
                </div>
            </div>
        </section>
    );
}

export default Hero;

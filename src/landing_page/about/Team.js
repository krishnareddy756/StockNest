import React from 'react';

function Team() {
    return (
        <div className="container">
            <div className="row p-3 mt-5 mb-5">
                <div className="col-6 p-5 text-center">
                    <img src="media/images/nithinKamath.jpg" alt="Nithin Kamath" 
                         style={{ borderRadius: "100%", width: "50%" }} />
                    <h4 className="mt-4 mb-2">Nithin Kamath</h4>
                    <h6 className="text-muted">Founder, CEO</h6>
                </div>
                <div className="col-6 p-5">
                    <h1 className="fs-2 mb-4">People</h1>
                    <p className="text-muted fs-6" style={{ lineHeight: "1.8" }}>
                        Nithin bootstrapped and founded StockNest in 2010 to overcome the hurdles he faced during his decade long stint as a trader. Today, StockNest has changed the landscape of the Indian broking industry.
                    </p>
                    <p className="text-muted fs-6" style={{ lineHeight: "1.8" }}>
                        He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data Advisory Committee (MDAC).
                    </p>
                    <p className="text-muted fs-6" style={{ lineHeight: "1.8" }}>
                        Playing basketball is his zen.
                    </p>
                    <p className="text-muted fs-6" style={{ lineHeight: "1.8" }}>
                        Connect on <a href="#" className="text-decoration-none">Homepage</a> / <a href="#" className="text-decoration-none">TradingQnA</a> / <a href="#" className="text-decoration-none">Twitter</a>
                    </p>
                </div>
            </div>

            <div className="row p-3 text-center">
                <div className="col-12 mt-5">
                    <h1 className="fs-2 mb-5">Leadership Team</h1>
                </div>
                
                <div className="col-lg-4 col-md-6 col-sm-12 mb-5">
                    <div className="text-center">
                        <div className="bg-light d-flex align-items-center justify-content-center mx-auto mb-3" 
                             style={{ width: "200px", height: "200px", borderRadius: "100%", fontSize: "3rem", color: "#666" }}>
                            CTO
                        </div>
                        <h5>Kailash Nadh</h5>
                        <p className="text-muted small">Chief Technology Officer</p>
                    </div>
                </div>

                <div className="col-lg-4 col-md-6 col-sm-12 mb-5">
                    <div className="text-center">
                        <div className="bg-light d-flex align-items-center justify-content-center mx-auto mb-3" 
                             style={{ width: "200px", height: "200px", borderRadius: "100%", fontSize: "3rem", color: "#666" }}>
                            COO
                        </div>
                        <h5>Venu Madhav</h5>
                        <p className="text-muted small">Chief Operating Officer</p>
                    </div>
                </div>

                <div className="col-lg-4 col-md-6 col-sm-12 mb-5">
                    <div className="text-center">
                        <div className="bg-light d-flex align-items-center justify-content-center mx-auto mb-3" 
                             style={{ width: "200px", height: "200px", borderRadius: "100%", fontSize: "3rem", color: "#666" }}>
                            CFO
                        </div>
                        <h5>Nikhil Kamath</h5>
                        <p className="text-muted small">Chief Financial Officer</p>
                    </div>
                </div>

                <div className="col-lg-4 col-md-6 col-sm-12 mb-5">
                    <div className="text-center">
                        <div className="bg-light d-flex align-items-center justify-content-center mx-auto mb-3" 
                             style={{ width: "200px", height: "200px", borderRadius: "100%", fontSize: "3rem", color: "#666" }}>
                            CCO
                        </div>
                        <h5>Dr. Seema Patil</h5>
                        <p className="text-muted small">Chief Compliance Officer</p>
                    </div>
                </div>

                <div className="col-lg-4 col-md-6 col-sm-12 mb-5">
                    <div className="text-center">
                        <div className="bg-light d-flex align-items-center justify-content-center mx-auto mb-3" 
                             style={{ width: "200px", height: "200px", borderRadius: "100%", fontSize: "3rem", color: "#666" }}>
                            VP
                        </div>
                        <h5>Hanan Delvi</h5>
                        <p className="text-muted small">VP - Engineering</p>
                    </div>
                </div>

                <div className="col-lg-4 col-md-6 col-sm-12 mb-5">
                    <div className="text-center">
                        <div className="bg-light d-flex align-items-center justify-content-center mx-auto mb-3" 
                             style={{ width: "200px", height: "200px", borderRadius: "100%", fontSize: "3rem", color: "#666" }}>
                            VP
                        </div>
                        <h5>Austin Prakesh</h5>
                        <p className="text-muted small">VP - Product Strategy</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Team;
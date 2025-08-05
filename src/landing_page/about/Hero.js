import React from 'react';

function Hero() {
    return (
        <div className="container">
            <div className="row p-5 mt-5 mb-5">
                <div className="col-lg-6 col-md-6 col-sm-12">
                    <h1 className="fs-2 mb-3">
                        We pioneered the discount broking model in India.
                    </h1>
                    <h1 className="fs-2 mb-3">
                        Now, we are breaking ground with our technology.
                    </h1>
                </div>
                <div className="col-lg-6 col-md-6 col-sm-12">
                    <p className="text-muted" style={{ fontSize: "1.2em", lineHeight: "1.8" }}>
                        We kick-started operations on the 15th of August, 2010 with the goal of breaking all barriers 
                        that traders and investors face in India in terms of cost, support, and technology. We named 
                        the company StockNest, a combination of Stock + Nest, signifying our mission to make trading 
                        as simple and accessible as building a nest.
                    </p>
                    <p className="text-muted" style={{ fontSize: "1.2em", lineHeight: "1.8" }}>
                        Today, our disruptive pricing models and in-house technology have made us the largest 
                        stock broker in India.
                    </p>
                    <p className="text-muted" style={{ fontSize: "1.2em", lineHeight: "1.8" }}>
                        Over 1+ million StockNest clients contribute to over 15% of all retail order volumes in 
                        India daily by trading and investing in:
                    </p>
                    <div className="row mt-4">
                        <div className="col-6">
                            <ul className="text-muted" style={{ fontSize: "1.1em" }}>
                                <li>Futures and Options</li>
                                <li>Commodity derivatives</li>
                                <li>Currency derivatives</li>
                            </ul>
                        </div>
                        <div className="col-6">
                            <ul className="text-muted" style={{ fontSize: "1.1em" }}>
                                <li>Stocks & IPOs</li>
                                <li>Direct mutual funds</li>
                                <li>Bonds and Govt. Securities</li>
                            </ul>
                        </div>
                    </div>
                    <img src="media/images/ecosystem.png" alt="StockNest Ecosystem" className="img-fluid mt-4" style={{ width: "90%" }} />
                </div>
            </div>
        </div>
    );
}

export default Hero;
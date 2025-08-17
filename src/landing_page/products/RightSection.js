import React from 'react';

function RightSection() {
    return (
        <div className="container mt-5">
            <div className="row">
                <div className="col-4 p-5 mt-5">
                    <h1 className="fs-2 mb-4">Want to learn more about our technology stack?</h1>
                    <p className="text-muted mb-3">
                        Connect on <a href="#" className="text-decoration-none">Homepage</a> / <a href="#" className="text-decoration-none">TradingQnA</a> / <a href="#" className="text-decoration-none">Twitter</a>
                    </p>
                </div>
                <div className="col-2"></div>
                <div className="col-6 p-5">
                    <img src="media/images/ecosystem.png" alt="Technology Ecosystem" style={{ width: "100%" }} />
                </div>
            </div>

            <div className="row text-center mt-5 border-top pt-5">
                <h1 className="mb-5">The StockNest Universe</h1>
                <p className="text-muted mb-5 fs-5">
                    Extend your trading and investment experience even further with our partner platforms
                </p>
                
                <div className="col-4 p-4">
                    <img src="media/images/smallcaseLogo.png" alt="Smallcase" style={{ width: "50%" }} className="mb-3" />
                    <p className="text-muted small">
                        Thematic investment platform that helps you invest in diversified baskets of stocks on NSE & BSE.
                    </p>
                </div>
                
                <div className="col-4 p-4">
                    <img src="media/images/streakLogo.png" alt="Streak" style={{ width: "50%" }} className="mb-3" />
                    <p className="text-muted small">
                        Systematic trading platform that allows you to create and backtest strategies without coding.
                    </p>
                </div>
                
                <div className="col-4 p-4">
                    <img src="media/images/sensibullLogo.svg" alt="Sensibull" style={{ width: "50%" }} className="mb-3" />
                    <p className="text-muted small">
                        Options trading platform that lets you create strategies, analyze positions, and examine data points like open interest, FII/DII, and more.
                    </p>
                </div>
                
                <div className="col-4 p-4">
                    <img src="media/images/zerodhaFundhouse.png" alt="Zerodha Fundhouse" style={{ width: "50%" }} className="mb-3" />
                    <p className="text-muted small">
                        Our asset management venture that is creating simple and transparent index funds to help you save for your goals.
                    </p>
                </div>
                
                <div className="col-4 p-4">
                    <img src="media/images/goldenpiLogo.png" alt="Goldenπ" style={{ width: "50%" }} className="mb-3" />
                    <p className="text-muted small">
                        Bonds and Govt. Securities for retail and HNI investors.
                    </p>
                </div>
                
                <div className="col-4 p-4">
                    <img src="media/images/dittoLogo.png" alt="Ditto Insurance" style={{ width: "50%" }} className="mb-3" />
                    <p className="text-muted small">
                        Personalized advice on life and health insurance. No spam and no mis-selling.
                    </p>
                </div>
            </div>

            <div className="text-center mt-5 mb-5">
                <a href="#" className="btn btn-primary" style={{ width: "20%", margin: "0 auto" }}>
                    Sign up now
                </a>
            </div>
        </div>
    );
}

export default RightSection;
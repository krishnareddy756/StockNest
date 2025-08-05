import React from 'react';

function Universe() {
    return (
        <div className="container mt-5">
            <div className="row text-center">
                <h1>The StockNest Universe</h1>
                <p className="text-muted mt-3 mb-5 fs-5">
                    Extend your trading and investment experience even further with our partner platforms
                </p>
            </div>

            <div className="row text-center mt-5">
                <div className="col-4 p-4">
                    <img src="media/images/smallcaseLogo.png" alt="Smallcase" style={{ width: "60%" }} className="mb-3" />
                    <p className="text-muted small">
                        Thematic investment platform that helps you invest in diversified baskets of stocks on NSE & BSE.
                    </p>
                </div>
                
                <div className="col-4 p-4">
                    <img src="media/images/streakLogo.png" alt="Streak" style={{ width: "60%" }} className="mb-3" />
                    <p className="text-muted small">
                        Systematic trading platform that allows you to create and backtest strategies without coding.
                    </p>
                </div>
                
                <div className="col-4 p-4">
                    <img src="media/images/sensibullLogo.svg" alt="Sensibull" style={{ width: "60%" }} className="mb-3" />
                    <p className="text-muted small">
                        Options trading platform that lets you create strategies, analyze positions, and examine data points like open interest, FII/DII, and more.
                    </p>
                </div>
            </div>

            <div className="row text-center mt-4">
                <div className="col-4 p-4">
                    <img src="media/images/zerodhaFundhouse.png" alt="Zerodha Fundhouse" style={{ width: "60%" }} className="mb-3" />
                    <p className="text-muted small">
                        Our asset management venture that is creating simple and transparent index funds to help you save for your goals.
                    </p>
                </div>
                
                <div className="col-4 p-4">
                    <img src="media/images/goldenpiLogo.png" alt="Goldenπ" style={{ width: "60%" }} className="mb-3" />
                    <p className="text-muted small">
                        Bonds and Govt. Securities for retail and HNI investors.
                    </p>
                </div>
                
                <div className="col-4 p-4">
                    <img src="media/images/dittoLogo.png" alt="Ditto Insurance" style={{ width: "60%" }} className="mb-3" />
                    <p className="text-muted small">
                        Personalized advice on life and health insurance. No spam and no mis-selling.
                    </p>
                </div>
            </div>

            <div className="row text-center mt-5">
                <div className="col-4 p-4">
                    <img src="media/images/varsity.png" alt="Varsity" style={{ width: "60%" }} className="mb-3" />
                    <p className="text-muted small">
                        An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations.
                    </p>
                </div>
                
                <div className="col-4 p-4">
                    <img src="media/images/intradayTrades.svg" alt="TradingQ&A" style={{ width: "60%" }} className="mb-3" />
                    <p className="text-muted small">
                        Trading community portal where members can share knowledge, seek help, and discuss trading strategies.
                    </p>
                </div>
                
                <div className="col-4 p-4">
                    <img src="media/images/kiteconnect.png" alt="Connect API" style={{ width: "60%" }} className="mb-3" />
                    <p className="text-muted small">
                        HTTP/JSON APIs to build powerful trading platforms and applications for retail investors.
                    </p>
                </div>
            </div>

            <div className="text-center mt-5 mb-5">
                <button className="btn btn-primary" style={{ width: "20%", margin: "0 auto" }}>
                    Sign up for free
                </button>
            </div>
        </div>
    );
}

export default Universe;
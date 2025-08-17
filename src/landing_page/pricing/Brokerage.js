import React from 'react';

function Brokerage() {
    return (
        <div className="container">
            <div className="row p-5 border-top text-center">
                <div className="col-8 p-4">
                    <a href="#" style={{ textDecoration: "none" }}>
                        <h3 className="fs-5">Brokerage calculator</h3>
                    </a>
                    <ul style={{ textAlign: "left", lineHeight: "2.5", fontSize: "12px" }} className="text-muted">
                        <li>
                            Call & Trade and RMS auto-squareoff: Additional charges of ₹50 + GST per order.
                        </li>
                        <li>Digital contract notes will be sent via e-mail.</li>
                        <li>
                            Physical copies of contract notes, if required, shall be charged ₹20 per contract note. Courier charges apply.
                        </li>
                        <li>
                            For NRI account (non-PIS), 0.5% or ₹100 per executed order for equity (whichever is lower).
                        </li>
                        <li>
                            For NRI account (PIS), 0.5% or ₹200 per executed order for equity (whichever is lower).
                        </li>
                        <li>
                            If the account is in debit balance, any order placed will be charged ₹40 per executed order instead of ₹20 per executed order.
                        </li>
                    </ul>
                </div>
                <div className="col-4 p-4">
                    <img src="media/images/brokerage.svg" alt="Brokerage calculator" style={{ width: "90%" }} />
                </div>
            </div>

            <div className="row p-5">
                <div className="col-8 p-4">
                    <h1 className="mb-3 fs-2">Charges explained</h1>
                    <p className="text-muted mb-3" style={{ lineHeight: "1.8", fontSize: "14px" }}>
                        <strong>Securities/Commodities transaction tax</strong><br />
                        Tax by the government when you buy or sell listed securities and commodities. Equity delivery trades are charged at 0.1% on both buy and sell sides. Equity intraday and F&O are charged at 0.05% on the sell side only. Currency F&O is exempt. Commodity transactions are charged at 0.01% on both buy and sell sides.
                    </p>
                    <p className="text-muted mb-3" style={{ lineHeight: "1.8", fontSize: "14px" }}>
                        <strong>Transaction/Turnover Charges</strong><br />
                        Charged by exchanges (NSE, BSE, MCX) on the value of your transactions. BSE has revised transaction charges in XC, XD, XT, Z and ZP groups to ₹10,000 per crore w.e.f 01.01.2016. (XC and XD groups have been merged into a new group X w.e.f 01.12.2017)
                    </p>
                    <p className="text-muted mb-3" style={{ lineHeight: "1.8", fontSize: "14px" }}>
                        <strong>GST</strong><br />
                        Tax levied by the government on the services rendered. 18% of (brokerage + SEBI charges + transaction charges)
                    </p>
                    <p className="text-muted mb-3" style={{ lineHeight: "1.8", fontSize: "14px" }}>
                        <strong>SEBI Charges</strong><br />
                        Charged at ₹10 per crore + GST by Securities and Exchange Board of India for regulating the markets.
                    </p>
                    <p className="text-muted mb-3" style={{ lineHeight: "1.8", fontSize: "14px" }}>
                        <strong>DP (Depository participant) charges</strong><br />
                        ₹15.93 per scrip (irrespective of quantity), on the day, is debited from your trading account when stocks are sold. This is charged by the depository (CDSL) and депository participant (StockNest).
                    </p>
                </div>
                <div className="col-4 p-4">
                    <img src="media/images/pricingEquity.svg" alt="Charges" style={{ width: "90%" }} />
                </div>
            </div>
        </div>
    );
}

export default Brokerage;
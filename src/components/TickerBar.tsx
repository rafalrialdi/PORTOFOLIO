import { PORTFOLIO_DATA } from '../data/portfolio';

export function TickerBar() {
  const repeated = [...PORTFOLIO_DATA.tickerItems, ...PORTFOLIO_DATA.tickerItems];

  return (
    <div className="ticker-bar" aria-label="Keahlian utama">
      <div className="ticker-viewport">
        <div className="ticker-track">
          {repeated.map((item, index) => (
            <span className="ticker-item" key={`${item}-${index}`}>
              <span>{item}</span>
              <span aria-hidden="true">+</span>
            </span>
          ))}
        </div>
      </div>
      <div className="checkered-strip" aria-hidden="true" />
    </div>
  );
}

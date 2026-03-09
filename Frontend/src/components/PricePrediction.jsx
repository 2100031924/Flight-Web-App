import { TrendingUp, TrendingDown, Clock, AlertTriangle, CheckCircle } from 'lucide-react';

// Price prediction algorithms based on historical patterns
export function analyzePriceTrend(flight, searchDate) {
  const price = flight.price;
  const daysUntilDeparture = Math.ceil(
    (new Date(flight.date || searchDate) - new Date()) / (1000 * 60 * 60 * 24)
  );

  // Simulate price analysis based on various factors
  const factors = {
    daysUntilDeparture,
    currentPrice: price,
    isWeekend: new Date().getDay() === 0 || new Date().getDay() === 6,
    isPeakSeason: isPeakTravelMonth(),
    demandLevel: Math.random() > 0.5 ? 'high' : 'normal',
  };

  // Calculate price prediction
  let prediction = {
    trend: 'stable',
    message: 'Price is stable',
    recommendation: 'Good time to book',
    confidence: 85,
    expectedChange: 0,
  };

  // Price may increase soon
  if (daysUntilDeparture > 3 && daysUntilDeparture < 14 && factors.demandLevel === 'high') {
    prediction = {
      trend: 'increasing',
      message: 'Price may increase soon',
      recommendation: 'Book now to save',
      confidence: 78,
      expectedChange: Math.round(price * 0.1),
    };
  }

  // Best time to book
  if (daysUntilDeparture > 30) {
    prediction = {
      trend: 'decreasing',
      message: 'Best time to book',
      recommendation: 'Wait for better deals',
      confidence: 72,
      expectedChange: -Math.round(price * 0.15),
    };
  }

  // Last minute deal
  if (daysUntilDeparture <= 3 && daysUntilDeparture > 0) {
    prediction = {
      trend: 'unstable',
      message: 'Last minute pricing',
      recommendation: 'Prices fluctuate rapidly',
      confidence: 65,
      expectedChange: Math.round(price * 0.2 * (Math.random() > 0.5 ? 1 : -1)),
    };
  }

  // Non-stop flights typically better value
  if (flight.stops === 'Non-stop') {
    prediction.recommendation += ' • Non-stop flights are priced well';
  }

  return prediction;
}

function isPeakTravelMonth() {
  const month = new Date().getMonth();
  return month >= 5 && month <= 8; // June-August
}

function formatExpectedChange(change) {
  if (change > 0) return `+$${change}`;
  if (change < 0) return `-$${Math.abs(change)}`;
  return 'No change';
}

export function PricePredictionBadge({ flight, searchDate }) {
  const prediction = analyzePriceTrend(flight, searchDate);

  const getTrendStyles = () => {
    switch (prediction.trend) {
      case 'increasing':
        return {
          bg: 'bg-red-50',
          border: 'border-red-200',
          icon: <TrendingUp size={14} className="text-red-500" />,
          text: 'text-red-700',
          badge: 'bg-red-100 text-red-700',
        };
      case 'decreasing':
        return {
          bg: 'bg-green-50',
          border: 'border-green-200',
          icon: <TrendingDown size={14} className="text-green-500" />,
          text: 'text-green-700',
          badge: 'bg-green-100 text-green-700',
        };
      case 'unstable':
        return {
          bg: 'bg-amber-50',
          border: 'border-amber-200',
          icon: <AlertTriangle size={14} className="text-amber-500" />,
          text: 'text-amber-700',
          badge: 'bg-amber-100 text-amber-700',
        };
      default:
        return {
          bg: 'bg-blue-50',
          border: 'border-blue-200',
          icon: <CheckCircle size={14} className="text-blue-500" />,
          text: 'text-blue-700',
          badge: 'bg-blue-100 text-blue-700',
        };
    }
  };

  const styles = getTrendStyles();

  return (
    <div className={`${styles.bg} ${styles.border} border rounded-xl p-3 mt-2`}>
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-1.5">
          {styles.icon}
          <span className={`text-xs font-semibold ${styles.text}`}>
            {prediction.message}
          </span>
        </div>
        <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${styles.badge}`}>
          {prediction.confidence}% confidence
        </span>
      </div>
      <p className="text-xs text-gray-600">{prediction.recommendation}</p>
      {prediction.expectedChange !== 0 && (
        <p className="text-[10px] text-gray-500 mt-1 flex items-center gap-1">
          <Clock size={10} />
          Expected: {formatExpectedChange(prediction.expectedChange)}
        </p>
      )}
    </div>
  );
}

export default PricePredictionBadge;

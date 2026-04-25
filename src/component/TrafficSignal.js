import { useEffect, useState } from 'react';

const TrafficSignal = ({ trafficState }) => {
  const [currentColor, setCurrenColor] = useState('green');

  useEffect(() => {
    let { next, duration } = trafficState[currentColor];
    let timeOut = setTimeout(() => {
      setCurrenColor(next);
    }, [duration]);
  }, [currentColor]);

  return (
    <div className="traffic-signal-container">
      {Object.keys(trafficState).map((color) => (
        <div
          className="traffic-signal"
          style={{
            backgroundColor:
              color === currentColor && trafficState[color].backgroundColor,
          }}
        ></div>
      ))}
    </div>
  );
};
export default TrafficSignal;

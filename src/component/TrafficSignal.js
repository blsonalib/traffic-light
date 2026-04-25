import { useEffect, useState } from 'react';

const TrafficSignal = ({ trafficState }) => {
  const [currentColor, setCurrenColor] = useState('green');

  useEffect(() => {
  // Find the object that matches currentColor
  const obj = trafficState.find(d => d.backgroundColor === currentColor);

  if (!obj) return; // safety check

  console.log(obj);

  const timeOut = setTimeout(() => {
    setCurrenColor(obj.next);
  }, obj.duration);

  // Cleanup timeout when effect re-runs
  return () => clearTimeout(timeOut);
}, [currentColor, trafficState]);

  return (
    <div className="traffic-signal-container">
      {trafficState.map((color) => (
        // console.log(color)
        <div
          className="traffic-signal"
          style={{
            backgroundColor:
              color.backgroundColor === currentColor && color.backgroundColor,
          }}
        ></div>
      ))}
    </div>
  );
};
export default TrafficSignal;

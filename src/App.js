import logo from './logo.svg';
import './Styles.css';
import TrafficSignal from './component/TrafficSignal';

// const trafficState = {
//   red: {
//     backgroundColor: 'red',
//     duration: 4000,
//     next: 'green',
//   },
//   yellow: {
//     backgroundColor: 'yellow',
//     duration: 1000,
//     next: 'red',
//   },
//   green: {
//     backgroundColor: 'green',
//     duration: 3000,
//     next: 'yellow',
//   },
// };

const trafficState = [
  {
    backgroundColor: 'red',
    duration: 4000,
    next: 'green',
  },
  {
    backgroundColor: 'yellow',
    duration: 1000,
    next: 'red',
  },
  {
    backgroundColor: 'green',
    duration: 3000,
    next: 'yellow',
  },
];

function App() {
  return (
    <div className="App">
      <TrafficSignal trafficState={trafficState} />
    </div>
  );
}

export default App;

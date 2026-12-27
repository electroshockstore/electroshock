import ReactDOM from 'react-dom/client';
import App from "./App";
import './styles/index.css';
import { initDeviceDetection } from './utils/deviceDetection';
import { bootInitialRoute } from './boot/routeBoot';

initDeviceDetection();

const root = ReactDOM.createRoot(document.getElementById('root'));

bootInitialRoute().finally(() => {
  root.render(<App />);
});

import ReactDOM from 'react-dom/client';
import App from "./App";
import './styles/index.css';
import PreloadResources from './components/SEO/PreloadResources';
import { initDeviceDetection } from './utils/deviceDetection';

initDeviceDetection();

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <>
    <PreloadResources />
    <App />
  </>
);

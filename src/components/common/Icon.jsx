'use client';
import AutoAwesome from '@mui/icons-material/AutoAwesome';
import DesignServices from '@mui/icons-material/DesignServices';
import Handyman from '@mui/icons-material/Handyman';
import Inventory2 from '@mui/icons-material/Inventory2';
import Layers from '@mui/icons-material/Layers';
import Lightbulb from '@mui/icons-material/Lightbulb';
import Memory from '@mui/icons-material/Memory';
import PrecisionManufacturing from '@mui/icons-material/PrecisionManufacturing';
import Public from '@mui/icons-material/Public';
import Science from '@mui/icons-material/Science';
import Speed from '@mui/icons-material/Speed';
import Wifi from '@mui/icons-material/Wifi';

// Icons used by content.js. To use a new icon, import it here and add it to the map.
const map = { DesignServices, Handyman, Inventory2, Layers, Lightbulb, Memory, PrecisionManufacturing, Public, Science, Speed, Wifi };

export default function Icon({ name, ...props }) {
  const C = map[name] || AutoAwesome;
  return <C {...props} />;
}

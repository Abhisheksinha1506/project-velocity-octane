// Project Velocity "Octane" — tribute data
// Car stats transcribed from Vehicles/cfgs/CarData.cfg (2006 debug build)
window.PV_DATA = {
  // id, name, tier, mass(kg), bhp, topSpeed(mph), drive, color
  CARS: [
    { id: 'C2',      name: 'C2',        tier: 1, mass: 1080, bhp: 123, top: 116, drive: 'FWD', color: '#9aa7b0' },
    { id: 'MX5',     name: 'MX-5',      tier: 1, mass: 1065, bhp: 146, top: 126, drive: 'RWD', color: '#e67e22' },
    { id: 'MR2',     name: 'MR2',       tier: 1, mass: 975,  bhp: 138, top: 130, drive: 'RWD', color: '#7f8c8d' },
    { id: '240SX',   name: '240SX',     tier: 1, mass: 1721, bhp: 144, top: 130, drive: 'RWD', color: '#c0392b' },
    { id: 'MINI',    name: 'Mini',      tier: 1, mass: 1050, bhp: 170, top: 138, drive: 'FWD', color: '#27ae60' },
    { id: 'SILVIA',  name: 'Silvia',    tier: 1, mass: 1200, bhp: 144, top: 145, drive: 'RWD', color: '#8e44ad' },
    { id: 'CELICA',  name: 'Celica',    tier: 2, mass: 1185, bhp: 140, top: 145, drive: 'FWD', color: '#f1c40f' },
    { id: 'ECLIPSE', name: 'Eclipse',   tier: 2, mass: 1453, bhp: 205, top: 146, drive: 'FWD', color: '#2c3e50' },
    { id: '206GTI',  name: '206 GTI',   tier: 2, mass: 1100, bhp: 180, top: 140, drive: 'FWD', color: '#2980b9' },
    { id: 'CUPRA',   name: 'Cupra',     tier: 2, mass: 1376, bhp: 222, top: 147, drive: 'FWD', color: '#e74c3c' },
    { id: 'CIVIC',   name: 'Civic',     tier: 2, mass: 1204, bhp: 200, top: 146, drive: 'FWD', color: '#16a085' },
    { id: '300ZX',   name: '300ZX',     tier: 2, mass: 1579, bhp: 300, top: 155, drive: 'RWD', color: '#d35400' },
    { id: 'RSX',     name: 'RSX',       tier: 3, mass: 1250, bhp: 200, top: 145, drive: 'RWD', color: '#95a5a6' },
    { id: 'S2000',   name: 'S2000',     tier: 3, mass: 1260, bhp: 240, top: 150, drive: 'RWD', color: '#ecf0f1' },
    { id: '350Z',    name: '350Z',      tier: 3, mass: 1525, bhp: 294, top: 155, drive: 'RWD', color: '#34495e' },
    { id: 'RX8',     name: 'RX-8',      tier: 3, mass: 1394, bhp: 250, top: 146, drive: 'RWD', color: '#f39c12' },
    { id: 'MORANO',  name: 'Morano',    tier: 3, mass: 1799, bhp: 500, top: 180, drive: 'RWD', color: '#8e24aa' },
    { id: 'RX7',     name: 'RX-7',      tier: 4, mass: 1270, bhp: 255, top: 158, drive: 'RWD', color: '#e91e63' },
    { id: 'IMPREZA', name: 'Impreza',   tier: 4, mass: 1495, bhp: 277, top: 152, drive: '4WD', color: '#00bcd4' },
    { id: 'EVO8',    name: 'Evo VIII',  tier: 4, mass: 1410, bhp: 289, top: 152, drive: '4WD', color: '#3f51b5' },
    { id: 'SUPRA',   name: 'Supra',     tier: 4, mass: 1430, bhp: 320, top: 155, drive: 'RWD', color: '#ff5722' },
    { id: 'M3',      name: 'M3',        tier: 4, mass: 1549, bhp: 343, top: 155, drive: 'RWD', color: '#607d8b' },
    { id: 'JAGXKR',  name: 'Jaguar XKR',tier: 5, mass: 1735, bhp: 400, top: 155, drive: 'RWD', color: '#00695c' },
    { id: 'NSX',     name: 'NSX',       tier: 5, mass: 1410, bhp: 290, top: 170, drive: 'RWD', color: '#ffc107' },
    { id: 'MGSRV',   name: 'MG SV-R',   tier: 5, mass: 1500, bhp: 385, top: 175, drive: 'RWD', color: '#9c27b0' },
    { id: 'SKYLINE', name: 'Skyline',   tier: 5, mass: 1560, bhp: 280, top: 155, drive: '4WD', color: '#2196f3' },
    { id: 'VIPER',   name: 'Viper',     tier: 5, mass: 1565, bhp: 500, top: 190, drive: 'RWD', color: '#b71c1c' },
  ],
  // Tracks named for real locations in FE/tracks.ini
  TRACKS: [
    {
      id: 'lacost', name: 'LA Coast', type: 'CIRCUIT', laps: 2,
      // fast coastal sweepers — wide flowing corners
      points: [
        [200, 1100], [700, 1150], [1150, 1000], [1500, 750], [1650, 400],
        [1500, 150], [1100, 80], [650, 150], [300, 400], [120, 750],
      ],
    },
    {
      id: 'london', name: 'London', type: 'CIRCUIT', laps: 2,
      // tighter street circuit — hairpins and chicanes
      points: [
        [300, 300], [900, 250], [1400, 400], [1500, 800], [1200, 1050],
        [800, 1150], [400, 1000], [200, 700], [350, 450],
      ],
    },
  ],
  ROAD_HALF: 85,          // half-width of drivable surface
  PX_PER_MPH: 4.2,        // world px/s per mph top speed
  GRIP: { RWD: 1.0, FWD: 0.97, '4WD': 1.06 },
  RIVALS: ['S2000', 'ECLIPSE', '350Z'], // AI field
  AI_PACE: 0.86,          // AI target speed as fraction of their top speed
};

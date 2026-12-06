# Build Plan — Project Velocity "Octane" Tribute

## Source evidence
- `src-zip/` contains the real 2006 Project Velocity "Octane" PC debug beta data
- `Vehicles/cfgs/CarData.cfg` + `Handling.cfg`: real stats for 25+ cars (MASS, BHP, TOP_SPEED, DRIVING_WHEELS FWD/RWD/4WD, GEAR_RATIOS)
- `FE/tracks.ini`: real track names LA Coast + London, race types Circuit/Sprint/Cruise/Drag
- Assets/media (1.1GB) not usable → tribute rebuilds gameplay in HTML5 canvas

## Tribute design
- Top-down circuit racer: WASD/arrows throttle+steer, 2 tracks, 2 laps
- 27-car roster with real BHP/mass/top-speed/drive-wheel stats
- Car physics: power-to-weight accel, drag, off-track slowdown, grip-limited steering
- 3 AI rivals per race with lookahead racing line + pace variation
- Pure-JS sim + canvas renderer + Node smoke test (20 checks)

## Fidelity choices
- Real car names/specs preserved; invented paint liveries (no original art)
- Tracks are original layouts inspired by LA Coast/London names (original geometry)

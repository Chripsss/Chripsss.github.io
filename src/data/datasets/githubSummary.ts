// Factual repository summaries fetched read-only from the public GitHub API
// (https://api.github.com/repos/Chripsss/<repo>) and raw source headers.
// Snapshot date: 2026-12-28. Zero fabricated metrics or unverified claims.

export interface GithubRepoSummary {
  id: string;
  name: string;
  fullName: string;
  url: string;
  description: string;
  primaryLanguage: string;
  languagesBytes: Record<string, number>;
  defaultBranch: string;
  createdAt: string;
  pushedAt: string;
  totalFiles: number;
  architectureHighlights: string[];
  keyFiles: string[];
  hardwareAndSensors: string[];
  metadata: Record<string, string | number | boolean | string[]>;
}

export const GITHUB_REPOS: GithubRepoSummary[] = [
  {
    id: 'thermotalkers',
    name: 'Thermotalkers',
    fullName: 'Chripsss/Thermotalkers',
    url: 'https://github.com/Chripsss/Thermotalkers',
    description: 'Arduino-based text-to-speech NTC temperature sensor',
    primaryLanguage: 'C++',
    languagesBytes: { 'C++': 629598, C: 16711 },
    defaultBranch: 'main',
    createdAt: '2025-09-18T08:50:02Z',
    pushedAt: '2025-09-18T08:56:24Z',
    totalFiles: 29,
    architectureHighlights: [
      'Iterative firmware progression from v1 through v5_4Indo_ImprovedInterval (9 tracked sketch folders including ID and Indo variants).',
      'Uses the Talkie LPC speech synthesis library with custom Indonesian vocabulary (`Vocab_ID_Large.h` / `Vocab_ID_large.cpp`) plus PROGMEM `sp2_TEMPERATURE` word data.',
      'Analog NTC thermistor conditioning read on pin `A0` (`OutputOpampPin`) using Steinhart-Hart beta model (`BETA = 3950`, `R_FIXED = 10 kΩ`, `R0 = 10 kΩ`, `T0 = 298.15 K`, `VCC = 5.0 V`).',
      'Fast EMA ADC smoothing (`EMA_ALPHA = 0.20`), rolling slope estimator (`calcSlopeDegPerSec`) over an 8-sample ring buffer, and predictive lead-time narration (`LEAD_TIME_S = 0.60 s`, `SLOPE_FAST_THRESH = 0.40 °C/s`, `PREEMPT_DELTA_C = 0.30 °C`).',
      'Amplifier mute control on digital pin 6 (`AUDIO_MUTE_PIN = 6`) and adaptive integer/decimal speech readout (`sayTemperatureAdaptive`).',
    ],
    keyFiles: [
      'thermotalker_code_v1/thermotalker_code_v1.ino',
      'thermotalker_code_v2_Indo/thermotalker_code_v2_Indo.ino',
      'thermotalker_code_v3_Indo/thermotalker_code_v3_Indo.ino',
      'thermotalker_code_v4.2_Indo_ImprovedCode/thermotalker_code_v4.2_Indo_ImprovedCode.ino',
      'thermotalker_code_v5_4Indo_ImprovedInterval/thermotalker_code_v5_4Indo_ImprovedInterval.ino',
      'thermotalker_ID/Vocab_ID_Large.h',
    ],
    hardwareAndSensors: [
      'Arduino microcontroller (5 V ADC on A0)',
      'NTC thermistor (10 kΩ @ 25 °C, β = 3950) with op-amp conditioning',
      'Audio amplifier with mute pin (D6) and speaker driven via Talkie',
    ],
    metadata: {
      latestSketch: 'thermotalker_code_v5_4Indo_ImprovedInterval',
      firmwareIterations: [
        'v1',
        'ID',
        'v2_Indo',
        'v3_Indo',
        'v4_Indo',
        'v4.2_Indo',
        'v5_Indo',
        'v5_2Indo',
        'v5_3_Indo',
        'v5_4Indo_ImprovedInterval',
      ],
      speechEngine: 'Talkie LPC (PROGMEM Indonesian vocabulary)',
      serialBaud: 9600,
    },
  },
  {
    id: 'rover_ws',
    name: 'rover_ws',
    fullName: 'Chripsss/rover_ws',
    url: 'https://github.com/Chripsss/rover_ws',
    description:
      'ROS2-based Localization and Odometry for differential drive ground rover vehicle',
    primaryLanguage: 'Makefile',
    languagesBytes: {
      Makefile: 5276909,
      CMake: 1881244,
      'C++': 529519,
      C: 486540,
      Shell: 484560,
      Python: 423662,
      PowerShell: 77628,
      TypeScript: 7515,
    },
    defaultBranch: 'main',
    createdAt: '2025-06-30T03:45:14Z',
    pushedAt: '2025-07-25T04:16:25Z',
    totalFiles: 8904,
    architectureHighlights: [
      'Note: `totalFiles` includes committed `build/`, `install/`, and `log/` colcon artifacts (explaining Makefile/CMake byte dominance); authored source resides in 6 ROS 2 packages under `src/`.',
      'Supports both Gazebo Ignition (`ign_ros2_control` on Humble) and modern Gazebo (`gz_ros2_control` on Iron+) via conditional `package.xml` dependencies and `ros_gz_bridge`.',
      'Custom C++ differential-drive controllers (`simple_controller`, `noisy_controller`), `rpm_republisher`, and `joystick_republisher` in `halleffect_controller`.',
      'Sensor fusion via `robot_localization` EKF (`ekf_filter_node` at 30 Hz, `two_d_mode: true`, publishing `/tf`) alongside a custom C++ `kalman_filter` node and `imu_republisher` in `rover_localization`.',
      'Serial hardware interface node (`simple_serial_transmitter.cpp` using `libserial-dev`) in `rover_firmware` and visualization node (`trajectory_drawer.cpp`) in `rover_utils`.',
    ],
    keyFiles: [
      'src/halleffect_controller/src/simple_controller.cpp',
      'src/halleffect_controller/src/noisy_controller.cpp',
      'src/halleffect_controller/src/rpm_republisher.cpp',
      'src/halleffect_controller/src/joystick_republisher.cpp',
      'src/rover_description/urdf/rover.urdf.xacro',
      'src/rover_description/urdf/rover_ros2_control.xacro',
      'src/rover_firmware/src/simple_serial_transmitter.cpp',
      'src/rover_localization/config/ekf.yaml',
      'src/rover_localization/src/kalman_filter.cpp',
      'src/rover_localization/src/imu_republisher.cpp',
      'src/rover_utils/src/trajectory_drawer.cpp',
    ],
    hardwareAndSensors: [
      'Differential-drive wheel Hall-effect RPM encoders',
      'IMU (`imu_republisher` feeding EKF / Kalman filter)',
      'Gamepad joystick teleoperation (`teleop_twist_joy_node`)',
      'Serial-connected motor microcontroller (`libserial-dev`)',
    ],
    metadata: {
      ros2Packages: [
        'halleffect_controller',
        'rover_description',
        'rover_firmware',
        'rover_localization',
        'rover_utils',
        'urdf_tutorial_cpp',
      ],
      ekfFrequencyHz: 30,
      ekfTwoDMode: true,
    },
  },
  {
    id: 'sporthub',
    name: 'SportHub',
    fullName: 'Chripsss/SportHub',
    url: 'https://github.com/Chripsss/SportHub',
    description:
      'Multi-station ESP32/Arduino sports science timing, RFID registration, and PHP/SQL telemetry suite (no GitHub description set).',
    primaryLanguage: 'C++',
    languagesBytes: {
      'C++': 332548,
      Python: 20634,
      PHP: 8263,
      HTML: 3833,
    },
    defaultBranch: 'main',
    createdAt: '2025-09-18T08:39:37Z',
    pushedAt: '2025-09-26T10:32:46Z',
    totalFiles: 98,
    architectureHighlights: [
      'Modular embedded sketches spanning five drill domains: Sprint (`SPRINT32_LEFT/RIGHT`, `SPRINT_FINALE`), Agility (`AGILITY32`, `AGILITY_FINALE*`, wireless `Pole1–3`/`Station1–6`), Reaction (`REACTION32`, `REACTION_FINALE`, wireless button nodes with LED rings and pairing), Smart Wall (`SMART_WALL32`, `Wall1`), and Shooting Accuracy (`SHOOTING_ACCURACY32`).',
      'RFID athlete onboarding via `READ_RFID_FULL.ino`, `REGISTRATION.ino`, and a Python Tkinter desktop app (`user_registration_updated.py`) reading serial UIDs and inserting into MySQL via `pymysql`.',
      'Local HTTP telemetry ingestion backend in PHP (`AGILITY32.php`, `REACTION_TRAINING32.php`, `REGISTRATION.php`, `SHOOTING_ACCURACY32.php`, `SMART_WALL32.php`, `SPRINT32_LEFT/RIGHT.php`) backed by SQL schema backup (`display.sql`).',
      'Includes `test_send_data.py` HTTP GET smoke test posting UID, time, speed, and penalty fields to `AGILITY32.php`.',
    ],
    keyFiles: [
      'Code Sports Science/Arduino_ESP_Code/AGILITY_FINALE3/AGILITY_FINALE3.ino',
      'Code Sports Science/Arduino_ESP_Code/REACTION_FINALE/REACTION_FINALE.ino',
      'Code Sports Science/Arduino_ESP_Code/SPRINT_FINALE/SPRINT_FINALE.ino',
      'Code Sports Science/Arduino_ESP_Code/SMART_WALL_FINALE3/SMART_WALL_FINALE3.ino',
      'Code Sports Science/Arduino_ESP_Code/SHOOTING_ACCURACY32/SHOOTING_ACCURACY32.ino',
      'IMPORTANT_Wireless Button Development/NEW/ButtonStation_Latest_RFID_wPairing/ButtonStation_Latest_RFID_wPairing.ino',
      'Registration RFID Sport Science/user_registration_updated.py',
      'Database Backup/PHP database/AGILITY32.php',
      'Database Backup/SQL database/display.sql',
      'test_send_data.py',
    ],
    hardwareAndSensors: [
      'ESP32 and Arduino microcontrollers',
      'RFID readers (player UID registration and station tagging)',
      'Wireless button nodes with LED rings and pairing sketches',
      'Wireless agility gate poles & smart-wall hit sensors',
      'Buzzer feedback module',
    ],
    metadata: {
      subsystems: [
        'Sprint',
        'Agility',
        'Reaction',
        'Smart Wall',
        'Shooting Accuracy',
        'RFID Registration',
      ],
      backendStack: 'PHP + MySQL (HTTP GET endpoints) + Python Tkinter serial client',
    },
  },
  {
    id: 'boids',
    name: 'boids',
    fullName: 'Chripsss/boids',
    url: 'https://github.com/Chripsss/boids',
    description: 'matlab // testing',
    primaryLanguage: 'MATLAB',
    languagesBytes: { MATLAB: 11286 },
    defaultBranch: 'main',
    createdAt: '2025-09-17T09:05:04Z',
    pushedAt: '2025-10-18T03:41:54Z',
    totalFiles: 2,
    architectureHighlights: [
      'Two self-contained single-file 3D MATLAB simulations implementing Craig Reynolds flocking rules (alignment, cohesion, inverse-distance separation) with toroidal wraparound boundaries.',
      '`boids3d.m` (141 lines): `N = 50` agents in a `[-50, 50]³` world, `dt = 0.05 s`, `neighRad = 8.0`, `sepRad = 3.0`, `maxSpeed = 6.0`, `maxSteer = 0.35`, weights `wAlign = 0.8`, `wCoh = 0.7`, `wSep = 1.5`.',
      '`boids3d_leader.m` (196 lines): `N = 20` followers in a `[-500, 500]³` world, `dt = 0.005 s`, tracking a leader on a circular path (`R = 180`, `z0 = 0`, `ω = 0.05 rad/s`) with position/velocity guidance (`wLeadPos = 400`, `wLeadVel = 320.2`), plus optional `KDTreeSearcher` acceleration when the Statistics and Machine Learning Toolbox is available.',
    ],
    keyFiles: ['boids3d.m', 'boids3d_leader.m'],
    hardwareAndSensors: ['Software simulation only (MATLAB 3D visualization)'],
    metadata: {
      boids3dParams: 'N=50, dt=0.05 s, worldSize=50, neighRad=8.0, sepRad=3.0',
      boids3dLeaderParams: 'N=20, dt=0.005 s, worldSize=500, R=180, omega=0.05 rad/s',
      usesKDTreeFallback: 'Checks exist(\'KDTreeSearcher\',\'class\') == 8',
    },
  },
];

export const GITHUB_METADATA = {
  owner: 'Chripsss',
  profileUrl: 'https://github.com/Chripsss',
  fetchedAt: '2026-12-28',
  repoCount: GITHUB_REPOS.length,
} as const;

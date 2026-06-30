export const MAX_NPCS_PER_FLOOR = 3;
export const STICKIES_PER_LOBBY_PAGE = 30; // 10 per wall × 3 walls
export const COMMENTS_PER_FLOOR_PAGE = 5;
export const COMMENT_PREVIEW_CHARS = 100;
export const TITLE_PREVIEW_CHARS = 60;

export const WINDOW_BRIGHTNESS_MAX_COMMENTS = 50; // comments at which brightness caps

export const COLOR_OPEN_STICKY = '#e53935'; // red — open issue
export const COLOR_CLOSED_STICKY = '#43a047'; // green — closed issue

export const PROXIMITY_INTERACT_RADIUS = 1.5; // meters
export const TELEPORT_E_KEY = 'KeyE';

export const PHASE_1_FLOOR_COUNT = 5;
export const PHASE_1_FLOOR_NAMES = ['Bugs', 'Features', 'Docs', 'Refactor', 'Ops'];

export const ROOM_SIZE = 20; // floor footprint, units
export const WALL_HEIGHT = 4;
export const WALL_THICKNESS = 0.2;
export const FLOOR_THICKNESS = 0.2;
export const FLOOR_PITCH = WALL_HEIGHT + FLOOR_THICKNESS; // vertical distance between stacked floors

export const COLOR_NORTH_WALL = '#7a8a9a'; // tinted so player knows direction
export const COLOR_WALL = '#c9c9c9';
export const COLOR_FLOOR = '#9b9b9b';
export const WALL_OPACITY = 0.4; // semi-transparent so the player can see floors from outside

export const CORKBOARD_WIDTH = 16;
export const CORKBOARD_HEIGHT = 3;
export const CORKBOARD_INSET = 0.05; // recess depth from wall surface
export const COLOR_CORKBOARD = '#8a5a36';

export const STAIRWELL_SIZE = 4;
export const STAIRWELL_OFFSET_X = 6; // stairwell center offset from room center
export const STAIRWELL_OFFSET_Z = 6;
export const STAIR_STEP_COUNT = 8;
export const STAIR_STEP_DEPTH = 0.6;

export const ELEVATOR_INTERIOR = 3; // footprint, opposite corner from the stairwell
export const ELEVATOR_OFFSET_X = -6;
export const ELEVATOR_OFFSET_Z = -6;
export const ELEVATOR_LANDING_CLEARANCE = 1; // height above the floor slab to land at

export const FADE_DURATION_MS = 300;

export const LOBBY_ROOM_SIZE = 30; // lobby footprint is bigger than a regular floor
export const LOBBY_WALL_COLOR = '#f0f0e8';
export const LOBBY_NORTH_WALL_COLOR = '#a8c0d8';
export const LOBBY_POINT_LIGHT_INTENSITY = 60;
export const LOBBY_POINT_LIGHT_DISTANCE = 35;

export const LOBBY_CORKBOARD_WIDTH = 12;
export const LOBBY_CORKBOARD_HEIGHT = 4;

export const STICKY_WIDTH = 1.6;
export const STICKY_HEIGHT = 1.1;
export const STICKY_GRID_COLS = 5;
export const STICKY_GRID_ROWS = 2;
export const STICKY_GRID_GAP_X = 0.4;
export const STICKY_GRID_GAP_Y = 0.3;
export const STICKY_PIN_DEPTH = 0.06; // how far a sticky sits off the corkboard surface

export const DESK_SIZE: [number, number, number] = [1.4, 1, 1.4];
export const COLOR_DESK = '#5b3a22';

export const NPC_CAPSULE_RADIUS = 0.3;
export const NPC_CAPSULE_HALF_HEIGHT = 0.5;
export const NPC_SPEED = 1.5; // units/second
export const NPC_PAUSE_SECONDS = 2;
export const NPC_PER_FLOOR = 3; // 1 seated at the desk + 2 patrolling, capped by MAX_NPCS_PER_FLOOR
export const NPC_WAYPOINTS: [number, number][] = [
  [-3, -3],
  [3, -3],
  [3, 3],
  [-3, 3],
];

export const CHARACTER_MODEL_SCALE = 1;
// Quaternius rigs are foot-rooted; offset places feet at the capsule collider's bottom.
const PLAYER_CAPSULE_HALF_HEIGHT = 0.6;
const PLAYER_CAPSULE_RADIUS = 0.3;
export const PLAYER_MODEL_Y_OFFSET = -(PLAYER_CAPSULE_HALF_HEIGHT + PLAYER_CAPSULE_RADIUS);
export const NPC_MODEL_Y_OFFSET = -(NPC_CAPSULE_HALF_HEIGHT + NPC_CAPSULE_RADIUS);

export const CHARACTER_STORAGE_KEY = 'sprintcity-player-character';

// GTA-style chase camera: positioned behind the character along its facing direction.
export const CAMERA_DISTANCE = 5; // units behind the character
export const CAMERA_HEIGHT = 2.5; // height above the character's feet
export const CAMERA_LOOK_HEIGHT = 1.2; // look-at point height above the character's feet

export const PLAYER_TURN_SPEED = 2.5; // radians/second, left/right arrow turn rate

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

export const CORKBOARD_WIDTH = 16;
export const CORKBOARD_HEIGHT = 3;
export const CORKBOARD_INSET = 0.05; // recess depth from wall surface
export const COLOR_CORKBOARD = '#8a5a36';

export const STAIRWELL_SIZE = 4;
export const STAIRWELL_OFFSET_X = 6; // stairwell center offset from room center
export const STAIRWELL_OFFSET_Z = 6;
export const STAIR_STEP_COUNT = 8;
export const STAIR_STEP_DEPTH = 0.6;

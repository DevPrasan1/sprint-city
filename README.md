# Sprint City — Product & Design Document

## 1. Concept

Sprint City is a 3D browser-based simulation that turns a GitHub repository into a walkable building. Each issue becomes a floor. Engineers connect with their GitHub account, walk around floors, read ticket details pinned on corkboard walls, see assignees as NPCs at the desk, comment, take role-based actions, and — if combat is enabled — punch each other GTA-style.

The metaphor:

| Real World            | Sprint City                                              |
| --------------------- | -------------------------------------------------------- |
| GitHub Repository     | A City                                                   |
| Milestone             | One Building (within the city)                           |
| Issue                 | One Floor in that milestone's building                   |
| Issue title + body    | Title sheet pinned on north corkboard wall               |
| Body's inline images  | Photos pinned around the title sheet                     |
| Comments              | Sticky notes pinned on east corkboard wall (paginated)   |
| Comment inline images | Photos pinned next to that comment's sticky              |
| Metadata              | West corkboard — assignees, labels, milestone, age, PRs  |
| Assignees             | NPCs sitting/standing at the floor's central desk        |
| Author + last commenter | Additional NPCs wandering the floor                    |
| Open issue            | Floor above ground, lit window                           |
| Closed issue          | Floor in basement (underground), dark window             |
| Comment count         | Window brightness (linear, caps at 50)                   |
| Logged-in engineer    | Playable character with role permissions                 |

## 2. Why this exists

Sprint City is not "Jira but pretty." It is built on three observations:

1. **Tickets are abstract.** A list of issue titles doesn't communicate weight, history, or social texture. A room with a desk, papers pinned to corkboard, and the assignee standing there does.
2. **Engineering work is social but invisible.** You don't see who is "in" a ticket the way you see who is at a desk. Spatial presence fixes that.
3. **Long meetings need a release valve.** Letting players punch each other on the floor of a stuck ticket is funny, harmless, and the kind of thing that makes a tool sticky.

Sprint City is a presence-and-context layer over GitHub, not a productivity tool.

## 3. Core Loop

```
1. User logs in with GitHub OAuth (scope: public_repo to start)
2. User pastes a public GitHub repo URL  (e.g. github.com/facebook/react)
3. If repo has milestones → row of buildings on a street, one per milestone
   If repo has no milestones → single building, all issues inside
4. User picks a building, enters the lobby
5. Lobby walls show 30 issue sticky notes (10 per wall, 3 walls)
   Red = open, Green = closed (in this milestone), Next-page arrow for more
6. User walks to a sticky, presses E → teleports to that floor
   (or uses stairs/elevator for sequential navigation)
7. On the floor:
   - North wall = title + body + inline images pinned to corkboard
   - East wall = comments (5 sticky notes per page, prev/next)
   - West wall = metadata board (assignees, labels, milestone, PRs)
   - South wall = entrance back to stairs/elevator
   - Center = desk with assignee NPCs + action terminal
8. User can: comment, change label, close issue (role-permitting)
9. User can also: punch other players on the floor (PvP, opt-in)
10. User leaves → goes to another floor, another milestone-building, or another repo
```

## 4. World Structure

### City level (Phase 3+)
```
A repo with multiple milestones → city of buildings on a street

[ Building: v18.0 ]  [ Building: v18.1 ]  [ Building: Backlog ]
        |                    |                      |
     facade               facade                 facade
   (milestone           (milestone            (no-milestone
    name + logo)         name + logo)          issues)
        |                    |                      |
─────street─────────────────street──────────────street─────

User walks along the street, picks a building, enters its lobby.
```

If a repo has no milestones, only one building is built — no street view, direct lobby entry. The "Backlog" building only appears alongside other milestone buildings.

### Building level
```
[Roof / signage with repo + milestone name]
[Open issue floors — newest at top, brightness = comment count]
   ⋮
[Open issue floor 3]
[Open issue floor 2]
[Open issue floor 1 — most recent open issue]
[Lobby — ground floor — sticky note directory]
[Closed issue floor -1]
[Closed issue floor -2]
   ⋮
[Closed issue floors — within current milestone only, dark windows]
[Basement bottom]
```

Floor numbering: Lobby = 0. Open floors = +1, +2... going up. Closed floors = -1, -2... going down. Real GitHub issue number shown on signage at each floor.

### Floor level
```
                    NORTH WALL
              ┌─────────────────────┐
              │  📌 TITLE SHEET     │
              │  📌 [body text]     │
              │  📌 [image]  📌     │
              │  [pinned inline]    │
              └─────────────────────┘
   WEST WALL                          EAST WALL
   ┌─────────┐                        ┌──────────┐
   │ 📌 META │                        │ 📌 COM 1 │
   │ Assignee│      DESK              │ 📌 COM 2 │
   │ Labels  │   ┌───────┐            │ 📌 COM 3 │
   │ Milestone│  │ NPCs  │            │ 📌 COM 4 │
   │ Linked  │   │ here  │            │ 📌 COM 5 │
   │ PRs     │   │   💻  │            │  < prev  │
   └─────────┘   └───────┘            │  next >  │
                                      └──────────┘
              ┌─────────────────────┐
              │   ENTRANCE          │
              │   (stairs/elev)     │
              └─────────────────────┘
                    SOUTH WALL
```

All four content walls are corkboards. Everything is pinned via sticky notes, printed sheets, or photos. The aesthetic is "investigator's evidence board" mixed with "office bulletin board." Walk close to any note → readable text appears. Press E on a note → full content opens in HTML overlay.

## 5. Roles (mapped to GitHub permissions)

| Role            | GitHub Permission     | What they can do                          |
| --------------- | --------------------- | ----------------------------------------- |
| Visitor         | None / unauth         | Walk around, read only, no actions        |
| Contributor     | Triage / Write        | Comment, add reactions, change labels     |
| Maintainer      | Maintain / Admin      | All above + close issue, reassign         |
| Building Owner  | Repo owner            | All above + open new floors (issues)      |

Role is detected via `GET /repos/{owner}/{repo}/collaborators/{username}/permission`. Cached for the session. Visible as a badge above the player character's head.

## 6. NPCs on a floor

Cap: max 3 NPCs per floor (performance + visual clarity).

- **Assignee(s)** sit at the desk. If 1 assignee → centered. If 2-3 → side by side.
- **If no assignees**: issue author sits at the desk by default.
- **Author** (separately) walks the floor if not already at the desk.
- **Last commenter** walks the floor.
- Each NPC's head texture = their GitHub avatar.
- NPCs use simple random-waypoint patrol AI on the floor.

## 7. Building Exterior

The exterior is a dashboard the player reads before entering.

| Visual cue              | Meaning                                             |
| ----------------------- | --------------------------------------------------- |
| Building height         | Total floor count (open + closed in milestone)      |
| Window position         | Open at top, closed in basement                     |
| Open floor order        | Newest at top (sorted by creation date, descending) |
| Window brightness       | Comment count, linear scale, 0=dark, 50+=max bright |
| Closed floor windows    | Dark / off, slightly grayed exterior                |
| Building style          | Glass-and-steel office tower (corporate, modern)    |
| Facade signage          | Repo name + milestone name                          |
| Lobby (ground floor)    | Brightly lit, transparent windows showing stickies  |

A repo with one hot issue at the top and otherwise dim windows reads as "they have one critical problem everyone's debating." Uniform medium brightness reads as "steady moderate activity." This is the dashboard layer Sprint City offers that GitHub's web UI cannot.

## 8. Lobby

The lobby is the master directory of all issues in this milestone-building.

- 3 corkboard walls (north, east, west) — south is entrance from outside
- 10 sticky notes per wall = 30 stickies visible per page
- Each sticky shows: issue title (truncated to 60 chars), issue number, author avatar
- **Red sticky = open issue. Green sticky = closed issue** (closed only shown if in milestone)
- Pagination: "Next page" arrow on a corkboard corner if >30 issues exist
- Player walks to a sticky, presses E → teleport directly to that floor (skips stairs/elevator)
- Stairs and elevator also work for sequential floor navigation

The lobby is always lit. Player respawns here if disconnected. Combat is disabled here.

## 9. PvP / Combat

Not a serious feature. It exists because it makes the space feel alive.

**Rules:**
- Combat is **opt-in per player** (toggle in user menu, default off)
- Only players with combat enabled can hit or be hit
- Punches do cosmetic damage only — knockback animation, screen shake
- No persistent health or death — character ragdolls for 3 seconds, gets back up
- **Disabled in lobby** (safe zone)
- **Disabled on Phase-1 hardcoded floors** (no real issue context)
- Optional Phase 3: maintainer can mark an issue as "no-combat" via a label
- Combat state is ephemeral — no persistence, no kill feed

If a workplace deploys Sprint City and combat is unwanted, server-level config flag disables it entirely.

## 10. Phased Build Plan

The project is split into three phases. Each is independently shippable and demoable.

---

### **PHASE 1 — The Building** (No GitHub, no real data)

**Goal:** A working 3D building you can walk around in, with NPCs, multiple floors, and stairs. Zero GitHub integration. Pure simulation playground.

**Scope:**
- Multi-story building shell — 5 hardcoded floors + lobby
- Lobby on Floor 0 with placeholder sticky notes
- Stairs between floors + working elevator
- Third-person character controller (WASD + mouse) via `ecctrl`
- 5-10 NPCs walking around floors with simple AI (random waypoint patrol)
- Working desks with sitting NPCs (placeholder avatars)
- 4 corkboard walls per floor with placeholder pinned sheets
- Basic lighting + skybox
- Single-player only
- No street view — just the building

**Out of scope for Phase 1:**
- GitHub data, OAuth, milestones, building exterior brightness
- Real comment pillars / stickies with content
- Combat
- Multiplayer
- Persistent state
- City of multiple buildings

**Success criteria:**
- Load the app → directly inside the building lobby
- Walk from lobby to Floor 5 via stairs OR elevator OR sticky-note teleport
- See NPCs going about their business on each floor
- 60fps on a mid laptop
- Camera never clips through walls
- All floor layouts use the same template

**Estimated effort with Claude Code: 3-5 sessions (~15-20 hours).**

---

### **PHASE 2 — GitHub Connection** (Read-only data, single building)

**Goal:** User pastes a public GitHub repo URL, the building reshapes to reflect that repo. Read-only — no actions yet. Single-building only (street view of multiple buildings is Phase 3).

**Scope:**

**Auth & input:**
- Landing page: "Enter a GitHub repo URL" + "Login with GitHub" button
- GitHub OAuth Web Flow (scope: `public_repo`)
- Backend stores token in HTTP-only cookie
- If repo has multiple milestones: dropdown to pick which one to enter (single building per session)
- If repo has no milestones: skip dropdown, build single building with all issues

**Building generation:**
- Open issues become floors above lobby, sorted newest at top
- Closed issues in the chosen milestone become basement floors
- Real issue number shown on each floor's signage
- Building height matches actual floor count (no 20-cap — lazy load floor content)
- Building exterior renders with correct window brightness per floor (linear, 0=dark, 50=max)

**Floor content (rendered from GitHub data):**
- North wall: title sheet + body markdown (plain text preview) + inline images pinned
- East wall: comments paginated 5 per page, prev/next arrows
- West wall: metadata — assignees, labels, milestone, age, linked PRs
- Desk NPCs spawn for assignees (max 3, fallback to author)
- NPC head textures = real GitHub avatars

**Lobby:**
- 30 sticky notes (10 per wall × 3 walls), paginated
- Red = open, green = closed (in milestone)
- Walk + E to teleport to floor

**Data layer:**
- Octokit on backend, proxied via `/api/github/*`
- TanStack Query on frontend with aggressive caching
- Refetch only on floor entry (not polling)
- Retry 3× silently on error, then construction-sign overlay

**Out of scope for Phase 2:**
- Writing comments / closing issues / any GitHub mutations
- Combat
- Multiplayer
- Row of buildings (street view)
- Private repos (need richer OAuth scope)

**Success criteria:**
- Enter `github.com/facebook/react` → pick milestone → see correct building height
- Each floor shows real issue content on its corkboards
- Assignee NPCs have real GitHub avatars
- Comment pagination works
- Closed-in-milestone floors visible as basement, darker
- API rate limiting handled gracefully

**Estimated effort with Claude Code: 4-6 sessions (~20-30 hours).**

---

### **PHASE 3 — Interaction, City, Multiplayer, Combat**

**Goal:** Full vision. Engineers take real actions on tickets. Multiple users see each other. Combat is enabled. Row of milestone-buildings forms an actual city.

**Scope:**

**Interaction system:**
- Walk near a sticky / pillar / NPC → press E → full content overlay
- Action terminal at desk: add comment, react, change label, close issue, reassign
- All writes go through authenticated Octokit on backend
- Optimistic UI with rollback on failure

**Role detection:**
- On building entry, fetch user's permission on this repo
- Show/hide action buttons based on role
- Role badge above character head

**Progressive OAuth scope:**
- Default `public_repo` scope
- If user opens a private repo, prompt for upgrade to `repo` scope

**City (multiple buildings):**
- Repos with multiple milestones render as a row of buildings on a street
- Buildings labeled with milestone name on facade
- "Backlog" building for no-milestone issues
- Player walks the street, picks a building to enter
- Camera transitions smoothly between buildings

**Multiplayer:**
- Socket.io server tracks connected players per building & floor
- Building-wide presence count visible (HUD shows "5 in this building")
- Same-floor players see each other's avatars walking around
- Position + rotation sync at 20Hz
- Text chat overlay scoped to current floor

**Combat:**
- Combat toggle in user menu
- Punch animation, knockback via Rapier physics
- Ragdoll for 3 seconds on hit, then revival
- Disabled in lobby, optionally per-floor via label

**Polish:**
- Loading states, error boundaries
- Sound: footsteps, ambient office hum, punch SFX
- Mobile-responsive landing page (game itself is desktop-only)
- Construction-sign retry UX for failed floors

**Persistence:**
- Session via HTTP-only cookie
- Last visited building stored in localStorage
- No game-state persistence — GitHub is source of truth

**Out of scope (post-launch):**
- Issue creation (creating new floors in-world)
- PR support as separate floors
- Voice chat
- Mobile gameplay
- Repo-language-based building styling

**Estimated effort with Claude Code: 6-10 sessions (~30-50 hours).**

---

## 11. Tech Stack (summary)

Full rationale and conventions are in `CLAUDE.md`. Headline:

```
Frontend:  Vite + React 18 + TypeScript (strict)
3D:        React Three Fiber + Drei + Rapier + ecctrl
State:     Zustand (client) + TanStack Query (server data)
UI:        Tailwind + shadcn/ui (HTML overlays via Drei <Html>)
Backend:   Node 20 + Express + TypeScript
GitHub:    @octokit/rest
Realtime:  Socket.io (Phase 3 only)
Auth:      GitHub OAuth Web Flow, HTTP-only cookie
Assets:    KayKit City Builder Bits (GLB), Quaternius characters (GLB)
Deploy:    Vercel (frontend), Railway (backend)
```

## 12. Non-Goals

- A replacement for GitHub's web UI (we render a subset, not all of it)
- A project management tool with reporting, burndowns, velocity
- A serious productivity multiplier (it's a presence layer)
- A general-purpose virtual office (use Gather.town)
- Mobile-first (game is desktop, landing page is responsive)
- Offline-capable

## 13. Open Questions (deferred to Phase 3 planning)

These are explicitly deferred. Phase 1 and Phase 2 do not need answers:

1. **Combat skin** — punches only, or props (chairs, keyboards) as weapons?
2. **Floor templates per label** — different layout for bug vs feature, or single template?
3. **PRs** — separate floor, annex to related issue, or ignored?
4. **Issue creation** — can a maintainer "build a new floor" in-world by creating an issue?
5. **Multi-repo city** — does a GitHub org become a district with multiple repos as cities?
6. **Repo-language styling** — JS = yellow accents, Rust = orange, etc.?

## 14. Reference Repos & Assets

**Starter codebase:**
- `github.com/wass08/r3f-3rd-person-controller-final` — character controller reference
- `github.com/pmndrs/ecctrl` — the controller package we'll use

**3D Assets (free / CC0):**
- KayKit City Builder Bits — modular building pieces
- Quaternius Ultimate Character Pack — NPCs and player
- Kenney.nl Furniture Kit — desks, chairs, props

**APIs:**
- GitHub REST API v3 via `@octokit/rest`
- GitHub OAuth Apps — register at `github.com/settings/developers`

## 15. Risk & Mitigation

| Risk                                       | Mitigation                                                |
| ------------------------------------------ | --------------------------------------------------------- |
| GitHub rate limit (60/hr unauth)           | OAuth gives 5000/hr; cache aggressively with React Query  |
| 3D perf drops with many NPCs               | Cap NPCs per floor (3 max), use instanced meshes          |
| Character clips through walls              | Rapier physics with proper colliders on shell             |
| Image attachments huge / slow              | Lazy-load only when player approaches the wall            |
| Issue body has unsafe HTML                 | DOMPurify before rendering, plain text on wall            |
| Multiplayer cheating                       | Server is authoritative for combat & positions            |
| Combat offends workplace deployers         | Server config flag to disable globally                    |
| Building has 1000+ floors                  | Lazy load floor content on entry; lobby paginates 30/page |
| User picks "wrong" milestone               | Dropdown shows issue count per milestone for context      |
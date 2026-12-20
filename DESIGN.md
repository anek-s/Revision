# My Hub — design system
Updated 20 December 2026

## Product intent
A private A-level workspace for focused daily planning, revision and university preparation.
Keep the established functionality and original study materials. Prioritize clear next actions over ornamental imagery. The visual language is quiet, contemporary and platform-native in feel, but is an original interface, not a reproduction of another product.

## Visual tokens
- Typeface: system sans-serif (-apple-system, BlinkMacSystemFont, Segoe UI, system-ui); no downloads.
- Light: canvas #F5F5F9, surface #FFFFFF, text #171924, muted #626675, border #E6E6EE, action #5148B7.
- Dark: canvas #15151B, surface #22232A, text #F5F5FA, muted #B4B6C2, border #393A46, accent #BCB6FF.
- Subject accents: Maths #2E62C4, Further Maths #7045B8, Physics #087E71, DT #B75918; use semantic text labels as well as color.
- Radius: buttons 11–12px; standard cards 17–19px; hero 20–23px. Space on a 4/8px rhythm with 14–32px responsive page gutters.
- Typography: 16px body; 13–14px secondary; 19px section; 28–41px primary heading. Tabular numbers for stats and timers.
- Elevation is confined to subtle shadows, sticky navigation and important actions.

## Layout and components
- Desktop: 242px sidebar, sticky translucent header, centered content capped at 1320px, 4-column quick cards and two-column overview.
- Tablet/mobile (980px and below): a dismissible navigation drawer plus four primary destinations (Home, Revision, Cards, Calendar) and More. Keep all existing pages available.
- Small mobile: two-column quick cards, stacked content, safe-area-aware bottom bar. Avoid horizontal overflow and overlap.
- Home: greeting, actionable daily counts for tasks, study minutes and due cards, quick access, tasks and upcoming dates, suggested revision.
- Revision: completion and remaining topics, four subject cards, deadlines and timer.
- Flashcards: clear question, answer and marking actions; 2-column grade controls on mobile. Preserve exact original card IDs, wording, sources and review scheduling.
- Buttons: consistent primary/secondary states, descriptive accessible names, keyboard focus ring; use recognizable vector icons already in the app. Never rely on hover or color alone.
- Forms: maintain visible labels or accessible names, specific errors, explicit backup/restore controls. Empty states describe an action.

## Motion
Use responsive transforms and opacity, not expensive animated layouts. 140–180ms for button feedback and progress; 230ms for page/drawer transitions. Motion explains the action, never loops for decoration. Honor prefers-reduced-motion; preserve keyboard focus and predictable browser navigation.

## Data, privacy and constraints
- Existing Supabase authentication, owner-scoped RLS, tables and keys remain unchanged. Login uses the existing account; the app does not embed study data in the protected bundle. No password or service key in source.
- All 192 topic IDs and 200 source flashcard IDs remain intact. Online sync retains the same hub_entries schema. Prior local entries are recoverable via Settings; copy only missing keys and offer a private backup for conflicts.
- No external font, animation or design library, additional infrastructure, or paid service.
- Build using the installed dependencies and portable.sh. The resulting dist/index.html is a single static deployment artifact. Source data and personal backups are private; do not commit them to the public repository.

## Research and application
The following repositories were reviewed as design references, not installed or blindly executed:
- [Taste Skill](https://github.com/Leonxlnx/taste-skill) — original design direction, restrained typography, visual verification and use of the application's own stack; MIT.
- [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) — accessibility first, interaction sizing, responsive layout, semantic tokens and predictable navigation; MIT repository license. No third-party datasets or assets copied.
- [Awesome Design Skills / formerly Awesome Claude Design](https://github.com/bergside/awesome-design-skills) — reusable DESIGN.md structure, coherent tokens and component rules; MIT repository license. No commercial interface templates copied.
- [Design Motion Principles](https://github.com/kylezantos/design-motion-principles) — contextual motion, quick feedback, reduced motion and minimal transitions. Principles adapted from public documentation, no code copied.
- [Design.md Chrome](https://github.com/bergside/design-md-chrome) — document the actual stylesheet and component conventions as an implementation-ready blueprint; MIT. No extension installed or third-party site styles extracted.

All new CSS and interface decisions are original to My Hub. Future changes should follow this file and test existing data, navigation, auth and progress before release.

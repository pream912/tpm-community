## Prompt for TPM Community MVP Prototype

Create a Vue 3 + Vuetify prototype for the TPM Community Progressive Web App (Phase 1 MVP). The project uses Vue 3 with Vuetify and has been initialized with default settings using `npm create vuetify@latest`.

### Core Features to Implement:

#### 1. **Audio Streaming Module**
- Create an audio player component with:
  - Play/pause, seek controls, volume control
  - Background playback support
  - Progress bar with time display
  - Playlist/library view with song thumbnails and metadata
  - Synchronized lyrics display (simulate using LRC format - timestamped lyrics)
  - Full-text search within lyrics/scripts
  - Lock screen controls integration (use Media Session API)
  - Categories/collections for organizing audio content

#### 2. **News Board**
- News feed layout with:
  - Card-based design showing title, excerpt, cover image
  - Category filtering (tabs or dropdown)
  - Subcategory navigation
  - Individual article view with full content
  - Responsive grid layout
  - Search functionality for articles

#### 3. **Church Locator**
- Church directory with:
  - Search bar (by name, city, area)
  - List view of churches with basic info
  - Map integration (use static map for prototype or embed iframe)
  - Individual church detail page showing address
  - "Call" button (can link to `tel:` protocol)
  - Filter options

#### 4. **Subscription & Payments**
- Mock subscription interface:
  - Subscription tier card with features list
  - "Subscribe Now" button with modal
  - Payment form mockup (don't implement actual payment)
  - Premium content locked/unlocked states
  - Subscription status indicator

#### 5. **User Interface Requirements**
- Bottom navigation bar with icons for: Audio, News, Churches, Profile
- Top app bar with search and menu
- Responsive design (mobile-first)
- Loading states and skeleton screens
- Empty states for each module
- Modern, clean UI following Material Design principles

#### 6. **Mock Data Structure**
Create realistic mock data for:
- 10-15 audio tracks with metadata (title, artist, duration, cover image, LRC lyrics)
- 8-10 news articles with categories
- 15-20 church listings with location data
- User profile data

#### 7. **Additional Features**
- User authentication UI (login/signup forms - no backend)
- Profile page showing subscription status
- Settings page
- PWA manifest configuration
- Dark mode toggle

### Technical Requirements:
- Use Vue 3 Composition API
- Vuetify 3 components
- Vue Router for navigation
- Pinia for state management (optional but recommended)
- Use local storage to persist audio playback position and user preferences
- Responsive design using Vuetify's grid system
- Icons from Material Design Icons (mdi)

### Design Guidelines:
- Use a cohesive color scheme (suggest primary: purple/blue, accent: complementary color)
- Maintain consistent spacing and typography
- Add smooth transitions and animations
- Include micro-interactions for better UX
- Focus on accessibility (proper contrast, aria labels)

### Deliverable:
A fully functional frontend prototype that demonstrates all Phase 1 features with mock data, ready for user testing and client demonstration. The prototype should showcase the user flow and interactive elements without requiring backend integration.

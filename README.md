# Video Platform Frontend

A React-based frontend application for a video sharing platform with user authentication, video management, and social features.

## Features

### User Management
- User registration with avatar upload
- Login/logout functionality
- Profile management (update details, avatar, cover image)
- User channel profiles
- Watch history tracking

### Video Management
- Video upload with thumbnail
- Video browsing with pagination and search
- Video playback
- Video details and metadata

### Social Features
- Video comments system
- Like/unlike videos and comments
- User subscriptions
- Playlists management
- Tweet functionality

## Tech Stack

- **Framework:** React 18 with Vite
- **Styling:** CSS3
- **HTTP Client:** Axios (recommended)
- **State Management:** React Context/Redux (to be implemented)
- **Routing:** React Router DOM
- **File Upload:** Multipart form handling

## API Integration

### Base Configuration
```javascript
const API_BASE_URL = 'http://localhost:3000/api/v1'
```

### Authentication Flow
1. **Register:** POST `/users/register` - Multipart form with avatar
2. **Login:** POST `/users/login` - Returns access & refresh tokens
3. **Token Storage:** Store tokens in localStorage/sessionStorage
4. **Auto-refresh:** Implement token refresh logic
5. **Logout:** POST `/users/logout` - Clear stored tokens

### Key API Endpoints

#### User Management (`/api/v1/users`)
- `POST /register` - User registration
- `POST /login` - User authentication
- `POST /logout` - User logout
- `GET /current-user` - Get current user
- `PATCH /update-account` - Update user details
- `PATCH /avatar` - Update avatar
- `PATCH /cover-image` - Update cover image
- `GET /c/:username` - Get user channel
- `GET /history` - Get watch history

#### Video Management (`/api/v1/videos`)
- `GET /` - Get videos with pagination/search
- `POST /` - Upload video
- `GET /:videoId` - Get video details
- `PATCH /:videoId` - Update video
- `DELETE /:videoId` - Delete video

#### Comments (`/api/v1/comments`)
- `GET /:videoId` - Get video comments
- `POST /:videoId` - Add comment
- `PATCH /c/:commentId` - Update comment
- `DELETE /c/:commentId` - Delete comment

#### Likes (`/api/v1/likes`)
- `POST /toggle/v/:videoId` - Toggle video like
- `POST /toggle/c/:commentId` - Toggle comment like

#### Subscriptions (`/api/v1/subscriptions`)
- `POST /c/:channelId` - Toggle subscription
- `GET /c/:channelId` - Get channel subscribers
- `GET /u/:subscriberId` - Get user subscriptions

#### Playlists (`/api/v1/playlist`)
- `POST /` - Create playlist
- `GET /:playlistId` - Get playlist
- `PATCH /:playlistId` - Update playlist
- `DELETE /:playlistId` - Delete playlist
- `PATCH /add/:videoId/:playlistId` - Add video to playlist
- `PATCH /remove/:videoId/:playlistId` - Remove video from playlist

## Project Structure

```
src/
├── components/
│   ├── Auth/
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   └── ProtectedRoute.jsx
│   ├── Video/
│   │   ├── VideoCard.jsx
│   │   ├── VideoPlayer.jsx
│   │   ├── VideoUpload.jsx
│   │   └── VideoList.jsx
│   ├── User/
│   │   ├── Profile.jsx
│   │   ├── Channel.jsx
│   │   └── Settings.jsx
│   ├── Common/
│   │   ├── Header.jsx
│   │   ├── Sidebar.jsx
│   │   └── Loading.jsx
│   └── UI/
├── pages/
│   ├── Home.jsx
│   ├── VideoDetail.jsx
│   ├── Channel.jsx
│   ├── Profile.jsx
│   └── Upload.jsx
├── services/
│   ├── api.js
│   ├── auth.js
│   ├── video.js
│   └── user.js
├── context/
│   ├── AuthContext.jsx
│   └── VideoContext.jsx
├── utils/
│   ├── constants.js
│   ├── helpers.js
│   └── validators.js
├── hooks/
│   ├── useAuth.js
│   └── useApi.js
└── styles/
    ├── globals.css
    └── components/
```

## Setup Instructions

1. **Install Dependencies**
```bash
npm install
```

2. **Required Packages**
```bash
npm install axios react-router-dom
```

3. **Environment Variables**
Create `.env` file:
```
VITE_API_BASE_URL=http://localhost:5173/api/v1
```

4. **Start Development Server**
```bash
npm run dev
```

## Implementation Guidelines

### Authentication
- Implement JWT token management
- Create protected routes
- Handle token expiration
- Implement auto-logout on token expiry

### File Uploads
- Use FormData for multipart uploads
- Implement progress indicators
- Handle file validation (size, type)
- Preview functionality for images/videos

### State Management
- Use Context API for global state
- Implement user authentication state
- Manage video data and pagination
- Handle loading and error states

### Error Handling
- Implement global error boundary
- Handle API errors gracefully
- Show user-friendly error messages
- Implement retry mechanisms

### Performance
- Implement lazy loading for components
- Use React.memo for optimization
- Implement virtual scrolling for large lists
- Optimize image/video loading

## API Response Format

All API responses follow this structure:
```javascript
{
  statusCode: number,
  data: object | array,
  message: string,
  success: boolean
}
```

## Development Guidelines

1. **Component Structure:** Use functional components with hooks
2. **Styling:** Follow BEM methodology for CSS classes
3. **API Calls:** Centralize in service files
4. **Error Handling:** Implement consistent error boundaries
5. **Loading States:** Show loading indicators for async operations
6. **Form Validation:** Implement client-side validation
7. **Responsive Design:** Ensure mobile-first approach

## Build & Deployment

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## Contributing

1. Follow the established folder structure
2. Implement proper error handling
3. Add loading states for all async operations
4. Ensure responsive design
5. Write clean, readable code
6. Test all API integrations
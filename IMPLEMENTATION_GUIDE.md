# Frontend Implementation Guide

This guide provides implementation details for integrating the backend API with the React frontend.

## Service Files Created

All API services are located in `src/services/`:

- **users.js** - User authentication and profile management
- **videos.js** - Video upload, update, delete, and fetching
- **comments.js** - Comment management
- **likes.js** - Like/unlike functionality
- **playlists.js** - Playlist management
- **subscriptions.js** - Channel subscription management
- **tweets.js** - Tweet management

## Environment Setup

Create `.env` file in frontend root:

```env
VITE_USER_API_BASE_URL=http://localhost:8000/api/v1
```

## Authentication Flow

### 1. Register User
```javascript
import { registerUser } from '../services/users';

const handleRegister = async (formData) => {
  const data = new FormData();
  data.append('fullName', formData.fullName);
  data.append('username', formData.username);
  data.append('email', formData.email);
  data.append('password', formData.password);
  data.append('avatar', formData.avatar); // File
  if (formData.coverImage) data.append('coverImage', formData.coverImage);
  
  const user = await registerUser(data);
};
```

### 2. Login User
```javascript
import { loginUser } from '../services/users';

const handleLogin = async (credentials) => {
  const data = await loginUser({
    email: credentials.email, // or username
    password: credentials.password
  });
  // data.user, data.accessToken, data.refreshToken
};
```

### 3. Logout User
```javascript
import { logoutUser } from '../services/users';

const handleLogout = async () => {
  await logoutUser();
  // Clear user state
};
```

### 4. Get Current User (Protected Routes)
```javascript
import { getCurrentUser } from '../services/users';

useEffect(() => {
  getCurrentUser()
    .then(setUser)
    .catch(() => setUser(null));
}, []);
```

## Video Management

### Upload Video
```javascript
import { uploadVideo } from '../services/videos';

const handleUpload = async (videoData) => {
  const formData = new FormData();
  formData.append('title', videoData.title);
  formData.append('description', videoData.description);
  formData.append('videoFile', videoData.videoFile); // File
  formData.append('thumbnail', videoData.thumbnail); // File
  
  const video = await uploadVideo(formData);
};
```

### Get All Videos (with pagination)
```javascript
import { getAllVideos } from '../services/videos';

const fetchVideos = async (page = 1) => {
  const data = await getAllVideos({
    page,
    limit: 10,
    query: 'search term', // optional
    sortBy: 'createdAt', // optional
    sortType: 'desc' // optional
  });
  // data.docs, data.totalPages, data.hasNextPage
};
```

### Get Single Video
```javascript
import { getVideoById } from '../services/videos';

const fetchVideo = async (videoId) => {
  const video = await getVideoById(videoId);
};
```

### Update Video
```javascript
import { updateVideo } from '../services/videos';

const handleUpdate = async (videoId, updates) => {
  const formData = new FormData();
  if (updates.title) formData.append('title', updates.title);
  if (updates.description) formData.append('description', updates.description);
  if (updates.thumbnail) formData.append('thumbnail', updates.thumbnail);
  
  const video = await updateVideo(videoId, formData);
};
```

### Delete Video
```javascript
import { deleteVideo } from '../services/videos';

const handleDelete = async (videoId) => {
  await deleteVideo(videoId);
};
```

### Toggle Publish Status
```javascript
import { togglePublishStatus } from '../services/videos';

const handleTogglePublish = async (videoId) => {
  const result = await togglePublishStatus(videoId);
  // result.isPublished
};
```

## Comment System

### Get Video Comments
```javascript
import { getVideoComments } from '../services/comments';

const fetchComments = async (videoId, page = 1) => {
  const data = await getVideoComments(videoId, { page, limit: 10 });
  // data.docs, data.totalPages
};
```

### Add Comment
```javascript
import { addComment } from '../services/comments';

const handleAddComment = async (videoId, content) => {
  const comment = await addComment(videoId, content);
};
```

### Update Comment
```javascript
import { updateComment } from '../services/comments';

const handleUpdateComment = async (commentId, content) => {
  const comment = await updateComment(commentId, content);
};
```

### Delete Comment
```javascript
import { deleteComment } from '../services/comments';

const handleDeleteComment = async (commentId) => {
  await deleteComment(commentId);
};
```

## Like System

### Toggle Video Like
```javascript
import { toggleVideoLike } from '../services/likes';

const handleLike = async (videoId) => {
  const result = await toggleVideoLike(videoId);
  // result.isLiked, result.likesCount
};
```

### Toggle Comment Like
```javascript
import { toggleCommentLike } from '../services/likes';

const handleLike = async (commentId) => {
  const result = await toggleCommentLike(commentId);
};
```

### Get Liked Videos
```javascript
import { getLikedVideos } from '../services/likes';

const fetchLikedVideos = async () => {
  const videos = await getLikedVideos();
};
```

## Playlist Management

### Create Playlist
```javascript
import { createPlaylist } from '../services/playlists';

const handleCreate = async (name, description) => {
  const playlist = await createPlaylist(name, description);
};
```

### Get Playlist
```javascript
import { getPlaylistById } from '../services/playlists';

const fetchPlaylist = async (playlistId) => {
  const playlist = await getPlaylistById(playlistId);
  // playlist.videos, playlist.totalVideos, playlist.totalViews
};
```

### Add Video to Playlist
```javascript
import { addVideoToPlaylist } from '../services/playlists';

const handleAddVideo = async (videoId, playlistId) => {
  const playlist = await addVideoToPlaylist(videoId, playlistId);
};
```

### Remove Video from Playlist
```javascript
import { removeVideoFromPlaylist } from '../services/playlists';

const handleRemoveVideo = async (videoId, playlistId) => {
  const playlist = await removeVideoFromPlaylist(videoId, playlistId);
};
```

### Get User Playlists
```javascript
import { getUserPlaylists } from '../services/playlists';

const fetchPlaylists = async (userId) => {
  const playlists = await getUserPlaylists(userId);
};
```

## Subscription System

### Toggle Subscription
```javascript
import { toggleSubscription } from '../services/subscriptions';

const handleSubscribe = async (channelId) => {
  const result = await toggleSubscription(channelId);
  // result.isSubscribed, result.subscribersCount
};
```

### Get Channel Subscribers
```javascript
import { getChannelSubscribers } from '../services/subscriptions';

const fetchSubscribers = async (channelId) => {
  const data = await getChannelSubscribers(channelId);
  // data.subscribers, data.subscribersCount
};
```

### Get Subscribed Channels
```javascript
import { getSubscribedChannels } from '../services/subscriptions';

const fetchSubscriptions = async (userId) => {
  const channels = await getSubscribedChannels(userId);
};
```

## Tweet System

### Create Tweet
```javascript
import { createTweet } from '../services/tweets';

const handleCreateTweet = async (content) => {
  const tweet = await createTweet(content);
};
```

### Get User Tweets
```javascript
import { getUserTweets } from '../services/tweets';

const fetchTweets = async (userId, page = 1) => {
  const data = await getUserTweets(userId, { page, limit: 10 });
  // data.docs, data.totalPages
};
```

### Update Tweet
```javascript
import { updateTweet } from '../services/tweets';

const handleUpdateTweet = async (tweetId, content) => {
  const tweet = await updateTweet(tweetId, content);
};
```

### Delete Tweet
```javascript
import { deleteTweet } from '../services/tweets';

const handleDeleteTweet = async (tweetId) => {
  await deleteTweet(tweetId);
};
```

## User Profile Management

### Update Account Details
```javascript
import { updateAccountDetails } from '../services/users';

const handleUpdate = async (fullName, email) => {
  const user = await updateAccountDetails(fullName, email);
};
```

### Update Avatar
```javascript
import { updateAvatar } from '../services/users';

const handleAvatarUpdate = async (file) => {
  const user = await updateAvatar(file);
};
```

### Update Cover Image
```javascript
import { updateCoverImage } from '../services/users';

const handleCoverUpdate = async (file) => {
  const user = await updateCoverImage(file);
};
```

### Change Password
```javascript
import { changePassword } from '../services/users';

const handlePasswordChange = async (oldPassword, newPassword) => {
  await changePassword(oldPassword, newPassword);
};
```

### Get Channel Profile
```javascript
import { getUserChannelProfile } from '../services/users';

const fetchChannel = async (username) => {
  const channel = await getUserChannelProfile(username);
  // channel.subscribersCount, channel.isSubscribed
};
```

### Get Watch History
```javascript
import { getWatchHistory } from '../services/users';

const fetchHistory = async () => {
  const videos = await getWatchHistory();
};
```

## Dashboard Analytics

### Get Channel Stats
```javascript
import { getChannelStats } from '../services/users';

const fetchStats = async (channelId) => {
  const stats = await getChannelStats(channelId);
  // stats.totalVideos, stats.totalViews, stats.totalSubscribers, stats.totalLikes
};
```

### Get Channel Videos
```javascript
import { getChannelVideos } from '../services/users';

const fetchChannelVideos = async (channelId, page = 1) => {
  const data = await getChannelVideos(channelId, { page, limit: 10 });
};
```

## Error Handling

All service functions throw errors that should be caught:

```javascript
try {
  const result = await someServiceFunction();
  // Handle success
} catch (error) {
  console.error(error.message);
  // Display error to user
}
```

## Response Format

All successful responses follow this structure:

```javascript
{
  statusCode: 200,
  data: { /* response data */ },
  message: "Success message",
  success: true
}
```

Error responses:

```javascript
{
  statusCode: 400,
  data: null,
  message: "Error message",
  success: false,
  errors: []
}
```

## Authentication

- Cookies are automatically handled by `axios.defaults.withCredentials = true`
- Access token is stored in httpOnly cookie
- No manual token management needed in frontend
- Protected routes check user state from AuthContext

## Component Examples

### Video Player Component
```javascript
import { useState, useEffect } from 'react';
import { getVideoById } from '../services/videos';
import { toggleVideoLike } from '../services/likes';

const VideoPlayer = ({ videoId }) => {
  const [video, setVideo] = useState(null);
  const [isLiked, setIsLiked] = useState(false);

  useEffect(() => {
    getVideoById(videoId).then(setVideo);
  }, [videoId]);

  const handleLike = async () => {
    const result = await toggleVideoLike(videoId);
    setIsLiked(result.isLiked);
  };

  if (!video) return <div>Loading...</div>;

  return (
    <div>
      <video src={video.videoFile} controls />
      <h1>{video.title}</h1>
      <p>{video.description}</p>
      <button onClick={handleLike}>
        {isLiked ? 'Unlike' : 'Like'} ({video.likes})
      </button>
    </div>
  );
};
```

### Channel Profile Component
```javascript
import { useState, useEffect } from 'react';
import { getUserChannelProfile } from '../services/users';
import { toggleSubscription } from '../services/subscriptions';

const ChannelProfile = ({ username }) => {
  const [channel, setChannel] = useState(null);

  useEffect(() => {
    getUserChannelProfile(username).then(setChannel);
  }, [username]);

  const handleSubscribe = async () => {
    const result = await toggleSubscription(channel._id);
    setChannel({ ...channel, isSubscribed: result.isSubscribed });
  };

  if (!channel) return <div>Loading...</div>;

  return (
    <div>
      <img src={channel.coverImage} alt="Cover" />
      <img src={channel.avatar} alt={channel.fullName} />
      <h1>{channel.fullName}</h1>
      <p>{channel.subscribersCount} subscribers</p>
      <button onClick={handleSubscribe}>
        {channel.isSubscribed ? 'Unsubscribe' : 'Subscribe'}
      </button>
    </div>
  );
};
```

## Best Practices

1. **Error Handling**: Always wrap service calls in try-catch blocks
2. **Loading States**: Show loading indicators during API calls
3. **Optimistic Updates**: Update UI immediately, revert on error
4. **Pagination**: Implement infinite scroll or pagination for lists
5. **File Uploads**: Show upload progress for large files
6. **Caching**: Consider caching frequently accessed data
7. **Debouncing**: Debounce search inputs to reduce API calls

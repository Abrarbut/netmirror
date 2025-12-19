# YouTube Video Integration Guide

## How It Works

The website now supports YouTube video integration for all movies. When you click on any movie, a YouTube trailer will automatically play in the modal.

## How to Add YouTube Video IDs

1. Open `assets/js/youtube-videos.js`
2. Find the movie you want to add a video for in the `movieYouTubeVideos` object
3. Get the YouTube video ID:
   - Go to YouTube and find the trailer/video
   - Copy the URL (e.g., `https://www.youtube.com/watch?v=dQw4w9WgXcQ`)
   - The part after `v=` is your video ID (`dQw4w9WgXcQ`)
4. Replace `'YOUR_VIDEO_ID'` with the actual video ID

Example:
```javascript
'Commando3': 'dQw4w9WgXcQ', // Commando 3 trailer
```

## Movie Modal Classes

The modal classes match the class names in the HTML. Here are the current mappings:

- **Latest Movies**: `Commando3`, `Knivesout`, `Bharat`, `Jumanji`
- **Adults Section**: `Rocketman`, `Doctorsleep`, `kabir`, `Joker`
- **Kids Section**: `tzp`, `Chillarparty`, `ganesha`, `Toystory`
- **Gujarati Section**: `gk`, `gujjubhai`, `thaijase`, `Reva`

## Features

- ✅ Videos autoplay when modal opens
- ✅ Videos stop when modal closes (saves bandwidth)
- ✅ Responsive design (works on mobile)
- ✅ Easy to add new videos - just update the JavaScript object

## Adding Videos to Homepage Slider (Optional)

If you want to replace Vimeo videos on the homepage with YouTube:

1. Find the iframe in `index.html` (around line 139)
2. Replace the Vimeo iframe with:
```html
<iframe src="https://www.youtube.com/embed/VIDEO_ID?autoplay=1" 
        allow="autoplay; fullscreen" 
        allowfullscreen=""></iframe>
```

Replace `VIDEO_ID` with your YouTube video ID.

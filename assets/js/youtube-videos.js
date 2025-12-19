// YouTube Video IDs mapping for each movie
// Format: 'ModalClassName': 'YouTubeVideoID'
// To get YouTube video ID: 
//   1. Go to YouTube and find your video/trailer
//   2. Copy the URL (e.g., https://www.youtube.com/watch?v=dQw4w9WgXcQ)
//   3. The part after "v=" is your video ID (e.g., dQw4w9WgXcQ)
//   4. Replace 'YOUR_VIDEO_ID' below with the actual video ID
const movieYouTubeVideos = {
    // Latest Movies Section
    'Commando3': 'qGqiHJTsRkQ',
    'Knivesout': 'qGqiHJTsRkQ',
    'Bharat': 'qGqiHJTsRkQ',
    'Jumanji': 'qGqiHJTsRkQ',
    
    // Adults Section
    'Rocketman': 'qGqiHJTsRkQ',
    'Doctorsleep': 'qGqiHJTsRkQ',
    'kabir': 'qGqiHJTsRkQ',
    'Joker': 'qGqiHJTsRkQ',
    
    // Kids Section
    'tzp': 'qGqiHJTsRkQ',
    'Chillarparty': 'qGqiHJTsRkQ',
    'ganesha': 'qGqiHJTsRkQ',
    'Toystory': 'qGqiHJTsRkQ',
    
    // Gujarati Section
    'gk': 'qGqiHJTsRkQ',
    'gujjubhai': 'qGqiHJTsRkQ',
    'thaijase': 'qGqiHJTsRkQ',
    'Reva': 'qGqiHJTsRkQ',
    
    // Popular Movies (from homepage)
    'wednesday': 'qGqiHJTsRkQ',
    'commando2': 'qGqiHJTsRkQ',
    'gujju2': 'qGqiHJTsRkQ',
    'avtar': 'qGqiHJTsRkQ'
};

// Function to get YouTube embed URL
function getYouTubeEmbedUrl(videoId) {
    return `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`;
}

// Function to create YouTube iframe
function createYouTubeIframe(videoId) {
    const iframe = document.createElement('iframe');
    iframe.src = getYouTubeEmbedUrl(videoId);
    iframe.width = '100%';
    iframe.height = '400';
    iframe.frameBorder = '0';
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    iframe.allowFullscreen = true;
    iframe.style.borderRadius = '8px';
    iframe.style.marginBottom = '20px';
    return iframe;
}

// Function to add YouTube video to modal
function addYouTubeVideoToModal(modalClass, videoId) {
    if (!videoId || videoId === 'YOUR_VIDEO_ID') {
        console.log(`No video ID provided for ${modalClass}`);
        return;
    }

    // Wait for modal to be available
    const modalElement = document.querySelector(`.modal.${modalClass}`);
    if (!modalElement) {
        console.log(`Modal ${modalClass} not found`);
        return;
    }

    const modalBody = modalElement.querySelector('.modal-body');
    if (!modalBody) {
        console.log(`Modal body not found for ${modalClass}`);
        return;
    }

    // Check if video container already exists
    let videoContainer = modalBody.querySelector('.youtube-video-container');
    if (!videoContainer) {
        // Create video container
        videoContainer = document.createElement('div');
        videoContainer.className = 'youtube-video-container';
        videoContainer.style.marginBottom = '20px';
        
        // Insert video container at the beginning of modal body
        const firstChild = modalBody.firstElementChild;
        modalBody.insertBefore(videoContainer, firstChild);
    }

    // Create or update iframe
    let iframe = videoContainer.querySelector('iframe');
    if (!iframe) {
        iframe = createYouTubeIframe(videoId);
        videoContainer.appendChild(iframe);
    } else {
        iframe.src = getYouTubeEmbedUrl(videoId);
    }
}

// Initialize YouTube videos when modals are opened
document.addEventListener('DOMContentLoaded', function() {
    // Use Bootstrap modal event to add video when modal is shown
    $(document).on('show.bs.modal', '.modal', function(e) {
        const modalElement = $(this);
        // Get all classes and find the movie class (exclude 'modal', 'fade', 'show')
        const classes = modalElement.attr('class').split(' ').filter(cls => 
            cls !== 'modal' && cls !== 'fade' && cls !== 'show' && cls !== ''
        );
        
        // Try to find matching video ID from classes
        let videoId = null;
        let modalClass = null;
        
        for (let cls of classes) {
            if (movieYouTubeVideos[cls]) {
                videoId = movieYouTubeVideos[cls];
                modalClass = cls;
                break;
            }
        }
        
        if (videoId && modalClass) {
            // Use setTimeout to ensure modal is fully rendered
            setTimeout(function() {
                addYouTubeVideoToModal(modalClass, videoId);
            }, 100);
        }
    });

    // Stop video when modal is closed
    $(document).on('hidden.bs.modal', '.modal', function(e) {
        const videoContainer = $(this).find('.youtube-video-container');
        if (videoContainer.length) {
            const iframe = videoContainer.find('iframe');
            if (iframe.length) {
                // Remove src to stop video playback
                iframe.attr('src', '');
            }
        }
    });
});

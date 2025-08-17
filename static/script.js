document.addEventListener('DOMContentLoaded', function() {
    const moodButtons = document.querySelectorAll('.mood-btn');
    const loginPrompt = document.querySelector('.login-prompt');
    const loginBtn = document.getElementById('login-btn');
    const playlistContainer = document.querySelector('.playlist-container');
    const playlistEmbed = document.getElementById('playlist-embed');
    const saveBtn = document.getElementById('save-btn');
    const loading = document.querySelector('.loading');
    
    let selectedMood = null;
    let accessToken = null;
    let generatedPlaylistId = null;
    
    // Mood selection
    moodButtons.forEach(button => {
        button.addEventListener('click', function() {
            selectedMood = this.getAttribute('data-mood');
            
            // Check if user is already logged in
            const storedToken = localStorage.getItem('spotify_access_token');
            if (storedToken) {
                accessToken = storedToken;
                generatePlaylist();
            } else {
                loginPrompt.classList.remove('hidden');
            }
        });
    });
    
    // Spotify login
    loginBtn.addEventListener('click', function() {
        // Redirect to backend Spotify auth endpoint
        window.location.href = '/login';
    });
    
    // Save playlist button
    saveBtn.addEventListener('click', function() {
        if (generatedPlaylistId) {
            // In a real app, this would be handled by the backend
            alert('Playlist saved to your Spotify account!');
        }
    });
    
    // Check if we're returning from Spotify auth with a token
    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get('token');
    const mood = urlParams.get('mood');
    
    if (token && mood) {
        accessToken = token;
        localStorage.setItem('spotify_access_token', token);
        selectedMood = mood;
        generatePlaylist();
    }
    
    // Generate playlist function
    async function generatePlaylist() {
        loginPrompt.classList.add('hidden');
        loading.classList.remove('hidden');
        
        try {
            // In a real app, this would call your backend which then calls Spotify API
            // For this demo, we'll simulate it
            
            // Simulate API call delay
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            // Mock playlist ID based on mood
            const mockPlaylists = {
                happy: '37i9dQZF1DXdPec7aLTmlC',
                sad: '37i9dQZF1DX7qK8ma5wgG1',
                focus: '37i9dQZF1DX9uKNf5jGX6m',
                party: '37i9dQZF1DXaXB8fQg7xif',
                workout: '37i9dQZF1DX76Wlfdnj7AP'
            };
            
            generatedPlaylistId = mockPlaylists[selectedMood];
            
            // Create embed
            playlistEmbed.innerHTML = `
                <iframe src="https://open.spotify.com/embed/playlist/${generatedPlaylistId}" 
                        width="100%" 
                        height="380" 
                        frameborder="0" 
                        allowtransparency="true" 
                        allow="encrypted-media">
                </iframe>
            `;
            
            loading.classList.add('hidden');
            playlistContainer.classList.remove('hidden');
        } catch (error) {
            console.error('Error generating playlist:', error);
            loading.classList.add('hidden');
            alert('Error generating playlist. Please try again.');
        }
    }
});
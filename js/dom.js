let isDarkMode = true;

function toggleMode() {
    const body = document.querySelector('body');
    const profileImg = document.querySelector('.ukuran-profile');
    const modeText = document.querySelector('.mode-text');
    const modeContainer = document.querySelector('.mode-container');
    const textColor = document.querySelector('h1');
    
    isDarkMode = !isDarkMode;
    
    if (isDarkMode) {
        body.style.background = 'radial-gradient(circle at center, #000814 0%, #000814 10%, #000000 100%)';
        profileImg.src = '/assets/profile.jpeg';
        modeText.textContent = 'Dark Mode';
        textColor.style.color = 'white';
        modeContainer.classList.remove('light');
    } else {
        body.style.background = 'radial-gradient(circle at center, #f0f4f8 0%, #e8eef3 10%, #ffffff 100%)';
        profileImg.src = '/assets/profile-light.jpeg';
        modeText.textContent = 'Light Mode';
        textColor.style.color = 'black';
        modeContainer.classList.add('light');
    }
}

document.addEventListener('DOMContentLoaded', function() {
    const modeContainer = document.querySelector('.mode-container');
    
    modeContainer.addEventListener('click', toggleMode);
});
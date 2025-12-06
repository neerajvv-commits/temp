// Logout functionality
const logoutBtn = document.getElementById('logoutBtn');

if (logoutBtn) {
    logoutBtn.addEventListener('click', function() {
        // Clear any stored session data
        localStorage.removeItem('userEmail');
        sessionStorage.clear();
        
        // Redirect to login page
        window.location.href = 'index.html';
    });
}

// Animate stat numbers on load
function animateValue(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const current = Math.floor(progress * (end - start) + start);
        element.textContent = current;
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Animate stats when page loads
window.addEventListener('load', function() {
    const totalGamesEl = document.getElementById('totalGames');
    const achievementsEl = document.getElementById('achievements');
    const playTimeEl = document.getElementById('playTime');
    const friendsEl = document.getElementById('friends');
    
    if (totalGamesEl) {
        const value = parseInt(totalGamesEl.textContent);
        totalGamesEl.textContent = '0';
        setTimeout(() => animateValue(totalGamesEl, 0, value, 2000), 300);
    }
    
    if (achievementsEl) {
        const value = parseInt(achievementsEl.textContent);
        achievementsEl.textContent = '0';
        setTimeout(() => animateValue(achievementsEl, 0, value, 2000), 500);
    }
    
    if (playTimeEl) {
        const value = parseInt(playTimeEl.textContent);
        playTimeEl.textContent = '0h';
        setTimeout(() => {
            let current = 0;
            const interval = setInterval(() => {
                current += Math.ceil(value / 40);
                if (current >= value) {
                    current = value;
                    clearInterval(interval);
                }
                playTimeEl.textContent = current + 'h';
            }, 50);
        }, 700);
    }
    
    if (friendsEl) {
        const value = parseInt(friendsEl.textContent);
        friendsEl.textContent = '0';
        setTimeout(() => animateValue(friendsEl, 0, value, 2000), 900);
    }
});

// Add click handlers for action buttons
document.querySelectorAll('.action-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const action = this.querySelector('span').textContent;
        console.log(`Action clicked: ${action}`);
        // Add your action handlers here
    });
});

// Add hover effects to activity items
document.querySelectorAll('.activity-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.transform = 'translateX(5px)';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.transform = 'translateX(0)';
    });
});

// Check if user is logged in (simple check)
window.addEventListener('load', function() {
    // In a real app, you'd check for a valid session/token
    // For demo purposes, we'll just check if we came from login
    const referrer = document.referrer;
    if (!referrer.includes('index.html') && !sessionStorage.getItem('loggedIn')) {
        // If not coming from login page and no session, redirect to login
        // Uncomment the line below in production
        // window.location.href = 'index.html';
    } else {
        // Mark as logged in
        sessionStorage.setItem('loggedIn', 'true');
    }
});


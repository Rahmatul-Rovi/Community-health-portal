// --- GLOBAL STATE ---
let currentUser = null; // Stores logged-in user role: 'patient', 'doctor', 'admin', or null

// --- DOM ELEMENTS ---
const pages = document.querySelectorAll('.page-content');
const publicNav = document.getElementById('public-nav');
const dashboardNav = document.getElementById('dashboard-nav');
const userRoleDisplay = document.getElementById('user-role-display');
const loginForm = document.getElementById('loginForm');
const registrationForm = document.getElementById('registrationForm');
const languagePickerBtn = document.getElementById('languagePickerBtn');
const languageDropdown = document.getElementById('languageDropdown');

// --- PAGE MAPPING (All page IDs from index.html) ---
const PAGE_MAPPING = {
    'home': 'home',
    'login': 'login',
    'registration': 'registration',
    'public-info': 'public-info',
    'patient-dashboard': 'patient-dashboard',
    'doctor-dashboard': 'doctor-dashboard',
    'admin-dashboard': 'admin-dashboard',
    'profile-settings': 'profile-settings',
    'health-screening': 'health-screening',
    'ehr': 'ehr',
    'appointment-booking': 'appointment-booking',
    'appointment-list': 'appointment-list',
    'teleconsultation': 'teleconsultation',
    'prescription-list': 'prescription-list', // Patient view
    'patient-list': 'patient-list', // Doctor/Admin view
    'prescription-form': 'prescription-form', // Doctor action
    'user-management': 'user-management', // Admin action
    'reports': 'reports' // Doctor/Admin view
};


// --- NAVIGATION FUNCTION (CORE LOGIC) ---
function navigate(targetPageId, role = null) {
    // 1. Set role if login action
    if (role) {
        currentUser = role;
        if (role === 'patient') { targetPageId = 'patient-dashboard'; }
        else if (role === 'doctor') { targetPageId = 'doctor-dashboard'; }
        else if (role === 'admin') { targetPageId = 'admin-dashboard'; }
    }
    
    const finalPageId = PAGE_MAPPING[targetPageId] || targetPageId;
    console.log(`[NAV]: Navigating to ${finalPageId}`);

    // 2. Hide all pages
    pages.forEach(page => page.style.display = 'none');

    // 3. Show the target page
    const targetPage = document.getElementById(finalPageId);
    if (targetPage) {
        targetPage.style.display = 'block';
        window.scrollTo(0, 0); // Scroll to top on new page load
    } else {
        // Fallback for pages not in PAGE_MAPPING (should not happen now)
        document.getElementById('home').style.display = 'block';
        currentUser = null;
        console.error(`Page ID '${finalPageId}' not found. Showing Home.`);
    }

    // 4. Update Header Navigation
    updateHeaderNav();
}

/**
 * NEW: Handles all button clicks within the dashboards.
 * @param {string} targetPage - The ID of the page to navigate to (e.g., 'health-screening').
 */
function handleDashboardNavigation(targetPage) {
    if (!currentUser) {
        alert('You must be logged in to access this feature.');
        return;
    }
    // We navigate directly using the navigate function
    navigate(targetPage);
}


function updateHeaderNav() {
    if (currentUser) {
        // Logged In: Show Dashboard Nav (Logout button)
        publicNav.style.display = 'none';
        dashboardNav.style.display = 'flex';
        userRoleDisplay.textContent = `Role: ${currentUser.charAt(0).toUpperCase() + currentUser.slice(1)}`;
    } else {
        // Logged Out: Show Public Nav (Login, Register buttons)
        publicNav.style.display = 'flex';
        dashboardNav.style.display = 'none';
    }
}

function logout() {
    currentUser = null;
    alert('Logged out successfully.');
    navigate('home');
}

// --- FORM HANDLING ---

// Login Logic Simulation
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const username = document.getElementById('usernameOrEmail').value.toLowerCase();
        
        let role = null;
        if (username === 'patient' || username === 'p@test.com') {
            role = 'patient';
        } else if (username === 'doctor' || username === 'd@test.com') {
            role = 'doctor';
        } else if (username === 'admin' || username === 'a@test.com') {
            role = 'admin';
        } else {
            alert('Login Failed: Invalid username/password. Try "patient", "doctor", or "admin".');
            return;
        }

        alert(`Login Successful! Redirecting to ${role.toUpperCase()} Dashboard.`);
        loginForm.reset();
        navigate('dashboard', role); // Use 'dashboard' with role to trigger navigation
    });
}

// Registration Logic Simulation
if (registrationForm) {
    registrationForm.addEventListener('submit', function(e) {
        e.preventDefault();
        console.log('[REG]: Registration data submitted for patient.');
        
        // This simulates a successful registration and redirects to login
        alert('Registration Successful! Redirecting to Login to activate account.');
        registrationForm.reset();
        navigate('login');
    });
}

// --- LANGUAGE PICKER LOGIC ---
if (languagePickerBtn) {
    languagePickerBtn.addEventListener('click', () => {
        languageDropdown.classList.toggle('hidden');
    });

    languageDropdown.querySelectorAll('a').forEach(option => {
        option.addEventListener('click', (e) => {
            e.preventDefault();
            languageDropdown.classList.add('hidden');
            const newLang = e.target.getAttribute('data-lang').toUpperCase();
            
            // Update button display
            languagePickerBtn.innerHTML = `${newLang} <svg class="-mr-1 ml-2 h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd" /></svg>`;
            
            alert(`[LANGUAGE]: Language changed to ${newLang}. (Full translation is a backend feature)`);
        });
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', (event) => {
        if (!languagePickerBtn.contains(event.target) && !languageDropdown.contains(event.target)) {
            languageDropdown.classList.add('hidden');
        }
    });
}

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    // Start on the Home Page
    navigate('home'); 
    console.log("Portal Skeleton Initialized. Use 'patient', 'doctor', or 'admin' to log in.");
});
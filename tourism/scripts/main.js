// Main JavaScript Application
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the application
    initApp();
});

// Global variables
let currentTheme = localStorage.getItem('theme') || 'light';
let currentPage = 'home';

// Initialize application
function initApp() {
    // Set initial theme
    setTheme(currentTheme);
    
    // Setup event listeners
    setupEventListeners();
    
    // Load initial content
    loadFeaturedDestinations();
    
    // Load sample reports for demonstration
    loadSampleReports();
    
    console.log('Explore Assam Platform Initialized');
}

// Setup all event listeners
function setupEventListeners() {
    // Hamburger menu
    document.getElementById('hamburger').addEventListener('click', toggleSidebar);
    document.getElementById('closeSidebar').addEventListener('click', closeSidebar);
    
    // Navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.getAttribute('data-page');
            navigateToPage(page);
            closeSidebar();
        });
    });
    
    // Hero section buttons
    document.getElementById('exploreBtn').addEventListener('click', () => navigateToPage('explore'));
    document.getElementById('protectBtn').addEventListener('click', () => navigateToPage('protect'));
    
    // Theme toggle
    document.getElementById('themeToggle').addEventListener('change', function() {
        const theme = this.checked ? 'dark' : 'light';
        setTheme(theme);
    });
    
    // View all destinations button
    document.getElementById('viewAllDestinations').addEventListener('click', () => navigateToPage('explore'));
    
    // Report destruction button
    document.getElementById('reportDestructionBtn').addEventListener('click', openReportModal);
    document.getElementById('newReportBtn').addEventListener('click', openReportModal);
    
    // Modal events
    document.getElementById('closeModal').addEventListener('click', closeReportModal);
    document.getElementById('cancelReport').addEventListener('click', closeReportModal);
    
    // Report form submission
    document.getElementById('reportForm').addEventListener('submit', handleReportSubmission);
    
    // Protection page interactions
    document.getElementById('takePledge').addEventListener('click', handlePledge);
    document.getElementById('requestGuideBtn').addEventListener('click', showGuideInfo);
    
    // Reports filtering
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            filterReports(this.getAttribute('data-filter'));
        });
    });
    
    // Close sidebar when clicking outside
    document.addEventListener('click', function(e) {
        const sidebar = document.getElementById('sidebar');
        const hamburger = document.getElementById('hamburger');
        
        if (!sidebar.contains(e.target) && !hamburger.contains(e.target) && sidebar.classList.contains('active')) {
            closeSidebar();
        }
    });
    
    // Close modal when clicking outside
    document.getElementById('reportModal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeReportModal();
        }
    });
}

// Theme Management
function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    
    // Update toggle switch
    const themeToggle = document.getElementById('themeToggle');
    themeToggle.checked = theme === 'dark';
    
    currentTheme = theme;
}

// Sidebar Navigation
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.toggle('active');
}

function closeSidebar() {
    document.getElementById('sidebar').classList.remove('active');
}

// Page Navigation
function navigateToPage(page) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(p => p.style.display = 'none');
    
    // Remove active class from nav links
    document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
    
    // Show selected page
    switch(page) {
        case 'home':
            document.querySelector('.main-content').style.display = 'block';
            document.querySelector(`.nav-link[data-page="home"]`).classList.add('active');
            break;
        case 'explore':
            document.querySelector('.main-content').style.display = 'none';
            document.getElementById('explorePage').style.display = 'block';
            document.querySelector(`.nav-link[data-page="explore"]`).classList.add('active');
            loadAllDestinations();
            break;
        case 'protect':
            document.querySelector('.main-content').style.display = 'none';
            document.getElementById('protectPage').style.display = 'block';
            document.querySelector(`.nav-link[data-page="protect"]`).classList.add('active');
            break;
        case 'reports':
            document.querySelector('.main-content').style.display = 'none';
            document.getElementById('reportsPage').style.display = 'block';
            document.querySelector(`.nav-link[data-page="reports"]`).classList.add('active');
            break;
    }
    
    currentPage = page;
    window.scrollTo(0, 0);
}

// Load featured destinations (homepage preview)
function loadFeaturedDestinations() {
    const container = document.getElementById('destinationsPreview');
    const featuredDestinations = destinationsData.slice(0, 6); // First 6 destinations
    
    container.innerHTML = featuredDestinations.map(dest => `
        <div class="destination-card" onclick="showDestinationDetails(${dest.id})">
            <div class="card-image" style="background-image: url('${dest.imageUrl}')">
                ${dest.badges ? `<span class="card-badge">${dest.badges[0]}</span>` : ''}
            </div>
            <div class="card-content">
                <h3 class="card-title">${dest.name}</h3>
                <p class="card-location"><i class="fas fa-map-marker-alt"></i> ${dest.location}</p>
                <p class="card-description">${dest.description.substring(0, 120)}...</p>
                <div class="card-meta">
                    <span><i class="fas fa-star"></i> Popular for: ${dest.popularFor.split(',')[0]}</span>
                    <span><i class="fas fa-calendar"></i> Best: ${dest.bestTime}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Load all destinations
function loadAllDestinations() {
    const container = document.getElementById('allDestinations');
    
    container.innerHTML = destinationsData.map(dest => `
        <div class="destination-card" onclick="showDestinationDetails(${dest.id})">
            <div class="card-image" style="background-image: url('${dest.imageUrl}')">
                ${dest.badges ? `<span class="card-badge">${dest.badges[0]}</span>` : ''}
            </div>
            <div class="card-content">
                <h3 class="card-title">${dest.name}</h3>
                <p class="card-location"><i class="fas fa-map-marker-alt"></i> ${dest.location}</p>
                <p class="card-description">${dest.description}</p>
                <div class="card-meta">
                    <span><i class="fas fa-star"></i> Popular for: ${dest.popularFor.split(',')[0]}</span>
                    <span><i class="fas fa-calendar"></i> Best: ${dest.bestTime}</span>
                </div>
                <div class="destination-details mt-20">
                    <p><strong>Tourism Pressure:</strong> ${dest.tourismPressure}</p>
                    <p><strong>Responsible Tourism:</strong> ${dest.responsibleTourism}</p>
                    ${dest.mapUrl ? `<a href="${dest.mapUrl}" target="_blank" class="btn btn-outline btn-small">View on Map</a>` : ''}
                </div>
            </div>
        </div>
    `).join('');
}

// Show destination details (placeholder for future expansion)
function showDestinationDetails(id) {
    const destination = destinationsData.find(d => d.id === id);
    if (destination) {
        showToast(`More details about ${destination.name} coming soon!`);
    }
}

// Report System
function openReportModal() {
    document.getElementById('reportModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeReportModal() {
    document.getElementById('reportModal').classList.remove('active');
    document.getElementById('reportForm').reset();
    document.body.style.overflow = 'auto';
}

async function handleReportSubmission(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const reportData = {
        placeName: formData.get('placeName'),
        description: formData.get('description'),
        date: new Date().toISOString().split('T')[0],
        status: 'pending',
        imageUrl: null
    };
    
    // Handle photo upload
    const photoFile = formData.get('photoUpload');
    if (photoFile && photoFile.size > 0) {
        try {
            // In a real implementation, this would upload to Firebase Storage
            // For demo purposes, we'll simulate the upload
            showToast('Uploading photo...');
            await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate upload delay
            reportData.imageUrl = URL.createObjectURL(photoFile);
        } catch (error) {
            console.error('Photo upload failed:', error);
            showToast('Photo upload failed. Report will be submitted without image.');
        }
    }
    
    // Save to Firebase (in production)
    try {
        // Simulate Firebase save
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Add to sample reports for demo
        sampleReports.push({
            ...reportData,
            id: sampleReports.length + 1
        });
        
        closeReportModal();
        showToast('Report submitted successfully! Thank you for helping protect Assam.');
        
        // Refresh reports if on reports page
        if (currentPage === 'reports') {
            loadSampleReports();
        }
        
    } catch (error) {
        console.error('Report submission failed:', error);
        showToast('Failed to submit report. Please try again.');
    }
}

// Reports Display
function loadSampleReports() {
    const container = document.getElementById('reportsList');
    
    if (sampleReports.length === 0) {
        container.innerHTML = `
            <div class="text-center" style="padding: 50px;">
                <i class="fas fa-clipboard-list" style="font-size: 3rem; color: #ccc; margin-bottom: 20px;"></i>
                <h3>No reports submitted yet</h3>
                <p>Be the first to report any cultural or environmental concerns you observe.</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = sampleReports.map(report => `
        <div class="report-item ${report.status}">
            <div class="report-header">
                <h3 class="report-place">${report.placeName}</h3>
                <span class="report-status status-${report.status}">${report.status.charAt(0).toUpperCase() + report.status.slice(1)}</span>
            </div>
            <p class="report-description">${report.description}</p>
            ${report.imageUrl ? `<img src="${report.imageUrl}" alt="Report evidence" class="report-image">` : ''}
            <div class="report-meta">
                <span><i class="fas fa-calendar"></i> Reported on: ${formatDate(report.date)}</span>
                <span><i class="fas fa-info-circle"></i> Status: ${report.status}</span>
            </div>
        </div>
    `).join('');
}

function filterReports(filterType) {
    const reportItems = document.querySelectorAll('.report-item');
    
    reportItems.forEach(item => {
        if (filterType === 'all') {
            item.style.display = 'block';
        } else {
            const hasClass = item.classList.contains(filterType);
            item.style.display = hasClass ? 'block' : 'none';
        }
    });
}

// Protection Page Functions
function handlePledge() {
    const button = document.getElementById('takePledge');
    button.innerHTML = '<i class="fas fa-check"></i> Pledge Accepted!';
    button.classList.add('btn-success');
    button.disabled = true;
    showToast('Thank you for taking the responsible tourism pledge!');
}

function showGuideInfo() {
    showToast('Local guide information will be available soon. Contact us for immediate assistance.');
}

// Utility Functions
function showToast(message) {
    const toast = document.getElementById('toastMessage');
    const toastText = document.getElementById('toastText');
    
    toastText.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 4000);
}

function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Handle window resize for responsive adjustments
window.addEventListener('resize', function() {
    // Close sidebar on mobile when resizing to larger screens
    if (window.innerWidth > 768) {
        closeSidebar();
    }
});

// Performance optimization - Lazy loading for images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

console.log('Main JavaScript loaded successfully');
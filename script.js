// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// Add print functionality
function printItinerary() {
    window.print();
}

// Highlight current time activity
function highlightCurrentActivity() {
    const now = new Date();
    const currentTime = now.getHours() * 60 + now.getMinutes(); // Convert to minutes

    const activities = document.querySelectorAll('.activity');

    activities.forEach(activity => {
        const timeText = activity.querySelector('.time span').textContent;
        const timeMatch = timeText.match(/(\d+):(\d+)\s*(AM|PM)/);

        if (timeMatch) {
            let hours = parseInt(timeMatch[1]);
            const minutes = parseInt(timeMatch[2]);
            const period = timeMatch[3];

            // Convert to 24-hour format
            if (period === 'PM' && hours !== 12) {
                hours += 12;
            } else if (period === 'AM' && hours === 12) {
                hours = 0;
            }

            const activityTime = hours * 60 + minutes;

            // Highlight if within current time window (with 2-hour buffer)
            if (Math.abs(activityTime - currentTime) < 120) {
                activity.style.backgroundColor = '#fff9e6';
                activity.style.borderLeft = '5px solid #d4af37';
                activity.style.paddingLeft = '15px';
            }
        }
    });
}

// Add collapse/expand functionality for activities
function initCollapsibleActivities() {
    const activityHeaders = document.querySelectorAll('.activity-content h3');

    activityHeaders.forEach(header => {
        header.style.cursor = 'pointer';
        header.style.userSelect = 'none';

        // Add expand/collapse indicator
        const indicator = document.createElement('span');
        indicator.innerHTML = ' <i class="fas fa-chevron-down" style="font-size: 0.8em; transition: transform 0.3s;"></i>';
        header.appendChild(indicator);

        header.addEventListener('click', function() {
            const content = this.parentElement;
            const details = content.querySelectorAll('p, .recommendations, .tips, .budget');
            const chevron = indicator.querySelector('i');

            details.forEach(detail => {
                if (detail.style.display === 'none') {
                    detail.style.display = 'block';
                    chevron.style.transform = 'rotate(0deg)';
                } else {
                    detail.style.display = 'none';
                    chevron.style.transform = 'rotate(-90deg)';
                }
            });
        });
    });
}

// Create a "Checklist" mode - mark activities as done
function initChecklistMode() {
    const activities = document.querySelectorAll('.activity-content h3');

    activities.forEach(header => {
        // Check if already has checkbox
        if (!header.querySelector('.checklist-box')) {
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.className = 'checklist-box';
            checkbox.style.marginRight = '10px';
            checkbox.style.cursor = 'pointer';
            checkbox.style.transform = 'scale(1.3)';

            // Load saved state from localStorage
            const activityId = header.textContent.trim();
            const isChecked = localStorage.getItem(`activity-${activityId}`) === 'true';
            checkbox.checked = isChecked;

            if (isChecked) {
                header.parentElement.style.opacity = '0.6';
            }

            checkbox.addEventListener('change', function() {
                const activityContent = this.parentElement.parentElement;
                localStorage.setItem(`activity-${activityId}`, this.checked);

                if (this.checked) {
                    activityContent.style.opacity = '0.6';
                    activityContent.style.transition = 'opacity 0.3s';
                } else {
                    activityContent.style.opacity = '1';
                }
            });

            header.insertBefore(checkbox, header.firstChild);
        }
    });
}

// Add a button to toggle checklist mode
function addChecklistToggle() {
    const header = document.querySelector('header .container');
    const toggleBtn = document.createElement('button');
    toggleBtn.innerHTML = '<i class="fas fa-check-square"></i> Toggle Checklist';
    toggleBtn.style.cssText = `
        margin-top: 15px;
        padding: 10px 20px;
        background: white;
        color: #2c5530;
        border: none;
        border-radius: 25px;
        cursor: pointer;
        font-weight: 600;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        transition: all 0.3s;
    `;

    toggleBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
        this.style.boxShadow = '0 6px 12px rgba(0,0,0,0.15)';
    });

    toggleBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
        this.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
    });

    let checklistActive = false;

    toggleBtn.addEventListener('click', function() {
        checklistActive = !checklistActive;
        const checkboxes = document.querySelectorAll('.checklist-box');

        checkboxes.forEach(box => {
            box.style.display = checklistActive ? 'inline-block' : 'none';
        });

        this.style.background = checklistActive ? '#d4af37' : 'white';
        this.style.color = checklistActive ? 'white' : '#2c5530';
    });

    header.appendChild(toggleBtn);

    // Hide checkboxes initially
    setTimeout(() => {
        const checkboxes = document.querySelectorAll('.checklist-box');
        checkboxes.forEach(box => box.style.display = 'none');
    }, 100);
}

// Add scroll-to-top button
function addScrollToTop() {
    const scrollBtn = document.createElement('button');
    scrollBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #2c5530, #1a3a1f);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        font-size: 1.2rem;
        box-shadow: 0 4px 10px rgba(0,0,0,0.3);
        display: none;
        z-index: 1000;
        transition: all 0.3s;
    `;

    scrollBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1)';
    });

    scrollBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });

    scrollBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    document.body.appendChild(scrollBtn);

    // Show/hide based on scroll position
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollBtn.style.display = 'block';
        } else {
            scrollBtn.style.display = 'none';
        }
    });
}

// Add animation on scroll
function addScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease-out';
            }
        });
    }, {
        threshold: 0.1
    });

    document.querySelectorAll('.activity').forEach(activity => {
        observer.observe(activity);
    });
}

// Initialize all features when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initChecklistMode();
    addChecklistToggle();
    addScrollToTop();
    addScrollAnimations();
    highlightCurrentActivity();

    // Update current activity highlight every minute
    setInterval(highlightCurrentActivity, 60000);
});

// Add keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + P for print
    if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
        e.preventDefault();
        printItinerary();
    }
});

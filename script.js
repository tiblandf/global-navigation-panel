// Global Navigation Panel JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
});

function initializeNavigation() {
    // Hamburger menu toggle
    const hamburgerBtn = document.querySelector('.hamburger-btn');
    const navPanel = document.querySelector('.nav-panel');

    if (hamburgerBtn) {
        hamburgerBtn.addEventListener('click', function() {
            navPanel.classList.toggle('collapsed');
        });
    }

    // Expand button toggle functionality
    const expandBtns = document.querySelectorAll('.expand-btn');

    expandBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const navGroup = this.closest('.nav-group');
            const content = navGroup.querySelector('.nav-group-content');
            const isExpanded = this.getAttribute('aria-expanded') === 'true';

            // Toggle aria-expanded attribute
            this.setAttribute('aria-expanded', !isExpanded);

            // Toggle content visibility
            if (content) {
                content.classList.toggle('expanded');
            }
        });
    });

    // Navigation item click handling
    const navItems = document.querySelectorAll('.nav-item');
    const navGroupHeaders = document.querySelectorAll('.nav-group-header');

    const allNavLinks = [...navItems, ...navGroupHeaders];

    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();

            // Remove active class from all items
            allNavLinks.forEach(nav => nav.classList.remove('active'));

            // Add active class to clicked item
            this.classList.add('active');

            // Collapse all group menus when clicking top-level nav items
            collapseAllGroups();
        });
    });

    navGroupHeaders.forEach(item => {
        item.addEventListener('click', function(e) {
            // Don't prevent default if clicking the expand button
            if (e.target.closest('.expand-btn')) return;
            
            e.preventDefault();

            // Remove active class from all items
            allNavLinks.forEach(nav => nav.classList.remove('active'));
            document.querySelectorAll('.sub-item').forEach(sub => sub.classList.remove('active'));

            // Add active class to clicked item
            this.classList.add('active');

            // Collapse all groups first
            collapseAllGroups();

            // Expand the clicked group's children
            const navGroup = this.closest('.nav-group');
            const content = navGroup.querySelector('.nav-group-content');
            const expandBtn = this.querySelector('.expand-btn');
            
            if (content) {
                content.classList.add('expanded');
            }
            if (expandBtn) {
                expandBtn.setAttribute('aria-expanded', 'true');
            }
        });
    });

    // Sub-item click handling
    const subItems = document.querySelectorAll('.sub-item');

    subItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();

            // Remove active state from all nav items
            allNavLinks.forEach(nav => nav.classList.remove('active'));

            // Remove active class from all sub-items
            subItems.forEach(sub => sub.classList.remove('active'));

            // Add active class to clicked sub-item
            this.classList.add('active');
        });
    });

    // Sub-section toggle functionality (My Projects, All Projects)
    const subSectionToggles = document.querySelectorAll('.sub-section-toggle');

    subSectionToggles.forEach(toggle => {
        toggle.addEventListener('click', function() {
            const content = this.nextElementSibling;
            const isExpanded = this.getAttribute('aria-expanded') === 'true';

            // Toggle aria-expanded attribute
            this.setAttribute('aria-expanded', !isExpanded);

            // Toggle content visibility
            if (content && content.classList.contains('sub-section-content')) {
                content.classList.toggle('expanded');
            }
        });
    });
}

function expandAllGroups() {
    const groupContents = document.querySelectorAll('.nav-group-content');
    const expandBtns = document.querySelectorAll('.expand-btn');

    groupContents.forEach(content => content.classList.add('expanded'));
    expandBtns.forEach(btn => btn.setAttribute('aria-expanded', 'true'));
}

function collapseAllGroups() {
    const groupContents = document.querySelectorAll('.nav-group-content');
    const expandBtns = document.querySelectorAll('.expand-btn');

    groupContents.forEach(content => content.classList.remove('expanded'));
    expandBtns.forEach(btn => btn.setAttribute('aria-expanded', 'false'));
}

// Search/filter functionality (optional enhancement)
function filterNavigation(searchTerm) {
    const allItems = document.querySelectorAll('.nav-item, .nav-group-toggle, .sub-item');
    const searchLower = searchTerm.toLowerCase();

    allItems.forEach(item => {
        const text = item.textContent.toLowerCase();
        const parent = item.closest('.nav-group') || item;

        if (text.includes(searchLower) || searchTerm === '') {
            item.style.display = '';
            // Expand parent group if item matches
            if (item.classList.contains('sub-item')) {
                const groupContent = item.closest('.nav-group-content');
                const groupToggle = groupContent?.previousElementSibling;
                if (groupContent) groupContent.classList.add('expanded');
                if (groupToggle) groupToggle.setAttribute('aria-expanded', 'true');
            }
        } else {
            // Only hide if no children match
            if (!item.classList.contains('nav-group-toggle')) {
                item.style.display = 'none';
            }
        }
    });
}

// Keyboard navigation support
document.addEventListener('keydown', function(e) {
    const navPanel = document.querySelector('.nav-panel');

    // Toggle navigation with keyboard shortcut (Ctrl/Cmd + B)
    if ((e.ctrlKey || e.metaKey) && e.key === 'b') {
        e.preventDefault();
        navPanel.classList.toggle('collapsed');
    }

    // Escape to collapse mobile nav
    if (e.key === 'Escape') {
        navPanel.classList.remove('open');
    }
});

// Export functions for external use
window.NavPanel = {
    expandAll: expandAllGroups,
    collapseAll: collapseAllGroups,
    filter: filterNavigation
};

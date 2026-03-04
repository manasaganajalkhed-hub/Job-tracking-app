/**
 * Job Notification App - Application Logic
 * Premium SaaS Design
 */

// ═══════════════════════════════════════════════════════════════
// DATA
// ═══════════════════════════════════════════════════════════════

const jobsData = [
  {
    id: 1,
    title: 'Senior Frontend Engineer',
    company: 'Stripe',
    location: 'San Francisco, CA',
    type: 'Full-time',
    salary: '$150k - $200k',
    tags: ['React', 'TypeScript', 'Remote'],
    posted: '2 hours ago',
    isNew: true
  },
  {
    id: 2,
    title: 'Staff Software Engineer',
    company: 'Airbnb',
    location: 'Remote',
    type: 'Full-time',
    salary: '$180k - $250k',
    tags: ['Python', 'Distributed Systems'],
    posted: '5 hours ago',
    isNew: true
  },
  {
    id: 3,
    title: 'Product Designer',
    company: 'Figma',
    location: 'New York, NY',
    type: 'Full-time',
    salary: '$140k - $180k',
    tags: ['UI/UX', 'Design Systems'],
    posted: '8 hours ago',
    isNew: true
  },
  {
    id: 4,
    title: 'Backend Engineer',
    company: 'Notion',
    location: 'San Francisco, CA',
    type: 'Full-time',
    salary: '$160k - $210k',
    tags: ['Node.js', 'PostgreSQL', 'AWS'],
    posted: '1 day ago',
    isNew: false
  },
  {
    id: 5,
    title: 'Engineering Manager',
    company: 'Linear',
    location: 'Remote',
    type: 'Full-time',
    salary: '$200k - $280k',
    tags: ['Leadership', 'Full-stack'],
    posted: '1 day ago',
    isNew: false
  },
  {
    id: 6,
    title: 'DevOps Engineer',
    company: 'Vercel',
    location: 'Remote',
    type: 'Full-time',
    salary: '$145k - $190k',
    tags: ['Kubernetes', 'CI/CD', 'AWS'],
    posted: '2 days ago',
    isNew: false
  },
  {
    id: 7,
    title: 'Mobile Developer',
    company: 'Discord',
    location: 'San Francisco, CA',
    type: 'Full-time',
    salary: '$155k - $205k',
    tags: ['React Native', 'iOS', 'Android'],
    posted: '2 days ago',
    isNew: false
  },
  {
    id: 8,
    title: 'Data Engineer',
    company: 'Databricks',
    location: 'Austin, TX',
    type: 'Full-time',
    salary: '$165k - $220k',
    tags: ['Spark', 'Python', 'SQL'],
    posted: '3 days ago',
    isNew: false
  }
];

const alertsData = [
  {
    id: 1,
    name: 'Senior React Developer',
    keywords: 'React, TypeScript, Remote',
    location: 'Remote',
    matchCount: 12,
    active: true
  },
  {
    id: 2,
    name: 'Engineering Manager',
    keywords: 'Leadership, Team Lead, Manager',
    location: 'San Francisco, CA',
    matchCount: 5,
    active: true
  },
  {
    id: 3,
    name: 'Full-stack Positions',
    keywords: 'Full-stack, Node.js, React',
    location: 'Any',
    matchCount: 24,
    active: true
  },
  {
    id: 4,
    name: 'Startup Opportunities',
    keywords: 'Startup, Series A, Early Stage',
    location: 'Remote',
    matchCount: 8,
    active: true
  },
  {
    id: 5,
    name: 'Design Systems',
    keywords: 'Design Systems, Component Library',
    location: 'New York, NY',
    matchCount: 3,
    active: false
  }
];

const notificationsData = [
  {
    id: 1,
    title: 'New job match',
    message: 'Senior Frontend Engineer at Stripe matches your alert',
    time: '2 hours ago',
    unread: true
  },
  {
    id: 2,
    title: 'New job match',
    message: 'Staff Software Engineer at Airbnb matches your alert',
    time: '5 hours ago',
    unread: true
  },
  {
    id: 3,
    title: 'Daily digest ready',
    message: '24 new jobs match your preferences',
    time: '9:00 AM',
    unread: true
  },
  {
    id: 4,
    title: 'Alert updated',
    message: 'Your "Senior React Developer" alert has been updated',
    time: 'Yesterday',
    unread: false
  },
  {
    id: 5,
    title: 'New job match',
    message: 'Product Designer at Figma matches your alert',
    time: 'Yesterday',
    unread: false
  },
  {
    id: 6,
    title: 'Weekly summary',
    message: 'You had 156 job matches this week',
    time: '3 days ago',
    unread: false
  }
];

// ═══════════════════════════════════════════════════════════════
// DOM ELEMENTS
// ═══════════════════════════════════════════════════════════════

const navLinks = document.querySelectorAll('.nav-link');
const pages = document.querySelectorAll('.page');
const modal = document.getElementById('modal-create-alert');

// ═══════════════════════════════════════════════════════════════
// NAVIGATION
// ═══════════════════════════════════════════════════════════════

function navigateTo(pageId) {
  // Update nav links
  navLinks.forEach(link => {
    link.classList.remove('nav-link--active');
    if (link.dataset.page === pageId) {
      link.classList.add('nav-link--active');
    }
  });
  
  // Update pages
  pages.forEach(page => {
    page.classList.remove('page--active');
    if (page.id === `page-${pageId}`) {
      page.classList.add('page--active');
    }
  });
}

// Navigation click handlers
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navigateTo(link.dataset.page);
  });
});

// Handle all data-page buttons
document.querySelectorAll('[data-page]').forEach(btn => {
  btn.addEventListener('click', () => {
    navigateTo(btn.dataset.page);
  });
});

// ═══════════════════════════════════════════════════════════════
// RENDER FUNCTIONS
// ═══════════════════════════════════════════════════════════════

function renderJobCard(job) {
  return `
    <div class="job-card" data-job-id="${job.id}">
      <div class="job-card__header">
        <div>
          <h3 class="job-card__title">${job.title}</h3>
          <p class="job-card__company">${job.company} · ${job.location}</p>
        </div>
        ${job.isNew ? '<span class="badge badge--accent">New</span>' : ''}
      </div>
      <div class="job-card__meta">
        ${job.tags.map(tag => `<span class="job-card__tag">${tag}</span>`).join('')}
      </div>
      <div class="job-card__footer">
        <span class="job-card__salary">${job.salary}</span>
        <span class="job-card__time">${job.posted}</span>
      </div>
    </div>
  `;
}

function renderNotificationItem(notification, full = false) {
  const unreadClass = notification.unread ? 'notification-item--unread' : '';
  return `
    <div class="notification-item ${unreadClass}" data-notification-id="${notification.id}">
      <div class="notification-item__title">${notification.title}</div>
      <p class="notification-item__message">${notification.message}</p>
      <span class="notification-item__time">${notification.time}</span>
    </div>
  `;
}

function renderAlertCard(alert) {
  return `
    <div class="alert-card" data-alert-id="${alert.id}">
      <div class="alert-card__info">
        <h3 class="alert-card__name">${alert.name}</h3>
        <p class="alert-card__details">${alert.keywords} · ${alert.location}</p>
      </div>
      <div class="alert-card__actions">
        <div class="alert-card__count">
          <strong>${alert.matchCount}</strong>
          matches
        </div>
        <label class="toggle">
          <input type="checkbox" ${alert.active ? 'checked' : ''}>
          <span class="toggle__slider"></span>
        </label>
      </div>
    </div>
  `;
}

// ═══════════════════════════════════════════════════════════════
// POPULATE DATA
// ═══════════════════════════════════════════════════════════════

function populateJobs() {
  const recentJobs = document.getElementById('recent-jobs');
  const allJobs = document.getElementById('all-jobs');
  
  if (recentJobs) {
    recentJobs.innerHTML = jobsData.slice(0, 4).map(renderJobCard).join('');
  }
  
  if (allJobs) {
    allJobs.innerHTML = jobsData.map(renderJobCard).join('');
  }
}

function populateNotifications() {
  const notificationsPreview = document.getElementById('notifications-preview');
  const allNotifications = document.getElementById('all-notifications');
  
  if (notificationsPreview) {
    notificationsPreview.innerHTML = notificationsData.slice(0, 4).map(n => renderNotificationItem(n)).join('');
  }
  
  if (allNotifications) {
    allNotifications.innerHTML = notificationsData.map(n => renderNotificationItem(n, true)).join('');
  }
}

function populateAlerts() {
  const activeAlerts = document.getElementById('active-alerts');
  
  if (activeAlerts) {
    activeAlerts.innerHTML = alertsData.map(renderAlertCard).join('');
  }
}

// ═══════════════════════════════════════════════════════════════
// MODAL
// ═══════════════════════════════════════════════════════════════

function openModal() {
  modal.classList.add('modal--open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.remove('modal--open');
  document.body.style.overflow = '';
}

// Modal event listeners
document.getElementById('btn-new-alert')?.addEventListener('click', openModal);
document.getElementById('btn-create-alert')?.addEventListener('click', openModal);
document.getElementById('modal-close')?.addEventListener('click', closeModal);
document.getElementById('modal-cancel')?.addEventListener('click', closeModal);

modal?.querySelector('.modal__backdrop')?.addEventListener('click', closeModal);

document.getElementById('modal-save')?.addEventListener('click', () => {
  // Simulate saving
  closeModal();
  showToast('Job alert created successfully');
});

// Close modal on escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal?.classList.contains('modal--open')) {
    closeModal();
  }
});

// ═══════════════════════════════════════════════════════════════
// TOAST NOTIFICATIONS
// ═══════════════════════════════════════════════════════════════

function showToast(message) {
  // Create toast element
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <div class="toast__content">
      <span class="toast__message">${message}</span>
    </div>
  `;
  
  // Add toast styles if not exists
  if (!document.getElementById('toast-styles')) {
    const styles = document.createElement('style');
    styles.id = 'toast-styles';
    styles.textContent = `
      .toast {
        position: fixed;
        bottom: 80px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 500;
      }
      .toast__content {
        background-color: var(--color-text-primary);
        color: white;
        padding: var(--space-2) var(--space-3);
        border-radius: var(--radius-md);
        font-family: var(--font-body);
        font-size: var(--text-sm);
      }
    `;
    document.head.appendChild(styles);
  }
  
  document.body.appendChild(toast);
  
  // Remove after 3 seconds
  setTimeout(() => {
    toast.remove();
  }, 3000);
}

// ═══════════════════════════════════════════════════════════════
// SEARCH & FILTER
// ═══════════════════════════════════════════════════════════════

const searchInput = document.getElementById('job-search');
const filterTags = document.querySelectorAll('.filter-tag');

searchInput?.addEventListener('input', (e) => {
  const query = e.target.value.toLowerCase();
  const allJobs = document.getElementById('all-jobs');
  
  if (!allJobs) return;
  
  const filteredJobs = jobsData.filter(job => 
    job.title.toLowerCase().includes(query) ||
    job.company.toLowerCase().includes(query) ||
    job.tags.some(tag => tag.toLowerCase().includes(query))
  );
  
  allJobs.innerHTML = filteredJobs.map(renderJobCard).join('');
  
  if (filteredJobs.length === 0) {
    allJobs.innerHTML = `
      <div class="empty-state">
        <div class="empty-state__title">No jobs found</div>
        <p class="empty-state__description">Try adjusting your search terms or filters.</p>
      </div>
    `;
  }
});

filterTags.forEach(tag => {
  tag.addEventListener('click', () => {
    filterTags.forEach(t => t.classList.remove('filter-tag--active'));
    tag.classList.add('filter-tag--active');
  });
});

// ═══════════════════════════════════════════════════════════════
// MARK ALL READ
// ═══════════════════════════════════════════════════════════════

document.getElementById('btn-mark-read')?.addEventListener('click', () => {
  notificationsData.forEach(n => n.unread = false);
  populateNotifications();
  showToast('All notifications marked as read');
});

// ═══════════════════════════════════════════════════════════════
// INITIALIZE
// ═══════════════════════════════════════════════════════════════

function init() {
  populateJobs();
  populateNotifications();
  populateAlerts();
}

// Run on DOM ready
document.addEventListener('DOMContentLoaded', init);

// Run immediately if DOM already loaded
if (document.readyState !== 'loading') {
  init();
}

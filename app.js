// Load timetable: prefer localStorage (admin updates), else default
function getTimetable() {
  try {
    const saved = localStorage.getItem('oou_cys_timetable');
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (e) {
    console.warn('Could not load saved timetable', e);
  }
  return window.DEFAULT_TIMETABLE;
}

function renderTimetable() {
  const data = getTimetable();
  const container = document.getElementById('timetable');
  if (!container) return;

  container.innerHTML = data.days.map(day => {
    const classesHtml = day.classes.map(cls => {
      const noteBadge = cls.note
        ? `<span class="ml-2 text-xs px-2 py-0.5 rounded-full badge-virtual font-medium">${cls.note}</span>`
        : '';
      const location = cls.location
        ? `<p class="text-sm text-gray-500 mt-0.5">📍 ${cls.location}</p>`
        : '';
      return `
        <div class="flex gap-3 items-start py-2 border-b border-purple-100 last:border-0">
          <div class="w-2 h-2 mt-2 rounded-full bg-oou-accent flex-shrink-0"></div>
          <div class="flex-1">
            <p class="text-sm font-medium text-gray-500">${cls.time}</p>
            <p class="font-semibold text-oou-dark text-lg">${cls.course}${noteBadge}</p>
            ${location}
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="day-card bg-white rounded-2xl shadow-md overflow-hidden border border-purple-100">
        <div class="bg-gradient-to-r from-oou-purple to-oou-accent px-5 py-3 flex items-center gap-2">
          <span class="text-xl">${day.icon || '📅'}</span>
          <h3 class="text-white font-bold text-lg tracking-wide">${day.name}</h3>
        </div>
        <div class="p-5">
          ${classesHtml || '<p class="text-gray-500 italic">No classes scheduled</p>'}
        </div>
      </div>
    `;
  }).join('');

  // Show last updated if available
  if (data.lastUpdated) {
    const info = document.createElement('p');
    info.className = 'text-center text-sm text-gray-500 mt-6 col-span-full';
    info.textContent = `Last updated: ${data.lastUpdated}`;
    container.appendChild(info);
  }
}

// Run on load
document.addEventListener('DOMContentLoaded', renderTimetable);
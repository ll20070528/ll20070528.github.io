/**
 * Main JavaScript file for rendering content on the website
 */

document.addEventListener('DOMContentLoaded', function() {
  // Homepage: single selected papers list (preprints + conference papers, both filtered to isSelected)
  if (document.getElementById('selected-papers-list')) {
    const selected = [...getSelectedPreprints(), ...getSelectedPublications()];
    populatePublications(selected, 'selected-papers-list');
  }

  // Full publications page (renders all preprints and all conference/journal papers)
  if (document.getElementById('preprints-list')) {
    populatePublications(getPreprints(), 'preprints-list');
  }
  if (document.getElementById('publications-list')) {
    populatePublications(getPublications(), 'publications-list');
  }

  // Other sections (used on homepage or other pages if present)
  populateProjects(false);
  populateResearchExperience();
  populateAcademicServices();
  populateTeaching();
  populateResearchDirections();
  populateTalks();
  populateHonors();
  populateStudentHonors();
  populatePatents();
  populateBooks();
  populateNews();
  populateTeam();

  // Initialize dark mode toggle
  initializeDarkMode();

  // Initialize back to top button
  initializeBackToTop();

  // Update last modified time
  const lastModifiedElement = document.getElementById('last-modified-time');
  if (lastModifiedElement) {
    const lastModified = new Date(document.lastModified);
    const options = { year: 'numeric', month: 'long' };
    lastModifiedElement.textContent = `Last Modified: ${lastModified.toLocaleDateString('en-US', options)}`;
  }
});

/**
 * Populate publications in the specified list element
 */
function populatePublications(publications, listId) {
  const list = document.getElementById(listId);
  if (!list) return;

  publications.forEach(pub => {
    const li = document.createElement('li');

    const titleDiv = document.createElement('div');
    titleDiv.className = 'papertitle';
    titleDiv.innerHTML = (pub.isNew ? '<span class="new-badge">New</span>' : '') + pub.title;

    const restDiv = document.createElement('div');
    restDiv.className = 'paper_rest';
    restDiv.innerHTML = `${pub.authors}<br />`;

    const venueSpan = document.createElement('span');
    venueSpan.className = 'paper-venue';
    venueSpan.innerHTML = `<i>${pub.venue}</i>`;
    restDiv.appendChild(venueSpan);

    if (pub.links && pub.links.length > 0) {
      const linksWrapper = document.createElement('span');
      linksWrapper.className = 'paper-links';
      linksWrapper.appendChild(document.createTextNode('[ '));

      pub.links.forEach((link, index) => {
        if (index > 0) {
          linksWrapper.appendChild(document.createTextNode(' | '));
        }
        const anchor = document.createElement('a');
        anchor.href = link.url;
        anchor.textContent = link.text;
        if (/^https?:\/\//i.test(link.url)) {
          anchor.target = '_blank';
          anchor.rel = 'noopener';
        }
        linksWrapper.appendChild(anchor);
      });
      linksWrapper.appendChild(document.createTextNode(' ]'));

      restDiv.appendChild(document.createTextNode(' '));
      restDiv.appendChild(linksWrapper);
    }

    const bottomSpaceDiv = document.createElement('div');
    bottomSpaceDiv.className = 'paper_bottom_space';

    li.appendChild(titleDiv);
    li.appendChild(restDiv);
    li.appendChild(bottomSpaceDiv);
    list.appendChild(li);
  });
}

/**
 * Populate projects (only selected ones for homepage)
 */
function populateProjects(showAllBadges) {
  const list = document.getElementById('projects-list');
  if (!list) return;

  getSelectedProjects().forEach(project => {
    const li = document.createElement('li');
    const badges = showAllBadges
      ? project.badges
      : project.badges.filter(b => b.img.includes('/github/stars/'));
    const badgeHtml = badges.map(badge =>
      `<a href="${badge.url}" target="_blank" rel="noopener"><img alt="stars" src="${badge.img}" loading="lazy" style="vertical-align:middle;" /></a>`
    ).join(' ');
    li.innerHTML = `<strong>${project.title}</strong> ${badgeHtml}<br>${project.description}`;
    list.appendChild(li);
  });
}

/**
 * Populate research experience
 */
function populateResearchExperience() {
  const list = document.getElementById('research-experience-list');
  if (!list) return;

  researchExperience.forEach(exp => {
    const li = document.createElement('li');
    li.innerHTML = `
      <p>
        <strong>${exp.period},   ${exp.institution}</strong><br>
        Mentor: ${exp.mentor}<br>
        ${exp.description}
      </p>
    `;
    list.appendChild(li);
  });
}

/**
 * Populate academic services
 */
function populateAcademicServices() {
  const list = document.getElementById('academic-services-list');
  if (!list) return;

  academicServices.forEach(service => {
    const li = document.createElement('li');
    li.innerHTML = `<p>${service}</p>`;
    list.appendChild(li);
  });
}

/**
 * Populate teaching
 */
function populateTeaching() {
  const list = document.getElementById('teaching-list');
  if (!list) return;

  teaching.forEach(teachingItem => {
    const li = document.createElement('li');
    li.innerHTML = `<p>${teachingItem}</p>`;
    list.appendChild(li);
  });
}

/**
 * Populate research directions
 */
function populateResearchDirections() {
  const list = document.getElementById('research-directions-list');
  if (!list) return;

  researchDirections.forEach(direction => {
    const li = document.createElement('li');
    li.innerHTML = `<p>${direction}</p>`;
    list.appendChild(li);
  });
}

/**
 * Populate talks
 */
function populateTalks() {
  const list = document.getElementById('talks-list');
  if (!list) return;

  talks.forEach(talk => {
    const li = document.createElement('li');
    const attachmentLinks = talk.attachments.map(attachment =>
      `<a href="${attachment.url}" target="_blank">${attachment.text}</a>`
    ).join(' | ');

    li.innerHTML = `<p>${talk.title}, ${talk.venue}, ${talk.date} [ ${attachmentLinks} ]</p>`;
    list.appendChild(li);
  });
}

/**
 * Populate honors
 */
function populateHonors() {
  const list = document.getElementById('honors-list');
  if (!list) return;

  honors.forEach(honor => {
    const li = document.createElement('li');
    li.innerHTML = `<p>${honor}</p>`;
    list.appendChild(li);
  });
}

/**
 * Populate student honors (指导学生)
 */
function populateStudentHonors() {
  const list = document.getElementById('student-honors-list');
  if (!list) return;

  studentHonors.forEach(honor => {
    const li = document.createElement('li');
    li.innerHTML = `<p>${honor}</p>`;
    list.appendChild(li);
  });
}

/**
 * Populate patents (发明专利)
 */
function populatePatents() {
  const list = document.getElementById('patents-list');
  if (!list) return;

  patents.forEach(patent => {
    const li = document.createElement('li');
    const note = patent.note ? ` <span class="tag">（${patent.note}）</span>` : '';
    li.innerHTML = `<p>${patent.title}${note}</p>`;
    list.appendChild(li);
  });
}

/**
 * Populate books (著作)
 */
function populateBooks() {
  const list = document.getElementById('books-list');
  if (!list) return;

  books.forEach(book => {
    const li = document.createElement('li');
    const note = book.note ? ` <span class="tag">（${book.note}）</span>` : '';
    li.innerHTML = `<p>${book.title}${note}</p>`;
    list.appendChild(li);
  });
}

/**
 * Populate news
 */
function populateNews() {
  const list = document.getElementById('news-list');
  if (!list) return;

  news.forEach(item => {
    const li = document.createElement('li');
    li.innerHTML = `<span class="news-date">${item.date}</span><span>🎉🎉 ${item.text}</span>`;
    list.appendChild(li);
  });
}

/**
 * Populate team members (grouped by role: 硕士研究生 / 本科生 / 硕士毕业生 / 本科毕业生)
 */
function populateTeam() {
  populateTeamGroup('硕士研究生', 'team-master-list', 'team-master-empty');
  populateTeamGroup('本科生', 'team-undergrad-list', 'team-undergrad-empty');
  populateTeamGroup('硕士毕业生', 'team-graduated-master-list', 'team-graduated-master-empty');
  populateTeamGroup('本科毕业生', 'team-graduated-bachelor-list', 'team-graduated-bachelor-empty');
}

function buildTeamCard(m) {
  const card = document.createElement('div');
  card.className = 'team-card';

  const photoHtml = m.photo
    ? `<img class="team-photo" src="${m.photo}" alt="${m.name}" loading="lazy">`
    : `<div class="team-photo team-photo-placeholder" aria-hidden="true">${(m.name || '?').charAt(0)}</div>`;

  const links = [];
  if (m.email) links.push(`<a href="mailto:${m.email}">Email</a>`);
  if (m.homepage) links.push(`<a href="${m.homepage}" target="_blank" rel="noopener">主页</a>`);

  card.innerHTML = `
    ${photoHtml}
    <div class="team-info">
      <div class="team-name">${m.name}${m.nameEn ? ' <span class="team-name-en">' + m.nameEn + '</span>' : ''}</div>
      <div class="team-role">${m.role}${m.grade ? ' · ' + m.grade : ''}</div>
      ${m.research ? `<div class="team-research">${m.research}</div>` : ''}
      ${m.hobby ? `<div class="team-hobby">兴趣：${m.hobby}</div>` : ''}
      ${links.length ? `<div class="team-links">${links.join('')}</div>` : ''}
    </div>
  `;
  return card;
}

function populateTeamGroup(role, listId, emptyNoteId) {
  const list = document.getElementById(listId);
  if (!list) return;

  const members = (teamMembers || []).filter(m => m.role === role);
  const note = document.getElementById(emptyNoteId);
  if (members.length === 0) return; // 保留"待补充"提示
  if (note) note.style.display = 'none';

  members.forEach(m => {
    list.appendChild(buildTeamCard(m));
  });
}

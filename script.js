let sections = [];
let currentFormat = 'modern';
let profileImage = null;

// Profile image upload
document.getElementById('profile-upload').addEventListener('change', function (e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function (e) {
            profileImage = e.target.result;
            document.getElementById('profileDisplay').innerHTML =
                `<img src="${profileImage}" alt="Profile" class="profile-img">`;
        };
        reader.readAsDataURL(file);
    }
});

function addSection(type) {
    const id = sections.length;
    const container = document.getElementById('sections-container');
    let html = '';

    if (type === 'experience') {
        html = `
            <div class="section" data-id="${id}" draggable="true">
            <div class="section-header">
                <h3><i class="fas fa-briefcase"></i> Experience</h3>
                <span class="drag-handle">⋮⋮</span>
            </div>
            <input type="text" class="sec-title" placeholder="Job Title / Company">
            <input type="text" class="sec-subtitle" placeholder="Dates / Location">
            <textarea class="sec-desc" rows="3" placeholder="Description / Achievements"></textarea>
            <button class="btn-sm" onclick="removeSection(${id})">Delete</button>
            </div>
        `;
    } else if (type === 'education') {
        html = `
            <div class="section" data-id="${id}" draggable="true">
            <div class="section-header">
                <h3><i class="fas fa-graduation-cap"></i> Education</h3>
                <span class="drag-handle">⋮⋮</span>
            </div>
            <input type="text" class="sec-title" placeholder="Degree">
            <input type="text" class="sec-subtitle" placeholder="University / Dates">
            <textarea class="sec-desc" rows="2" placeholder="Relevant Coursework"></textarea>
            <button class="btn-sm" onclick="removeSection(${id})">Delete</button>
            </div>
        `;
    } else {
        html = `
            <div class="section" data-id="${id}" draggable="true">
            <div class="section-header">
                <h3><i class="fas fa-code"></i> Skills</h3>
                <span class="drag-handle">⋮⋮</span>
            </div>
            <input type="text" class="sec-title" placeholder="React, Node.js, Python (comma separated)">
            <button class="btn-sm" onclick="removeSection(${id})">Delete</button>
            </div>
        `;
    }

    container.insertAdjacentHTML('beforeend', html);
    sections.push({ id, type, title: '', subtitle: '', desc: '' });
    initDragDrop();
}

function removeSection(id) {
    document.querySelector(`[data-id="${id}"]`).remove();
    sections = sections.filter(s => s.id !== id);
}

function initDragDrop() {
    document.querySelectorAll('.section').forEach(section => {
        section.addEventListener('dragstart', e => {
            e.dataTransfer.setData('text/plain', section.dataset.id);
            section.style.opacity = '0.5';
        });
        section.addEventListener('dragend', e => section.style.opacity = '1');
        section.addEventListener('dragover', e => e.preventDefault());
        section.addEventListener('drop', e => {
            e.preventDefault();
            const draggedId = e.dataTransfer.getData('text/plain');
            const draggedSection = document.querySelector(`[data-id="${draggedId}"]`);
            section.parentNode.insertBefore(draggedSection, section);
        });
    });
}

document.addEventListener('click', e => {
    if (e.target.dataset.format) {
        document.querySelectorAll('.format-btn').forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');
        currentFormat = e.target.dataset.format;
    }
});

function openPreview() {
    updateSectionsData();
    generatePreview();
    document.getElementById('previewModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closePreview() {
    document.getElementById('previewModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

function updateSectionsData() {
    sections = [];
    document.querySelectorAll('.section').forEach((sec, index) => {
        const h3Text = sec.querySelector('h3').textContent.replace(/[^\w]/g, '').toLowerCase();
        sections.push({
            id: index,
            type: h3Text.includes('experience') ? 'experience' : h3Text.includes('education') ? 'education' : 'skills',
            title: sec.querySelector('.sec-title').value,
            subtitle: sec.querySelector('.sec-subtitle')?.value || '',
            desc: sec.querySelector('.sec-desc')?.value || sec.querySelector('.sec-title').value
        });
    });
}

// Generate preview function
function generatePreview() {
    const name = document.getElementById('name').value || 'John Doe';
    const title = document.getElementById('title').value || 'Senior Software Engineer';
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const preview = document.getElementById('resumePreview');
    const modalTitle = document.getElementById('modalTitle');

    modalTitle.textContent = `${name} - ${title} Resume`;
    preview.className = `resume-preview resume-${currentFormat}`;

    const profileImg = profileImage ? `<img src="${profileImage}" alt="Profile">` :
        `<div style="width: 160px; height: 160px; border-radius: 50%; background: rgba(255,255,255,0.1); display: flex; align-items: center; justify-content: center; color: white; font-size: 48px; margin: 0 auto 20px;"><i class="fas fa-user"></i></div>`;

    // Modern format with sidebar
    let html = '';
    if (currentFormat === 'modern') {
        html = `
            <div class="sidebar">
            <div class="sidebar-content">
                <div class="sidebar-profile">${profileImg}
                <h2 style="margin-bottom: 10px; font-size: 28px;">${name}</h2>
                <p style="opacity: 0.9; font-size: 16px;">${title}</p>
                </div>
                ${email ? `<p style="margin-bottom: 15px;"><i class="fas fa-envelope"></i> ${email}</p>` : ''}
                ${phone ? `<p style="margin-bottom: 40px;"><i class="fas fa-phone"></i> ${phone}</p>` : ''}
                <h3 style="margin-bottom: 25px;">Skills</h3>
                ${sections.filter(s => s.type === 'skills').map(s => {
            const skills = s.desc.split(',').map(skill => skill.trim()).filter(Boolean);
            return skills.slice(0, 5).map(skill => `
                        <div style="margin-bottom: 20px;">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
                                <span>${skill}</span><span>85%</span>
                            </div>
                            <div class="skill-bar"><div class="skill-fill" style="width: 85%;"></div></div>
                        </div>`).join('');
        }).join('')}
            </div>
            <div class="main-content">
                <h1 style="font-size: 36px; margin-bottom: 10px; color: #1f2937;">${name}</h1>
                <h2 style="font-size: 24px; color: #3b82f6; margin-bottom: 40px;">${title}</h2>
                ${sections.filter(s => s.type === 'experience').map(s => `
                    <div style="margin-bottom: 40px;">
                        <h3 style="color: #1f2937; margin-bottom: 8px;">${s.title}</h3>
                        <p style="color: #6b7280; margin-bottom: 15px;">${s.subtitle}</p>
                        <p style="line-height: 1.7;">${s.desc}</p>
                    </div>`).join('')}
            </div>
            </div>`;
    }
    preview.innerHTML = html;
}

async function downloadPDF() {
    const preview = document.getElementById('resumePreview');
    const canvas = await html2canvas(preview, { scale: 3, useCORS: true, allowTaint: true });
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgWidth = 210;
    const pageHeight = 295;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    let heightLeft = imgHeight, position = 0;

    pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;
    while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
    }
    pdf.save(`${document.getElementById('name').value || 'Resume'}_${currentFormat}.pdf`);
}

window.addEventListener('load', () => {
    addSection('experience');
    addSection('skills');
    addSection('education');
});

window.onclick = e => {
    if (e.target.classList.contains('modal')) closePreview();
}

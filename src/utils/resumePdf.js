import { jsPDF } from 'jspdf';
import { profile, resume, employment, experience, skills, skillGroups } from '../data/resume.js';

// Deliberately data-driven: no DOM, CSS, theme or screenshot enters the print layout.
export function createResumePdf() {
  const doc = new jsPDF({ unit: 'mm', format: 'a4', compress: true });
  doc.setProperties({ title: `${profile.name} — Resume`, author: profile.name, subject: 'Software Developer Resume' });
  const margin = 18;
  const width = 174;
  let y = 20;
  const ink = '#252622';
  const muted = '#62655e';
  const accent = '#a3482e';
  function pageBackground() { doc.setFillColor('#ffffff'); doc.rect(0, 0, 210, 297, 'F'); }
  pageBackground();
  function ensure(height) { if (y + height > 276) { doc.addPage(); pageBackground(); y = 20; } }
  function text(value, size = 10, bold = false, color = ink) {
    doc.setFont('helvetica', bold ? 'bold' : 'normal'); doc.setFontSize(size); doc.setTextColor(color);
    const lines = doc.splitTextToSize(value, width);
    const height = lines.length * size * 0.40;
    ensure(height); doc.text(lines, margin, y); y += height + 1.2;
  }
  // Bold label, normal value; wrapped lines align under the value.
  function labelled(label, value, size = 10) {
    doc.setFont('helvetica', 'bold'); doc.setFontSize(size);
    const offset = doc.getTextWidth(`${label}: `);
    doc.setFont('helvetica', 'normal');
    const lines = doc.splitTextToSize(value, width - offset);
    const height = lines.length * size * 0.40;
    ensure(height); doc.setTextColor(ink);
    doc.setFont('helvetica', 'bold'); doc.text(`${label}:`, margin, y);
    doc.setFont('helvetica', 'normal'); doc.text(lines, margin + offset, y); y += height + 1.2;
  }
  function heading(value) {
    ensure(20); y += 3; doc.setDrawColor('#deded8'); doc.line(margin, y, 192, y); y += 6;
    text(value.toUpperCase(), 9.5, true, accent); y += 1;
  }
  text('ANKUSH KUMAR', 26, true); text(profile.role, 13, false, accent);
  text(resume.tagline, 10.5, false, muted); y += 2;
  doc.setFontSize(9.5); doc.setTextColor(muted);
  doc.textWithLink(profile.email, margin, y, { url: `mailto:${profile.email}` });
  doc.textWithLink('GitHub / ankushshingari', 95, y, { url: profile.socials[0].href });
  doc.textWithLink('LinkedIn / ankushshingari', 146, y, { url: profile.socials[1].href }); y += 6;
  doc.setTextColor(accent); doc.textWithLink('Open in web: ' + profile.webResumeUrl.replace('https://', ''), margin, y, { url: profile.webResumeUrl }); y += 5;
  heading('01 / Professional summary'); text(resume.summary);
  heading('02 / Technical skills');
  for (const group of skillGroups) {
    labelled(group, skills.filter(skill => skill.group === group).map(skill => skill.name).join('  /  '), 10.5);
  }
  heading('03 / Professional experience');
  text(employment.company, 12, true); text(`${employment.role}  /  ${employment.period}  /  ${employment.location}`, 10.5, false, muted); y += 1;
  for (const area of experience) {
    ensure(29); text(area.area, 11, true);
    for (const duty of area.duties) text(`- ${duty}`, 10, false, muted);
    y += 1;
  }
  heading('04 / Project');
  ensure(28); text(resume.project.name, 11, true); text(resume.project.stack, 10, false, muted); text(resume.project.description, 10, false, muted);
  ensure(6); doc.setFontSize(10); doc.setTextColor(accent); doc.textWithLink(profile.portfolioUrl.replace('https://', ''), margin, y, { url: profile.portfolioUrl }); y += 5;
  heading('05 / Education & languages');
  for (const entry of resume.education) {
    ensure(18); text(entry.qualification, 11, true);
    text([entry.institution, entry.period].filter(Boolean).join('  /  '), 10, false, muted);
    text(entry.subjects, 10, false, muted); y += 1;
  }
  labelled('Languages', resume.languages.map(l => `${l.name} (${l.level})`).join(', '));
  heading('06 / Development approach'); text(resume.practice, 10);
  const pages = doc.getNumberOfPages();
  for (let i = 1; i <= pages; i++) {
    doc.setPage(i); doc.setDrawColor('#deded8'); doc.line(margin, 282, 192, 282);
    doc.setFontSize(8.5); doc.setTextColor(muted); doc.text('ANKUSH KUMAR / SOFTWARE DEVELOPER', margin, 288);
    doc.text(`${i} / ${pages}`, 192, 288, { align: 'right' });
  }
  return doc;
}
export function downloadResumePdf() {
  const blob = createResumePdf().output('blob');
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a'); link.href = url; link.download = 'Ankush-Kumar-Resume.pdf';
  document.body.appendChild(link); link.click(); link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
}

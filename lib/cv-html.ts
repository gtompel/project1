import type { CVData } from '@/lib/cv-data';

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function generateCVHTML(data: CVData): string {
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>CV - ${escapeHtml(data.personal.name)}</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      max-width: 800px;
      margin: 0 auto;
      padding: 20px;
      line-height: 1.6;
      color: #222;
      background: #fff;
    }
    h1 { color: #333; border-bottom: 2px solid #007acc; padding-bottom: 10px; }
    h2 { color: #007acc; margin-top: 30px; }
    .section { margin: 20px 0; }
    .contact-info { background: #f5f5f5; padding: 15px; border-radius: 5px; margin: 20px 0; }
    .skills-list { display: flex; flex-wrap: wrap; gap: 20px; margin: 15px 0; }
    .skill-category { flex: 1; min-width: 200px; }
    .experience-item { margin: 15px 0; padding: 10px; background: #f9f9f9; border-left: 4px solid #007acc; }
    .projects-list { list-style: none; padding: 0; }
    .projects-list li { margin: 10px 0; padding: 10px; background: #e8f4fd; border-radius: 5px; }
  </style>
</head>
<body>
  <h1>${escapeHtml(data.personal.name)}</h1>
  <h2>${escapeHtml(data.personal.title)}</h2>

  <div class="contact-info">
    <h3>Контакты</h3>
    <p><strong>Email:</strong> ${escapeHtml(data.personal.email)}</p>
    <p><strong>GitHub:</strong> ${escapeHtml(data.personal.github)}</p>
    <p><strong>Telegram:</strong> ${escapeHtml(data.personal.telegram)}</p>
  </div>

  <div class="section">
    <h2>Технические навыки</h2>
    <div class="skills-list">
      <div class="skill-category">
        <strong>Frontend:</strong><br>
        ${escapeHtml(data.skills.frontend)}
      </div>
      <div class="skill-category">
        <strong>Backend:</strong><br>
        ${escapeHtml(data.skills.backend)}
      </div>
      <div class="skill-category">
        <strong>DevOps:</strong><br>
        ${escapeHtml(data.skills.devops)}
      </div>
      <div class="skill-category">
        <strong>Дополнительно:</strong><br>
        ${escapeHtml(data.skills.additional)}
      </div>
    </div>
  </div>

  <div class="section">
    <h2>Опыт работы</h2>
    ${data.experience
      .map(
        (exp) => `
      <div class="experience-item">
        <h4>${escapeHtml(exp.company)} (${escapeHtml(exp.period)})</h4>
        <p><strong>${escapeHtml(exp.position)}</strong></p>
        <p>${escapeHtml(exp.description)}</p>
      </div>
    `,
      )
      .join('')}
  </div>

  <div class="section">
    <h2>Ключевые проекты</h2>
    <ul class="projects-list">
      ${data.projects.map((project) => `<li>${escapeHtml(project)}</li>`).join('')}
    </ul>
  </div>
</body>
</html>`;
}

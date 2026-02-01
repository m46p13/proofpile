(function() {
  const script = document.currentScript;
  const collectionId = script.getAttribute('data-collection');
  const container = document.getElementById('proofpile-widget');
  
  if (!container || !collectionId) {
    console.error('ProofPile: Missing container or collection ID');
    return;
  }

  // For MVP, this only works on same domain due to localStorage
  // In production, this would fetch from an API
  const saved = localStorage.getItem('proofpile_collections');
  if (!saved) {
    container.innerHTML = '<p style="color: #666; text-align: center;">No testimonials yet</p>';
    return;
  }

  const collections = JSON.parse(saved);
  const collection = collections.find(c => c.id === collectionId);
  
  if (!collection || collection.testimonials.length === 0) {
    container.innerHTML = '<p style="color: #666; text-align: center;">No testimonials yet</p>';
    return;
  }

  const styles = `
    .proofpile-widget {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }
    .proofpile-testimonial {
      background: #fff;
      border: 1px solid #e5e7eb;
      border-radius: 12px;
      padding: 20px;
      margin-bottom: 16px;
    }
    .proofpile-header {
      display: flex;
      align-items: center;
      margin-bottom: 12px;
    }
    .proofpile-avatar {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: #6366f1;
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
      margin-right: 12px;
    }
    .proofpile-name {
      font-weight: 600;
      color: #111;
    }
    .proofpile-role {
      font-size: 14px;
      color: #666;
    }
    .proofpile-stars {
      color: #fbbf24;
      margin-bottom: 8px;
    }
    .proofpile-text {
      color: #374151;
      line-height: 1.6;
    }
    .proofpile-branding {
      text-align: center;
      margin-top: 16px;
      font-size: 12px;
      color: #9ca3af;
    }
    .proofpile-branding a {
      color: #6366f1;
      text-decoration: none;
    }
  `;

  const styleEl = document.createElement('style');
  styleEl.textContent = styles;
  document.head.appendChild(styleEl);

  let html = '<div class="proofpile-widget">';
  
  collection.testimonials.forEach(t => {
    const initials = t.name.split(' ').map(n => n[0]).join('').toUpperCase();
    const stars = '★'.repeat(t.rating) + '☆'.repeat(5 - t.rating);
    const roleText = t.role ? `${t.role}${t.company ? ` at ${t.company}` : ''}` : '';
    
    html += `
      <div class="proofpile-testimonial">
        <div class="proofpile-header">
          <div class="proofpile-avatar">${initials}</div>
          <div>
            <div class="proofpile-name">${t.name}</div>
            ${roleText ? `<div class="proofpile-role">${roleText}</div>` : ''}
          </div>
        </div>
        <div class="proofpile-stars">${stars}</div>
        <div class="proofpile-text">${t.text}</div>
      </div>
    `;
  });

  html += '<div class="proofpile-branding">Powered by <a href="https://proofpile.com" target="_blank">ProofPile</a></div>';
  html += '</div>';

  container.innerHTML = html;
})();

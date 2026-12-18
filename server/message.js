const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }

function escapeHtml(text) {
  return text.replace(/[&<>"']/g, character => entities[character])
}

export function createMessage({ name, email, subject, message }, from, to) {
  const title = subject || `New portfolio message from ${name}`
  const mailbox = encodeURIComponent(email).replace('%40', '@')
  const replyUrl = `mailto:${mailbox}?subject=${encodeURIComponent(`Re: ${title}`)}`
  return {
    from: { name: 'Portfolio', address: from },
    to,
    replyTo: { name, address: email },
    subject: title,
    text: `From: ${name} <${email}>\nSubject: ${title}\n\n${message}`,
    html: `<!doctype html>
      <html lang="en">
        <body style="margin:0;background:#f1f5f9;font:16px/1.6 Arial,sans-serif;color:#101828;padding:24px">
          <div style="max-width:580px;margin:auto;background:white;border:1px solid #dfe5ed;border-radius:14px;padding:28px">
            <strong style="color:#215be0">Portfolio inquiry</strong>
            <h1 style="font-size:22px;line-height:1.3">${escapeHtml(title)}</h1>
            <p>From ${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;</p>
            <div style="white-space:pre-wrap;overflow-wrap:anywhere;margin:24px 0;padding:16px;border-left:3px solid #215be0;background:#f1f5f9">${escapeHtml(message)}</div>
            <a style="color:#215be0;font-weight:bold" href="${escapeHtml(replyUrl)}">Reply to ${escapeHtml(name)} &rarr;</a>
          </div>
        </body>
      </html>`,
  }
}

// Text to Markdown Saver - Popup Script v1.1

document.addEventListener('DOMContentLoaded', function() {
  const titleInput = document.getElementById('title');
  const contentInput = document.getElementById('content');
  const saveBtn = document.getElementById('saveBtn');
  const pasteBtn = document.getElementById('pasteAndSave');
  const noteBtn = document.getElementById('openNote');
  const toast = document.getElementById('toast');

  // Paste & Save button
  pasteBtn.addEventListener('click', async function() {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        contentInput.value = text;
        showToast('Pasted from clipboard!');
        contentInput.focus();
      } else {
        showToast('Clipboard is empty');
      }
    } catch (err) {
      showToast('Cannot access clipboard');
    }
  });

  // Write Note button
  noteBtn.addEventListener('click', function() {
    contentInput.focus();
    contentInput.placeholder = 'Start typing your notes here...';
  });

  // Save button
  saveBtn.addEventListener('click', function() {
    const title = titleInput.value.trim() || 'Note';
    const content = contentInput.value.trim();

    if (!content) {
      showToast('Please enter some content');
      contentInput.focus();
      return;
    }

    // Generate markdown
    const markdown = generateMarkdown(content, title);

    // Download directly
    downloadMarkdown(markdown, getFilename(title));

    showToast('Saved! Check downloads');
  });

  // Generate markdown from content
  function generateMarkdown(text, title) {
    const timestamp = new Date().toLocaleString();
    let markdown = '';

    // Title
    markdown += `# ${title}\n\n`;

    // Metadata
    markdown += `> Created: ${timestamp}\n\n`;
    markdown += `---\n\n`;

    // Process content
    markdown += processContent(text);

    return markdown;
  }

  // Process text content
  function processContent(text) {
    const paragraphs = text.split(/\n\n+/);
    let result = [];

    for (let para of paragraphs) {
      para = para.trim();
      if (!para) continue;

      // Check for list items
      const lines = para.split('\n');
      let hasList = false;

      for (const line of lines) {
        if (/^[\d]+[\.\)]\s/.test(line) || /^[-•*]\s/.test(line)) {
          hasList = true;
          break;
        }
      }

      if (hasList) {
        for (let line of lines) {
          line = line.trim();
          if (!line) continue;

          // Normalize list markers
          line = line.replace(/^[\d]+[\.\)]\s/, '- ');
          line = line.replace(/^[•*]\s/, '- ');

          result.push(line);
        }
        result.push('');
      } else {
        // Check if heading
        if (para.length < 80 && !para.endsWith('.') && !para.endsWith(',')) {
          const wordCount = para.split(' ').length;
          if (wordCount <= 8) {
            result.push(`## ${para}\n`);
            continue;
          }
        }

        result.push(para);
        result.push('');
      }
    }

    return result.join('\n');
  }

  // Generate filename
  function getFilename(title) {
    const date = new Date().toISOString().split('T')[0];
    const clean = sanitizeFilename(title);
    return `${clean}_${date}.md`;
  }

  // Sanitize filename
  function sanitizeFilename(name) {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .substring(0, 50)
      .replace(/^-|-$/g, '') || 'note';
  }

  // Download markdown file
  function downloadMarkdown(content, filename) {
    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    URL.revokeObjectURL(url);
  }

  // Show toast notification
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 2000);
  }

  // Keyboard shortcut: Ctrl+Enter to save
  document.addEventListener('keydown', function(e) {
    if (e.ctrlKey && e.key === 'Enter') {
      saveBtn.click();
    }
  });

  // Auto-focus on content
  contentInput.focus();
});

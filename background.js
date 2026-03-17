// Text to Markdown Saver - Background Script v1.3
// FIXED: URL.createObjectURL not available in service workers

// Create context menu on install
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({
      id: 'save-as-md',
      title: '📝 Save as Markdown',
      contexts: ['selection']
    });

    chrome.contextMenus.create({
      id: 'save-as-md-titled',
      title: '📝 Save as Markdown (custom title)',
      contexts: ['selection']
    });

    console.log('Text to Markdown: Ready!');
  });
});

// Handle context menu clicks
chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  try {
    // Get selected text from the active tab
    const result = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => window.getSelection().toString()
    });

    const selectedText = result[0]?.result;

    if (!selectedText) {
      console.log('No text selected');
      return;
    }

    if (info.menuItemId === 'save-as-md') {
      const markdown = convertToMarkdown(selectedText, tab.title);
      downloadMarkdown(markdown, getFilename(tab.title));
      showNotification(tab.id, '✅ Saved as Markdown!');

    } else if (info.menuItemId === 'save-as-md-titled') {
      const response = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: () => prompt('Enter title for this note:', document.title)
      });

      const customTitle = response[0]?.result;

      if (customTitle) {
        const markdown = convertToMarkdown(selectedText, customTitle);
        downloadMarkdown(markdown, getFilename(customTitle));
        showNotification(tab.id, '✅ Saved as Markdown!');
      }
    }

  } catch (error) {
    console.error('Error:', error);
  }
});

// Handle messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'saveNote') {
    const markdown = convertToMarkdown(request.text, request.title);
    downloadMarkdown(markdown, getFilename(request.title));
    sendResponse({ success: true });
  }
  return true;
});

// ============================================
// MARKDOWN CONVERSION
// ============================================

function convertToMarkdown(text, title = 'Note') {
  const timestamp = new Date().toLocaleString();
  return `# ${title}\n\n> Saved: ${timestamp}\n\n---\n\n${processText(text)}`;
}

function processText(text) {
  const paragraphs = text.split(/\n\n+/);
  let result = [];

  for (let para of paragraphs) {
    para = para.trim();
    if (!para) continue;

    const lines = para.split('\n');
    let isList = false;

    for (const line of lines) {
      if (/^[\d]+[\.\)]\s/.test(line) || /^[-•*]\s/.test(line)) {
        isList = true;
        break;
      }
    }

    if (isList) {
      for (let line of lines) {
        line = line.trim();
        if (!line) continue;
        line = line.replace(/^[\d]+[\.\)]\s/, '- ');
        line = line.replace(/^[•*]\s/, '- ');
        result.push(line);
      }
      result.push('');
    } else {
      // Check if heading
      if (para.length < 80 && !para.endsWith('.') && !para.endsWith(',')) {
        const wordCount = para.split(' ').length;
        if (wordCount <= 8 && !para.includes('\n')) {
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

// ============================================
// FILENAME
// ============================================

function getFilename(title) {
  const date = new Date().toISOString().split('T')[0];
  const clean = sanitizeFilename(title);
  return `${clean}_${date}.md`;
}

function sanitizeFilename(name) {
  if (!name) return 'note';
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .substring(0, 50)
    .replace(/^-|-$/g, '') || 'note';
}

// ============================================
// DOWNLOAD - FIXED FOR SERVICE WORKER
// ============================================

function downloadMarkdown(content, filename) {
  // Use data URL instead of blob URL (works in service workers!)
  const dataUrl = 'data:text/markdown;charset=utf-8,' + encodeURIComponent(content);

  chrome.downloads.download({
    url: dataUrl,
    filename: filename,
    saveAs: true
  }, (downloadId) => {
    if (chrome.runtime.lastError) {
      console.error('Download error:', chrome.runtime.lastError);
    } else {
      console.log('Download started, ID:', downloadId);
    }
  });
}

// ============================================
// NOTIFICATION
// ============================================

function showNotification(tabId, message) {
  chrome.scripting.executeScript({
    target: { tabId: tabId },
    func: (msg) => {
      const existing = document.getElementById('md-saver-toast');
      if (existing) existing.remove();

      const toast = document.createElement('div');
      toast.id = 'md-saver-toast';
      toast.textContent = msg;
      toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: linear-gradient(135deg, #00b894, #00cec9);
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        font-family: -apple-system, sans-serif;
        font-size: 14px;
        font-weight: 600;
        box-shadow: 0 5px 20px rgba(0,0,0,0.3);
        z-index: 2147483647;
        animation: mdSlideIn 0.3s ease;
      `;

      const style = document.createElement('style');
      style.textContent = `
        @keyframes mdSlideIn {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes mdSlideOut {
          from { transform: translateX(0); opacity: 1; }
          to { transform: translateX(100%); opacity: 0; }
        }
      `;
      document.head.appendChild(style);
      document.body.appendChild(toast);

      setTimeout(() => {
        toast.style.animation = 'mdSlideOut 0.3s ease';
        setTimeout(() => toast.remove(), 300);
      }, 2000);
    },
    args: [message]
  }).catch(err => console.log('Notification error:', err));
}

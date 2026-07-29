const form = document.getElementById('shorten-form');
const urlInput = document.getElementById('url-input');
const submitBtn = document.getElementById('submit-btn');
const errorEl = document.getElementById('error');
const resultEl = document.getElementById('result');
const shortLink = document.getElementById('short-link');
const historySection = document.getElementById('history');
const historyList = document.getElementById('history-list');

const history = [];

function showError(message) {
  errorEl.textContent = message;
  errorEl.hidden = false;
}

function clearError() {
  errorEl.hidden = true;
  errorEl.textContent = '';
}

function renderHistory() {
  if (history.length === 0) {
    historySection.hidden = true;
    return;
  }

  historySection.hidden = false;
  historyList.innerHTML = '';

  for (const item of history) {
    const li = document.createElement('li');

    const a = document.createElement('a');
    a.href = item.shortUrl;
    a.textContent = item.shortUrl;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';

    const original = document.createElement('span');
    original.className = 'original';
    original.textContent = item.originalUrl;

    li.append(a, original);
    historyList.appendChild(li);
  }
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  clearError();

  const url = urlInput.value.trim();
  if (!url) {
    showError('Please enter a URL.');
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = 'Shortening…';

  try {
    const response = await fetch('/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ url }),
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(data.error || 'Could not shorten URL.');
    }

    shortLink.href = data.shortUrl;
    shortLink.textContent = data.shortUrl;
    resultEl.hidden = false;

    history.unshift({
      shortUrl: data.shortUrl,
      originalUrl: url,
    });
    renderHistory();

    urlInput.value = '';
    urlInput.focus();
  } catch (err) {
    showError(err.message || 'Something went wrong.');
    resultEl.hidden = true;
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Shorten';
  }
});

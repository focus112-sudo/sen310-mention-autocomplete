// Grab references to the elements defined in the HTML
const textarea = document.getElementById('comment-box');
const dropdown = document.getElementById('mention-dropdown');
let debounceTimer;

// STEP 1: Listen for typing in the textarea
textarea.addEventListener('input', () => {
  const cursorPos = textarea.selectionStart;
  const textBeforeCursor = textarea.value.slice(0, cursorPos);

  // Match "@" followed by 2+ word characters, right before the cursor
  const match = textBeforeCursor.match(/@(\w{2,})$/);

  if (match) {
    const query = match[1];
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => fetchUsers(query), 250);
  } else {
    hideDropdown();
  }
});

// STEP 2: Call the backend API
async function fetchUsers(query) {
  try {
    const response = await fetch(`/api/users/search/?q=${encodeURIComponent(query)}`);
    if (!response.ok) throw new Error('Search request failed');
    const users = await response.json();
    showDropdown(users);
  } catch (err) {
    console.error(err);
    hideDropdown();
  }
}

// STEP 3: Render the dropdown list
function showDropdown(users) {
  dropdown.innerHTML = '';

  if (!users.length) {
    hideDropdown();
    return;
  }

  users.forEach(user => {
    const username = typeof user === 'string' ? user : user.username;
    const li = document.createElement('li');
    li.textContent = username;
    li.addEventListener('click', () => insertMention(username));
    dropdown.appendChild(li);
  });

  dropdown.classList.remove('hidden');
}

function hideDropdown() {
  dropdown.classList.add('hidden');
  dropdown.innerHTML = '';
}

// STEP 4: Insert the clicked username into the textarea
function insertMention(username) {
  const cursorPos = textarea.selectionStart;
  const textBeforeCursor = textarea.value.slice(0, cursorPos);
  const textAfterCursor = textarea.value.slice(cursorPos);

  const newTextBefore = textBeforeCursor.replace(/@(\w{2,})$/, `@${username} `);
  textarea.value = newTextBefore + textAfterCursor;

  const newCursorPos = newTextBefore.length;
  textarea.focus();
  textarea.setSelectionRange(newCursorPos, newCursorPos);

  hideDropdown();
}
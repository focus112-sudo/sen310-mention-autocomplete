document.addEventListener('DOMContentLoaded', () => {
  const textarea = document.getElementById('comment-box');
  const dropdown = document.getElementById('mention-dropdown');
  let debounceTimer;

  if (!textarea || !dropdown) {
    console.error('Mention autocomplete elements not found.');
    return;
  }

  textarea.addEventListener('input', () => {
    const cursorPos = textarea.selectionStart;
    const textBeforeCursor = textarea.value.slice(0, cursorPos);

    const match = textBeforeCursor.match(/@(\w{2,})$/);

    if (match) {
      const query = match[1];

      clearTimeout(debounceTimer);

      debounceTimer = setTimeout(() => {
        fetchUsers(query);
      }, 250);
    } else {
      hideDropdown();
    }
  });

  async function fetchUsers(query) {
    try {
      const response = await fetch(
        `/api/users/search/?q=${encodeURIComponent(query)}`
      );

      if (!response.ok) {
        throw new Error(`Search request failed: ${response.status}`);
      }

      const users = await response.json();
      showDropdown(users);

    } catch (err) {
      console.error('Mention search error:', err);
      hideDropdown();
    }
  }

  function showDropdown(users) {
    dropdown.innerHTML = '';

    if (!users.length) {
      hideDropdown();
      return;
    }

    users.forEach(user => {
      const username = typeof user === 'string'
        ? user
        : user.username;

      const li = document.createElement('li');

      li.textContent = username;

      li.addEventListener('click', () => {
        insertMention(username);
      });

      dropdown.appendChild(li);
    });

    dropdown.classList.remove('hidden');
  }

  function hideDropdown() {
    dropdown.classList.add('hidden');
    dropdown.innerHTML = '';
  }

  function insertMention(username) {
    const cursorPos = textarea.selectionStart;

    const textBeforeCursor = textarea.value.slice(0, cursorPos);
    const textAfterCursor = textarea.value.slice(cursorPos);

    const newTextBefore = textBeforeCursor.replace(
      /@(\w{2,})$/,
      `@${username} `
    );

    textarea.value = newTextBefore + textAfterCursor;

    const newCursorPos = newTextBefore.length;

    textarea.focus();

    textarea.setSelectionRange(
      newCursorPos,
      newCursorPos
    );

    hideDropdown();
  }
});
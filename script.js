// Grab elements
const colorPicker = document.getElementById('colorPicker');
const bgPicker = document.getElementById('bgPicker');
const fontSelect = document.getElementById('fontSelect');
const darkToggle = document.getElementById('darkModeToggle');

// Update primary color
colorPicker.addEventListener('input', e => {
  document.documentElement.style.setProperty('--primary-color', e.target.value);
});

// Update background color
bgPicker.addEventListener('input', e => {
  document.documentElement.style.setProperty('--bg-color', e.target.value);
});

// Update font family
fontSelect.addEventListener('change', e => {
  document.documentElement.style.setProperty('--font-family', e.target.value);
  document.body.style.fontFamily = e.target.value;
});

// Toggle dark mode
darkToggle.addEventListener('change', e => {
  if (e.target.checked) {
    document.body.classList.add('dark-mode');
  } else {
    document.body.classList.remove('dark-mode');
  }
});

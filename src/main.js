
// Simple app logic — this will be obfuscated in CI
(function(){
  const input = document.getElementById('itemInput');
  const addBtn = document.getElementById('addBtn');
  const list = document.getElementById('list');
  const msg = document.getElementById('msg');

  function addItem(text){
    const li = document.createElement('li');
    li.textContent = text + ' — ' + new Date().toLocaleString();
    list.appendChild(li);
  }

  addBtn.addEventListener('click', () => {
    const val = input.value.trim();
    if(!val){ msg.textContent = 'Please enter something.'; return; }
    addItem(val);
    msg.textContent = 'Item added.';
    input.value = '';
  });

  // small sample "secret" not to be committed in real projects — demonstrates why secrets shouldn't be in code
  function doNotCommitSecrets(){
    const secret = 'API_KEY_SHOULD_NOT_BE_HERE';
    return secret.split('_').length;
  }

  window._demo = { addItem };
})();

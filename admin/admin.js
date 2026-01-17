const API = "http://127.0.0.1:5000/menu";
let editingId = null;
let isSubmittingMenu = false;

// Optimize for mobile
window.addEventListener('DOMContentLoaded', () => {
  loadMenu();
  setupMobileOptimizations();
});

function setupMobileOptimizations() {
  // Prevent double-tap zoom
  document.addEventListener('touchstart', function() {}, { passive: true });

  // Add smooth scrolling for forms on mobile
  const inputs = document.querySelectorAll('input, select');
  inputs.forEach(input => {
    input.addEventListener('focus', function() {
      if (window.innerWidth <= 768) {
        setTimeout(() => this.scrollIntoView({ behavior: 'smooth', block: 'center' }), 300);
      }
    }, { passive: true });
  });
}

// View-only function - displays menu without edit/delete options
function loadMenu(){
  fetch(API)
    .then(res => res.json())
    .then(data => {
      const table = document.getElementById("menuTable");
      table.innerHTML = "";
      const fragment = document.createDocumentFragment();
      
      data.forEach(item => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td>${item.name}</td>
          <td>Rs. ${item.price}</td>
          <td>${item.category}</td>
          <td class="action-buttons">
            <button class="edit-btn" onclick="editItem(${item.id}, '${item.name.replace(/'/g, "\\'")}', ${item.price}, '${item.category}')">✏️ Edit</button>
            <button class="delete-btn" onclick="deleteItem(${item.id})">🗑️ Delete</button>
          </td>
        `;
        fragment.appendChild(tr);
      });
      table.appendChild(fragment);
    });
}

function addItem(){
  if (isSubmittingMenu) return;

  const nameVal = document.getElementById("name").value.trim();
  const priceVal = document.getElementById("price").value.trim();
  const categoryVal = document.getElementById("category").value;
  const addBtn = document.querySelector('button[onclick="addItem()"]');

  if (!nameVal || !priceVal || !categoryVal) {
    alert("Please fill all fields");
    return;
  }

  if (isNaN(priceVal) || parseFloat(priceVal) <= 0) {
    alert("Please enter a valid price");
    return;
  }

  isSubmittingMenu = true;
  const originalText = addBtn.textContent;
  addBtn.textContent = editingId ? '⏳ Updating...' : '⏳ Adding...';
  addBtn.disabled = true;

  if (editingId) {
    // Update existing item
    fetch(`${API}/${editingId}`, {
      method: "PUT",
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({
        name: nameVal,
        price: parseFloat(priceVal),
        category: categoryVal
      })
    }).then(() => {
      clearForm();
      addBtn.textContent = '✅ Updated!';
      setTimeout(() => {
        addBtn.textContent = originalText;
        addBtn.disabled = false;
        isSubmittingMenu = false;
      }, 500);
      loadMenu();
      editingId = null;
    }).catch(err => {
      alert('Error updating item');
      console.error(err);
      addBtn.textContent = originalText;
      addBtn.disabled = false;
      isSubmittingMenu = false;
    });
  } else {
    // Add new item
    fetch(API, {
      method: "POST",
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({
        name: nameVal,
        price: parseFloat(priceVal),
        category: categoryVal
      })
    }).then(() => {
      clearForm();
      addBtn.textContent = '✅ Added!';
      setTimeout(() => {
        addBtn.textContent = originalText;
        addBtn.disabled = false;
        isSubmittingMenu = false;
      }, 500);
      loadMenu();
    }).catch(err => {
      alert('Error adding item');
      console.error(err);
      addBtn.textContent = originalText;
      addBtn.disabled = false;
      isSubmittingMenu = false;
    });
  }
}

function clearForm() {
  document.getElementById("name").value = "";
  document.getElementById("price").value = "";
  document.getElementById("category").value = "veg";
  editingId = null;
  document.querySelector('button[onclick="addItem()"]').textContent = "Add Item";
}

function editItem(id, name, price, category){
  editingId = id;
  document.getElementById("name").value = name;
  document.getElementById("price").value = price;
  document.getElementById("category").value = category;
  document.querySelector('button[onclick="addItem()"]').textContent = "Update Item";
  
  // Scroll to form on mobile
  if (window.innerWidth <= 768) {
    const form = document.querySelector('form') || document.getElementById('name');
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  
  document.getElementById("name").focus();
}

function deleteItem(id){
  if (confirm("Are you sure you want to delete this item?")) {
    fetch(`${API}/${id}`, {
      method: "DELETE"
    }).then(() => {
      loadMenu();
    }).catch(err => {
      alert('Error deleting item');
      console.error(err);
    });
  }
}

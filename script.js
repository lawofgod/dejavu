// ข้อมูลสินค้า
const products = [
    {
        id: 1,
        name: 'ขนมปังบาแก็ต',
        description: 'ขนมปังฝรั่งเศสแท้ กรอบนอกนุ่มใน',
        price: 45,
        image: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect fill="%23d4a574" width="400" height="300"/><text x="50%" y="50%" text-anchor="middle" fill="white" font-size="40" font-family="Arial">🥖</text></svg>'
    },
    {
        id: 2,
        name: 'ขนมปังโฮลวีท',
        description: 'ขนมปังโฮลวีทเพื่อสุขภาพ',
        price: 55,
        image: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect fill="%238b6f47" width="400" height="300"/><text x="50%" y="50%" text-anchor="middle" fill="white" font-size="40" font-family="Arial">🍞</text></svg>'
    },
    {
        id: 3,
        name: 'ครัวซองต์',
        description: 'ครัวซองต์เนยแท้ หอมกรุ่น',
        price: 35,
        image: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect fill="%23f4d58d" width="400" height="300"/><text x="50%" y="50%" text-anchor="middle" fill="white" font-size="40" font-family="Arial">🥐</text></svg>'
    },
    {
        id: 4,
        name: 'เดนิช',
        description: 'เดนิชหลากหลายรสชาติ',
        price: 40,
        image: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect fill="%23f5c98b" width="400" height="300"/><text x="50%" y="50%" text-anchor="middle" fill="white" font-size="40" font-family="Arial">🥨</text></svg>'
    },
    {
        id: 5,
        name: 'โดนัท',
        description: 'โดนัทหน้าต่างๆ หวานอร่อย',
        price: 25,
        image: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect fill="%23ffb6c1" width="400" height="300"/><text x="50%" y="50%" text-anchor="middle" fill="white" font-size="40" font-family="Arial">🍩</text></svg>'
    },
    {
        id: 6,
        name: 'คัพเค้ก',
        description: 'คัพเค้กตกแต่งสวยงาม',
        price: 30,
        image: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect fill="%23ffd1dc" width="400" height="300"/><text x="50%" y="50%" text-anchor="middle" fill="white" font-size="40" font-family="Arial">🧁</text></svg>'
    }
];

let cart = [];

// แสดงสินค้า
function displayProducts() {
    const productGrid = document.getElementById('product-grid');
    productGrid.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <div class="product-price">${product.price} บาท</div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    เพิ่มลงตะกร้า
                </button>
            </div>
        </div>
    `).join('');
}

// เพิ่มสินค้าลงตะกร้า
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCartCount();
    showNotification('เพิ่มสินค้าลงตะกร้าแล้ว!');
}

// อัพเดทจำนวนสินค้าในตะกร้า
function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cart-count').textContent = count;
}

// แสดงตะกร้าสินค้า
function displayCart() {
    const cartItems = document.getElementById('cart-items');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; padding: 20px;">ตะกร้าว่างเปล่า</p>';
        document.getElementById('total-price').textContent = '0';
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>${item.price} บาท x ${item.quantity}</p>
            </div>
            <div class="cart-item-actions">
                <button onclick="decreaseQuantity(${item.id})">-</button>
                <span>${item.quantity}</span>
                <button onclick="increaseQuantity(${item.id})">+</button>
                <button onclick="removeFromCart(${item.id})">ลบ</button>
            </div>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('total-price').textContent = total;
}

// เพิ่มจำนวนสินค้า
function increaseQuantity(productId) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity++;
        updateCartCount();
        displayCart();
    }
}

// ลดจำนวนสินค้า
function decreaseQuantity(productId) {
    const item = cart.find(item => item.id === productId);
    if (item && item.quantity > 1) {
        item.quantity--;
        updateCartCount();
        displayCart();
    }
}

// ลบสินค้าออกจากตะกร้า
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    displayCart();
}

// แสดงการแจ้งเตือน
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: #4CAF50;
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        z-index: 1001;
        animation: slideIn 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Modal ตะกร้าสินค้า
const modal = document.getElementById('cart-modal');
const cartBtn = document.getElementById('cart-btn');
const closeBtn = document.querySelector('.close');

cartBtn.onclick = () => {
    modal.style.display = 'block';
    displayCart();
};

closeBtn.onclick = () => {
    modal.style.display = 'none';
};

// Modal อัพโหลดรูป
const uploadModal = document.getElementById('upload-modal');
const uploadBtn = document.getElementById('upload-btn');
const closeUploadBtn = document.querySelector('.close-upload');
const fileInput = document.getElementById('file-input');
const previewImage = document.getElementById('preview-image');
const previewText = document.getElementById('preview-text');
const saveImageBtn = document.getElementById('save-image-btn');
const productSelect = document.getElementById('product-select');
const productDropdown = document.getElementById('product-dropdown');

let selectedFile = null;
let uploadedImages = JSON.parse(localStorage.getItem('uploadedImages')) || {};
let isAdminLoggedIn = localStorage.getItem('isAdminLoggedIn') === 'true';

// ข้อมูล Admin (ในการใช้งานจริงควรเก็บบน Server)
const ADMIN_CREDENTIALS = {
    username: 'admin',
    password: 'admin123'
};

// ตรวจสอบสถานะ Admin
function checkAdminStatus() {
    const loginBtn = document.getElementById('login-btn');
    const adminBtn = document.getElementById('admin-btn');
    
    if (isAdminLoggedIn) {
        loginBtn.style.display = 'none';
        adminBtn.style.display = 'block';
    } else {
        loginBtn.style.display = 'block';
        adminBtn.style.display = 'none';
    }
}

// Modal Login
const loginModal = document.getElementById('login-modal');
const loginBtn = document.getElementById('login-btn');
const closeLoginBtn = document.querySelector('.close-login');
const loginSubmitBtn = document.getElementById('login-submit-btn');

loginBtn.onclick = () => {
    loginModal.style.display = 'block';
};

closeLoginBtn.onclick = () => {
    loginModal.style.display = 'none';
};

// เข้าสู่ระบบ
loginSubmitBtn.onclick = () => {
    const username = document.getElementById('admin-username').value;
    const password = document.getElementById('admin-password').value;
    
    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
        isAdminLoggedIn = true;
        localStorage.setItem('isAdminLoggedIn', 'true');
        loginModal.style.display = 'none';
        showNotification('เข้าสู่ระบบสำเร็จ!');
        checkAdminStatus();
        document.getElementById('admin-username').value = '';
        document.getElementById('admin-password').value = '';
    } else {
        alert('ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง');
    }
};

// กด Enter เพื่อ Login
document.getElementById('admin-password').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        loginSubmitBtn.click();
    }
});

// Modal Admin
const adminModal = document.getElementById('admin-modal');
const adminBtn = document.getElementById('admin-btn');
const closeAdminBtn = document.querySelector('.close-admin');
const logoutBtn = document.getElementById('logout-btn');

adminBtn.onclick = () => {
    if (isAdminLoggedIn) {
        adminModal.style.display = 'block';
    }
};

closeAdminBtn.onclick = () => {
    adminModal.style.display = 'none';
};

// ออกจากระบบ
logoutBtn.onclick = () => {
    isAdminLoggedIn = false;
    localStorage.removeItem('isAdminLoggedIn');
    adminModal.style.display = 'none';
    showNotification('ออกจากระบบแล้ว');
    checkAdminStatus();
};

// เปิด Modal อัพโหลด (เฉพาะ Admin)
const uploadBtn = document.getElementById('upload-btn');
uploadBtn.onclick = () => {
    if (isAdminLoggedIn) {
        adminModal.style.display = 'none';
        uploadModal.style.display = 'block';
        populateProductDropdown();
    } else {
        alert('กรุณาเข้าสู่ระบบก่อน');
    }
};

closeUploadBtn.onclick = () => {
    uploadModal.style.display = 'none';
    resetUploadForm();
};

// ปิด Modal เมื่อคลิกนอก Modal
window.onclick = (event) => {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
    if (event.target === uploadModal) {
        uploadModal.style.display = 'none';
        resetUploadForm();
    }
    if (event.target === loginModal) {
        loginModal.style.display = 'none';
    }
    if (event.target === adminModal) {
        adminModal.style.display = 'none';
    }
};

// เลือกไฟล์
fileInput.onchange = (event) => {
    const file = event.target.files[0];
    if (file && file.type.startsWith('image/')) {
        selectedFile = file;
        const reader = new FileReader();
        reader.onload = (e) => {
            previewImage.src = e.target.result;
            previewImage.style.display = 'block';
            previewText.style.display = 'none';
            saveImageBtn.disabled = false;
        };
        reader.readAsDataURL(file);
    }
};

// เปลี่ยนประเภทการอัพโหลด
document.querySelectorAll('input[name="upload-type"]').forEach(radio => {
    radio.onchange = (e) => {
        if (e.target.value === 'product') {
            productSelect.style.display = 'block';
        } else {
            productSelect.style.display = 'none';
        }
    };
});

// สร้าง dropdown สินค้า
function populateProductDropdown() {
    productDropdown.innerHTML = products.map(product => 
        `<option value="${product.id}">${product.name}</option>`
    ).join('');
}

// บันทึกรูปภาพ
saveImageBtn.onclick = () => {
    if (!selectedFile) return;
    
    const uploadType = document.querySelector('input[name="upload-type"]:checked').value;
    const reader = new FileReader();
    
    reader.onload = (e) => {
        const imageData = e.target.result;
        
        if (uploadType === 'hero') {
            // เปลี่ยนรูปหัวเว็บ
            uploadedImages.hero = imageData;
            document.querySelector('.hero').style.backgroundImage = 
                `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('${imageData}')`;
            showNotification('บันทึกรูปหัวเว็บเรียบร้อย!');
        } else {
            // เปลี่ยนรูปสินค้า
            const productId = parseInt(productDropdown.value);
            const product = products.find(p => p.id === productId);
            if (product) {
                product.image = imageData;
                uploadedImages[`product_${productId}`] = imageData;
                displayProducts();
                showNotification(`บันทึกรูป${product.name}เรียบร้อย!`);
            }
        }
        
        // บันทึกลง localStorage
        localStorage.setItem('uploadedImages', JSON.stringify(uploadedImages));
        
        uploadModal.style.display = 'none';
        resetUploadForm();
    };
    
    reader.readAsDataURL(selectedFile);
};

// รีเซ็ตฟอร์ม
function resetUploadForm() {
    fileInput.value = '';
    previewImage.src = '';
    previewImage.style.display = 'none';
    previewText.style.display = 'block';
    saveImageBtn.disabled = true;
    selectedFile = null;
    document.querySelector('input[name="upload-type"][value="hero"]').checked = true;
    productSelect.style.display = 'none';
}

// โหลดรูปที่บันทึกไว้
function loadSavedImages() {
    if (uploadedImages.hero) {
        document.querySelector('.hero').style.backgroundImage = 
            `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('${uploadedImages.hero}')`;
    }
    
    products.forEach(product => {
        const savedImage = uploadedImages[`product_${product.id}`];
        if (savedImage) {
            product.image = savedImage;
        }
    });
}

// สั่งซื้อ
document.querySelector('.checkout-btn').onclick = () => {
    if (cart.length === 0) {
        alert('กรุณาเพิ่มสินค้าลงตะกร้าก่อน');
        return;
    }
    alert('ขอบคุณสำหรับการสั่งซื้อ! เราจะติดต่อกลับเร็วๆ นี้');
    cart = [];
    updateCartCount();
    modal.style.display = 'none';
};

// เริ่มต้น
checkAdminStatus();
loadSavedImages();
displayProducts();

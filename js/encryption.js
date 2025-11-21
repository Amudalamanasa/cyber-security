/**
 * Encryption page JavaScript
 */

let selectedFile = null;
let encryptedFileData = null;

document.addEventListener('DOMContentLoaded', () => {
    initFileUpload();
    initEncryptionMethodToggle();
});

/**
 * Initialize file upload functionality
 */
function initFileUpload() {
    const fileInput = document.getElementById('fileInput');
    const fileUploadArea = document.getElementById('fileUploadArea');
    const fileInfo = document.getElementById('fileInfo');
    const encryptBtn = document.getElementById('encryptBtn');

    // Click to upload
    fileUploadArea.addEventListener('click', () => {
        fileInput.click();
    });

    // File input change
    fileInput.addEventListener('change', (e) => {
        handleFileSelect(e.target.files[0]);
    });

    // Drag and drop
    fileUploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        fileUploadArea.classList.add('dragover');
    });

    fileUploadArea.addEventListener('dragleave', () => {
        fileUploadArea.classList.remove('dragover');
    });

    fileUploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        fileUploadArea.classList.remove('dragover');
        if (e.dataTransfer.files.length > 0) {
            handleFileSelect(e.dataTransfer.files[0]);
        }
    });
}

/**
 * Handle file selection
 */
function handleFileSelect(file) {
    if (!file) return;

    selectedFile = file;
    const fileInfo = document.getElementById('fileInfo');
    const fileName = document.getElementById('fileName');
    const fileSize = document.getElementById('fileSize');
    const encryptBtn = document.getElementById('encryptBtn');

    fileName.textContent = file.name;
    fileSize.textContent = formatFileSize(file.size);
    fileInfo.classList.remove('hidden');
    encryptBtn.disabled = false;

    // Hide encryption status if shown
    document.getElementById('encryptionStatus').classList.add('hidden');
}

/**
 * Clear selected file
 */
function clearFile() {
    selectedFile = null;
    document.getElementById('fileInput').value = '';
    document.getElementById('fileInfo').classList.add('hidden');
    document.getElementById('encryptBtn').disabled = true;
    document.getElementById('encryptionStatus').classList.add('hidden');
}

/**
 * Initialize encryption method toggle
 */
function initEncryptionMethodToggle() {
    const methodSelect = document.getElementById('encryptionMethod');
    const rsaKeySection = document.getElementById('rsaKeySection');
    const passwordSection = document.getElementById('passwordSection');

    methodSelect.addEventListener('change', (e) => {
        if (e.target.value === 'rsa') {
            rsaKeySection.classList.remove('hidden');
            passwordSection.classList.add('hidden');
        } else {
            rsaKeySection.classList.add('hidden');
            passwordSection.classList.remove('hidden');
        }
    });
}

/**
 * Encrypt file (dummy implementation)
 */
async function encryptFile() {
    if (!selectedFile) {
        showNotification('Please select a file first', 'error');
        return;
    }

    const method = document.getElementById('encryptionMethod').value;
    const password = document.getElementById('encryptionPassword').value;
    const rsaKey = document.getElementById('rsaPublicKey').value;

    // Validate inputs
    if (method === 'aes' && !password) {
        showNotification('Please enter an encryption password', 'error');
        return;
    }

    if (method === 'rsa' && !rsaKey) {
        showNotification('RSA encryption requires a public key. Generating new key pair...', 'info');
        // In a real app, this would generate a key pair
    }

    // Show loading state
    const encryptBtn = document.getElementById('encryptBtn');
    const originalContent = encryptBtn.innerHTML;
    encryptBtn.disabled = true;
    encryptBtn.innerHTML = '<div class="spinner mx-auto"></div>';

    // Simulate encryption process
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Simulate encrypted file data
    encryptedFileData = {
        originalName: selectedFile.name,
        encryptedName: selectedFile.name + '.encrypted',
        method: method,
        timestamp: new Date().toISOString()
    };

    // Show success status
    document.getElementById('encryptedFileName').textContent = encryptedFileData.encryptedName;
    document.getElementById('usedMethod').textContent = method === 'aes' ? 'AES-256' : 'RSA-2048';
    document.getElementById('encryptionStatus').classList.remove('hidden');

    // Reset button
    encryptBtn.innerHTML = originalContent;
    encryptBtn.disabled = false;

    showNotification('File encrypted successfully!', 'success');
}

/**
 * Download encrypted file (dummy)
 */
function downloadEncryptedFile() {
    if (!encryptedFileData) {
        showNotification('No encrypted file available', 'error');
        return;
    }

    // In a real app, this would download the actual encrypted file
    showNotification('Download started (simulated)', 'success');
    
    // Simulate download
    const blob = new Blob(['[Encrypted File Content - This is a demo]'], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = encryptedFileData.encryptedName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}


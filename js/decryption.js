/**
 * Decryption page JavaScript
 */

let selectedFile = null;
let decryptedFileData = null;

document.addEventListener('DOMContentLoaded', () => {
    initFileUpload();
    initDecryptionMethodToggle();
});

/**
 * Initialize file upload functionality
 */
function initFileUpload() {
    const fileInput = document.getElementById('fileInput');
    const fileUploadArea = document.getElementById('fileUploadArea');
    const decryptBtn = document.getElementById('decryptBtn');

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
    const decryptBtn = document.getElementById('decryptBtn');

    fileName.textContent = file.name;
    fileSize.textContent = formatFileSize(file.size);
    fileInfo.classList.remove('hidden');
    decryptBtn.disabled = false;

    // Hide decryption status if shown
    document.getElementById('decryptionStatus').classList.add('hidden');
}

/**
 * Clear selected file
 */
function clearFile() {
    selectedFile = null;
    document.getElementById('fileInput').value = '';
    document.getElementById('fileInfo').classList.add('hidden');
    document.getElementById('decryptBtn').disabled = true;
    document.getElementById('decryptionStatus').classList.add('hidden');
}

/**
 * Initialize decryption method toggle
 */
function initDecryptionMethodToggle() {
    const methodSelect = document.getElementById('decryptionMethod');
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
 * Decrypt file (dummy implementation)
 */
async function decryptFile() {
    if (!selectedFile) {
        showNotification('Please select a file first', 'error');
        return;
    }

    const method = document.getElementById('decryptionMethod').value;
    const password = document.getElementById('decryptionPassword').value;
    const rsaKey = document.getElementById('rsaPrivateKey').value;

    // Validate inputs
    if (method === 'aes' && !password) {
        showNotification('Please enter a decryption password', 'error');
        return;
    }

    if (method === 'rsa' && !rsaKey) {
        showNotification('Please provide your RSA private key', 'error');
        return;
    }

    // Show loading state
    const decryptBtn = document.getElementById('decryptBtn');
    const originalContent = decryptBtn.innerHTML;
    decryptBtn.disabled = true;
    decryptBtn.innerHTML = '<div class="spinner mx-auto"></div>';

    // Simulate decryption process
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Simulate decrypted file data
    const originalName = selectedFile.name.replace('.encrypted', '');
    decryptedFileData = {
        originalName: originalName,
        decryptedName: originalName,
        method: method,
        timestamp: new Date().toISOString()
    };

    // Show success status
    document.getElementById('decryptedFileName').textContent = decryptedFileData.decryptedName;
    document.getElementById('usedMethod').textContent = method === 'aes' ? 'AES-256' : 'RSA-2048';
    document.getElementById('decryptionStatus').classList.remove('hidden');

    // Reset button
    decryptBtn.innerHTML = originalContent;
    decryptBtn.disabled = false;

    showNotification('File decrypted successfully!', 'success');
}

/**
 * Download decrypted file (dummy)
 */
function downloadDecryptedFile() {
    if (!decryptedFileData) {
        showNotification('No decrypted file available', 'error');
        return;
    }

    // In a real app, this would download the actual decrypted file
    showNotification('Download started (simulated)', 'success');
    
    // Simulate download
    const blob = new Blob(['[Decrypted File Content - This is a demo]'], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = decryptedFileData.decryptedName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}


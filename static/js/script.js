document.addEventListener('DOMContentLoaded', () => {
    const dropZone = document.getElementById('drop-zone');
    const fileInput = document.getElementById('file-input');
    const statusMessage = document.getElementById('upload-status');
    const uploaderSection = document.getElementById('uploader-section');
    const resultSection = document.getElementById('result-section');
    const jsonOutput = document.getElementById('json-output');
    
    const btnCopy = document.getElementById('btn-copy');
    const btnDownload = document.getElementById('btn-download');
    const btnReset = document.getElementById('btn-reset');
    
    let currentJsonData = null;
    let currentFileName = 'converted_data';

    // Highlight.js initialization hook (will be called after data load)
    const highlightCode = () => {
        delete jsonOutput.dataset.highlighted;
        hljs.highlightElement(jsonOutput);
    };

    // --- Drag and Drop Logic ---
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, preventDefaults, false);
    });

    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }

    ['dragenter', 'dragover'].forEach(eventName => {
        dropZone.addEventListener(eventName, highlight, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, unhighlight, false);
    });

    function highlight(e) {
        dropZone.classList.add('dragover');
    }

    function unhighlight(e) {
        dropZone.classList.remove('dragover');
    }

    dropZone.addEventListener('drop', handleDrop, false);
    dropZone.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', handleFileSelect);

    function handleDrop(e) {
        const dt = e.dataTransfer;
        const files = dt.files;
        if(files.length > 0) {
            handleFile(files[0]);
        }
    }

    function handleFileSelect(e) {
        const files = e.target.files;
        if(files.length > 0) {
            handleFile(files[0]);
        }
    }

    function handleFile(file) {
        if (!file.name.endsWith('.csv')) {
            showStatus('SYSTEM ERROR: ONLY .CSV FORMAT ACCEPTED', 'error');
            return;
        }

        // Add fun animation class
        dropZone.classList.add('upload-animation');
        
        // Extract base name for download later
        currentFileName = file.name.replace('.csv', '');

        const formData = new FormData();
        formData.append('file', file);

        showStatus('ESTABLISHING NEURAL LINK... PROCESSING DATA', 'processing');

        fetch('/convert', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            // Remove animation
            setTimeout(() => {
                dropZone.classList.remove('upload-animation');
                
                if (data.success) {
                    showStatus('EXTRACTION COMPLETE', 'success');
                    displayResult(data.data);
                } else {
                    showStatus(`ERROR: ${data.error}`, 'error');
                }
            }, 800); // Artificial slight delay to show the upload effect
        })
        .catch(error => {
            dropZone.classList.remove('upload-animation');
            showStatus('NETWORK OFFLINE: UPLOAD FAILED', 'error');
            console.error('Error:', error);
        });
    }

    function showStatus(message, type) {
        statusMessage.textContent = message;
        statusMessage.className = `status-message ${type}`;
    }

    // --- View Transitions ---
    function displayResult(data) {
        currentJsonData = data;
        
        // Format JSON with 2 spaces for readability
        const jsonString = JSON.stringify(data, null, 2);
        jsonOutput.textContent = jsonString;
        
        // Apply syntax highlighting
        highlightCode();

        // Reveal effect
        uploaderSection.style.opacity = '0';
        setTimeout(() => {
            uploaderSection.classList.add('hidden');
            resultSection.classList.remove('hidden');
            
            // Trigger reflow
            void resultSection.offsetWidth;
            
            resultSection.style.opacity = '1';
            resultSection.style.transform = 'translateY(0)';
        }, 500);
    }

    // --- Actions ---
    btnCopy.addEventListener('click', () => {
        if (!currentJsonData) return;
        
        const jsonString = JSON.stringify(currentJsonData, null, 2);
        navigator.clipboard.writeText(jsonString).then(() => {
            const originalText = btnCopy.querySelector('.btn-text').textContent;
            btnCopy.querySelector('.btn-text').textContent = 'COPIED TO CLIPBOARD';
            btnCopy.style.borderColor = '#00ffcc';
            btnCopy.style.color = '#00ffcc';
            
            setTimeout(() => {
                btnCopy.querySelector('.btn-text').textContent = originalText;
                btnCopy.style.borderColor = '';
                btnCopy.style.color = '';
            }, 2000);
        });
    });

    btnDownload.addEventListener('click', () => {
        if (!currentJsonData) return;
        
        const jsonString = JSON.stringify(currentJsonData, null, 2);
        const blob = new Blob([jsonString], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        
        a.href = url;
        a.download = `${currentFileName}_nexus.json`;
        document.body.appendChild(a);
        a.click();
        
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    });

    btnReset.addEventListener('click', () => {
        // Hide result, show uploader
        resultSection.style.opacity = '0';
        resultSection.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            resultSection.classList.add('hidden');
            uploaderSection.classList.remove('hidden');
            
            void uploaderSection.offsetWidth;
            
            uploaderSection.style.opacity = '1';
            
            // Reset state
            fileInput.value = '';
            showStatus('', '');
            currentJsonData = null;
        }, 500);
    });
});

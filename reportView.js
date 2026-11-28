/* ==========================================================================
   ReBuild AI - Citizen Report Page View Logic
   ========================================================================== */

window.ReportView = {
  selectedFile: null,
  base64Data: null,

  init() {
    this.setupDropzone();
    this.setupCamera();
    this.setupFormSubmit();
  },

  setupDropzone() {
    const dropzone = document.getElementById('reportDropzone');
    const fileInput = document.getElementById('reportFileInput');
    if (!dropzone || !fileInput) return;

    dropzone.addEventListener('click', () => fileInput.click());

    dropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropzone.classList.add('dragover');
    });

    dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));

    dropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropzone.classList.remove('dragover');
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        this.handleFile(e.dataTransfer.files[0]);
      }
    });

    fileInput.addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) {
        this.handleFile(e.target.files[0]);
      }
    });

    const btnRemove = document.getElementById('btnRemoveImage');
    if (btnRemove) {
      btnRemove.addEventListener('click', (e) => {
        e.stopPropagation();
        this.clearImage();
      });
    }
  },

  handleFile(file) {
    if (!file.type.startsWith('image/')) {
      App.showToast('Please select a valid image file (JPG, PNG, WEBP).', 'error');
      return;
    }

    this.selectedFile = file;
    const reader = new FileReader();
    reader.onload = (e) => {
      this.base64Data = e.target.result;
      this.showPreview(this.base64Data);
    };
    reader.readAsDataURL(file);
  },

  showPreview(src) {
    const dropzone = document.getElementById('reportDropzone');
    const previewWrapper = document.getElementById('imagePreviewWrapper');
    const previewImg = document.getElementById('imagePreviewImg');

    if (previewImg && previewWrapper && dropzone) {
      previewImg.src = src;
      previewWrapper.style.display = 'block';
      dropzone.style.display = 'none';
    }
  },

  clearImage() {
    this.selectedFile = null;
    this.base64Data = null;

    const fileInput = document.getElementById('reportFileInput');
    const dropzone = document.getElementById('reportDropzone');
    const previewWrapper = document.getElementById('imagePreviewWrapper');

    if (fileInput) fileInput.value = '';
    if (previewWrapper) previewWrapper.style.display = 'none';
    if (dropzone) dropzone.style.display = 'block';
  },

  setupCamera() {
    const btnCamera = document.getElementById('btnCameraUpload');
    if (btnCamera) {
      btnCamera.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        
        // Demo camera snapshot simulation with realistic disaster photos
        const samplePhotos = [
          'https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1527482797697-8795b05a13fe?auto=format&fit=crop&w=800&q=80'
        ];
        const randomPhoto = samplePhotos[Math.floor(Math.random() * samplePhotos.length)];
        this.base64Data = randomPhoto;
        this.showPreview(randomPhoto);
        App.showToast('Camera capture simulated successfully.', 'success');
      });
    }
  },

  setupFormSubmit() {
    const form = document.getElementById('formCitizenReport');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      if (!this.base64Data && !this.selectedFile) {
        App.showToast('Please upload or capture a disaster photo first.', 'error');
        return;
      }

      const disasterType = document.getElementById('reportDisasterType').value;
      const district = document.getElementById('reportDistrict').value;
      const state = document.getElementById('reportState').value;
      const location = document.getElementById('reportLocation').value;
      const description = document.getElementById('reportDescription').value;

      if (!disasterType || !district || !description) {
        App.showToast('Please complete all required fields.', 'error');
        return;
      }

      // Show step-by-step loading overlay
      this.showAILoadingAnimation(async () => {
        const formData = new FormData();
        if (this.selectedFile) {
          formData.append('imageFile', this.selectedFile);
        } else {
          formData.append('imageBase64', this.base64Data);
        }

        formData.append('disasterType', disasterType);
        formData.append('district', district);
        formData.append('state', state);
        formData.append('location', location || `${district}, ${state}`);
        formData.append('description', description);

        const res = await API.analyzeReport(formData);

        if (res && res.success) {
          App.state.lastAnalysisResult = {
            id: `INC-2026-${Math.floor(1000 + Math.random() * 9000)}`,
            timestamp: new Date().toISOString(),
            disasterType,
            district,
            state,
            location: location || `${district}, ${state}`,
            description,
            imageUrl: this.base64Data,
            aiAnalysis: res.analysis,
            source: res.source
          };

          App.showToast('Gemini Vision AI Analysis Completed!', 'success');
          App.navigateTo('analysis');
        } else {
          App.showToast(res.error || 'Failed to analyze disaster image.', 'error');
        }
      });
    });
  },

  showAILoadingAnimation(callback) {
    const overlay = document.getElementById('aiLoadingOverlay');
    const steps = [
      document.getElementById('step1'),
      document.getElementById('step2'),
      document.getElementById('step3'),
      document.getElementById('step4'),
      document.getElementById('step5')
    ];

    if (!overlay) {
      callback();
      return;
    }

    overlay.classList.add('active');

    // Reset step styles
    steps.forEach(s => {
      if (s) {
        s.className = 'ai-step-item';
        s.querySelector('i').className = 'fa-regular fa-circle';
      }
    });

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < steps.length) {
        const s = steps[currentStep];
        if (s) {
          s.classList.add('active');
          s.querySelector('i').className = 'fa-solid fa-spinner fa-spin';
        }
        if (currentStep > 0) {
          const prev = steps[currentStep - 1];
          if (prev) {
            prev.classList.remove('active');
            prev.classList.add('completed');
            prev.querySelector('i').className = 'fa-solid fa-circle-check';
          }
        }
        currentStep++;
      } else {
        clearInterval(interval);
        const last = steps[steps.length - 1];
        if (last) {
          last.classList.remove('active');
          last.classList.add('completed');
          last.querySelector('i').className = 'fa-solid fa-circle-check';
        }
        setTimeout(() => {
          overlay.classList.remove('active');
          callback();
        }, 400);
      }
    }, 550);
  }
};

document.addEventListener('DOMContentLoaded', () => {
  ReportView.init();
});

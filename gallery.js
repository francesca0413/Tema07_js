const modalOverlay = document.getElementById('modal-overlay');
const addPhotoBtn = document.getElementById('add-photo-btn');
const confirmAddBtn = document.getElementById('confirm-add-btn');
const cancelAddBtn = document.getElementById('cancel-add-btn');
const deletePhotoBtn = document.getElementById('delete-photo-btn');
const viewModeSelect = document.getElementById('view-mode-select');
const gallery = document.getElementById('gallery');

const inputFileName = document.getElementById('input-file-name');
const inputCreatedDate = document.getElementById('input-created-date');
const inputLocation = document.getElementById('input-location');
const inputFile = document.getElementById('input-file');

const previewImage = document.getElementById('preview-image');
const metaName = document.getElementById('meta-name');
const metaDate = document.getElementById('meta-date');
const metaLocation = document.getElementById('meta-location');

let photosMetadata = [];
let selectedPhotoId = null;

addPhotoBtn.addEventListener('click', () => {
  modalOverlay.classList.remove('hidden');
});

function closeModal() {
  modalOverlay.classList.add('hidden');
  document.getElementById('input-file-name').value = '';
  document.getElementById('input-created-date').value = '';
  document.getElementById('input-location').value = '';
  document.getElementById('input-file').value = '';
}
 
// Ex. 8
viewModeSelect.addEventListener('change', () => {
  gallery.className = 'view-' + viewModeSelect.value;
});

// Ex. 9
confirmAddBtn.addEventListener('click', () => {
  const fileName = inputFileName.value.trim();
  const file = inputFile.files[0];

  if (!fileName) {
  alert('File name is missing.');
  return;
}
  if (!file) {
  alert('No file selected.');
  return;
}

  const newPhoto = {
    id: Date.now(),
    fileName: fileName,
    filePath: URL.createObjectURL(file),
    createdDate: inputCreatedDate.value,
    location: inputLocation.value.trim()
  };

  photosMetadata.unshift(newPhoto);

  const item = document.createElement('div');
  item.className = 'photo-item';
  item.dataset.id = newPhoto.id;

  const thumb = document.createElement('div');
  thumb.className = 'photo-thumbnail';

  const img = document.createElement('img');
  img.src = newPhoto.filePath;
  img.alt = newPhoto.fileName;
  thumb.appendChild(img);

  const name = document.createElement('span');
  name.className = 'photo-name';
  name.textContent = newPhoto.fileName;

  item.append(thumb, name);
  gallery.prepend(item);

  closeModal();
});

// Ex. 10
function clearPreview() {
  previewImage.removeAttribute('src');
  previewImage.classList.add('hidden');
  metaName.textContent = '';
  metaDate.textContent = '';
  metaLocation.textContent = '';
}

gallery.addEventListener('click', (e) => {
  const item = e.target.closest('.photo-item');
  if (!item) return;

  const previous = gallery.querySelector('.photo-item.selected');
  if (previous) previous.classList.remove('selected');
  item.classList.add('selected');

  selectedPhotoId = Number(item.dataset.id);

  const photo = photosMetadata.find((p) => p.id === selectedPhotoId);
  if (!photo) return;

  previewImage.src = photo.filePath;
  previewImage.classList.remove('hidden');
  metaName.textContent = photo.fileName;
  metaDate.textContent = photo.createdDate;
  metaLocation.textContent = photo.location;
});

// Ex. 11
deletePhotoBtn.addEventListener('click', () => {
  if (selectedPhotoId === null) {
    alert('No photo selected.');
    return;
  }

  const index = photosMetadata.findIndex((p) => p.id === selectedPhotoId);
  if (index !== -1) {
    URL.revokeObjectURL(photosMetadata[index].filePath);
    photosMetadata.splice(index, 1);
  }

  const item = gallery.querySelector(`.photo-item[data-id="${selectedPhotoId}"]`);
  if (item) item.remove();

  selectedPhotoId = null;
  clearPreview();
});

clearPreview();
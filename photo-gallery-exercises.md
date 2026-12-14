## Part 1: Progressive CSS Exercises (Flexbox Only)

Create `styles.css` and link it in `index.html`. Use **Flexbox** for all page, panel, and item layouts (avoid CSS Grid or float layouts).

1. **App Shell & Toolbar Styling**
* Reset default margins on `body` and apply `box-sizing: border-box` to all elements.
* Make `#app` a vertical Flexbox container (`display: flex; flex-direction: column;`) with `height: 100vh` so the workspace fills the screen.
* Turn `#toolbar` into a horizontal Flexbox container with vertically centered items and spacing between controls.
* Give `#toolbar` a fixed height (e.g., `56px`), horizontal padding, a subtle light background color, and a thin `1px solid` bottom border.
* Size the buttons and `<select>` dropdown consistently inside the toolbar using padding, font size, and height so they align cleanly.


2. **Full-Screen Modal & Diffused Shadow**
* Style `#modal-overlay` to cover the entire viewport using `position: absolute; top: 0; left: 0; width: 100%; height: 100%;`.
* Use Flexbox on `#modal-overlay` (`justify-content: center; align-items: center;`) to center `#modal-dialog` on the screen, and give the overlay a semi-transparent backdrop (or temporarily keep it visible while styling).
* Give `#modal-dialog` a solid background color, padding, rounded corners, and a **large diffused shadow** (for example, a `box-shadow` with a large blur radius like `0 20px 60px rgba(0, 0, 0, 0.25)`).
* Arrange the `.form-field` inputs in a vertical Flexbox stack and `#modal-actions` in a horizontal Flexbox row at the bottom.
* Once finished styling the modal, add a `.hidden` utility class (`display: none;`) and apply it to `#modal-overlay` in your HTML so you can clearly see the gallery workspace behind it for the next exercises.


3. **Workspace Split & Right Side Panel Sizing**
* Turn `#workspace` into a horizontal Flexbox container (`display: flex; flex: 1; overflow: hidden;`) so the gallery sits on the left and `#preview-panel` appears on the right.
* Set `#gallery` to `flex: 1` so it takes up the remaining available space.
* Size `#preview-panel` to **`width: 33%`** with a **`min-width: 240px`**.
* Add a distinct background color and a thin `1px solid` **left border** to `#preview-panel`.


4. **Side Panel Content Layout**
* Make `#preview-panel` a vertical Flexbox container with padding and a gap between the preview image area and the metadata list.
* Place `#preview-image-container` at the top, using Flexbox to center `#preview-image`, and constrain the image (`max-width: 100%; max-height: 240px; object-fit: contain;`).
* Style `#preview-metadata` as a vertical Flexbox stack. Style each `.metadata-pair` using Flexbox (either stacked vertically or side-by-side with `justify-content: space-between`) so the `.metadata-title` (bold) and `.metadata-value` read clearly as key-value pairs.


5. **Gallery View Modes (List, Small, and Large Previews)**
* Make `.photo-item` a vertical Flexbox container (`align-items: center`) with `.photo-thumbnail` on top and `.photo-name` underneath, separated by an internal gap.
* **Small Thumbnails (`.view-small`)**: Set `#gallery.view-small` to `display: flex; flex-wrap: wrap; align-content: flex-start;` with both horizontal and vertical `gap` (e.g., `gap: 16px;`). Size `.photo-thumbnail` to around `100px × 100px` and make the `<img>` fit cleanly inside.
* **Large Thumbnails (`.view-large`)**: Keep the horizontal and vertical `gap` (e.g., `gap: 24px;`) and increase `.photo-thumbnail` to around `200px × 200px`.
* **List Mode (`.view-list`)**: Hide `.photo-thumbnail` (`display: none;`) so only `.photo-name` is visible. Set `.photo-item` to **`min-width: 200px`** (`align-items: flex-start`). Configure `#gallery.view-list` with `flex-direction: column; flex-wrap: wrap; align-content: flex-start;` so items stack top-to-bottom and automatically wrap into multiple columns if they fit within the gallery height.
* Test all three layouts manually by changing `#gallery`'s class in HTML between `view-list`, `view-small`, and `view-large`.


6. **Selected Photo State**
* Style `.photo-item` with `cursor: pointer`, subtle padding, and a transparent `1px solid` border (to prevent layout shift when selected).
* Style `.photo-item.selected` with a highlighted background color and a thin `1px solid` accent border so the active selection stands out in all three view modes.



---

## Part 2: Progressive JavaScript Exercises

Create `app.js` and link it right before `</body>`. Remove the two static `.photo-item` elements from `#gallery` in `index.html` once you reach Exercise 9 so JavaScript controls the gallery completely.

7. **Show and Hide the Add Photo Modal**
* Select `#modal-overlay`, `#add-photo-btn`, `#confirm-add-btn`, and `#cancel-add-btn` using `document.getElementById`.
* Add a click event listener to `#add-photo-btn` that removes the `.hidden` class from `#modal-overlay`.
* Write a helper function `closeModal()` that adds `.hidden` back to `#modal-overlay` and clears the values of all four modal `<input>` fields.
* Attach `closeModal` to `#cancel-add-btn` (and temporarily to `#confirm-add-btn` until Exercise 9).


8. **Switch View Modes & Initialize the Global Metadata Array**
* Attach a `change` event listener to `#view-mode-select` that updates `#gallery`'s class (`view-list`, `view-small`, or `view-large`) based on the dropdown's current value.
* Declare a global array variable named `photosMetadata = []` to store photo objects. Each object should follow this structure:
```javascript
{
  id: Date.now(), // unique identifier to link DOM elements with array entries
  fileName: "mountain-sunrise.jpg",
  filePath: "https://via.placeholder.com/300",
  createdDate: "2026-05-14",
  location: "Carpathian Mountains"
}

```


* Also declare a global variable `selectedPhotoId = null` to track which photo is currently active.


9. **Add a Photo to the Metadata Array and DOM**
* When `#confirm-add-btn` is clicked, read the values from `#input-file-name`, `#input-created-date`, `#input-location`, and `#input-file.files[0]`. Validate that at least a file name and file were provided.
* Generate a usable local path for the selected image file using `URL.createObjectURL(file)`.
* Create a new photo metadata object and insert it at the **beginning** of `photosMetadata` using `.unshift()`.
* Create the `.photo-item` HTML structure dynamically (`document.createElement`), store the photo's `id` in a `data-id` attribute (`element.dataset.id = newPhoto.id`), and insert it at the **beginning** of `#gallery` using `.prepend()`.
* Call `closeModal()` after inserting the photo.


10. **Select a Photo & Update the Preview Side Panel**
* Attach a click listener to each `.photo-item` (or use event delegation on `#gallery`).
* When a photo item is clicked:
1. Remove `.selected` from any previously selected `.photo-item` and add `.selected` to the clicked element.
2. Update `selectedPhotoId` to match the clicked element's `data-id`.
3. Find the matching object in `photosMetadata` using `.find()`.
4. Populate `#preview-image.src`, `#meta-name`, `#meta-date`, and `#meta-location` with that entry's data.


* Bonus polish: Hide or show an empty state in `#preview-panel` whenever `selectedPhotoId` is `null`.


11. **Delete the Selected Photo from DOM and Metadata Array**
* Attach a click event listener to `#delete-photo-btn`.
* If `selectedPhotoId` is `null`, do nothing (or alert the user that no photo is selected).
* Find the index of the photo with `selectedPhotoId` in `photosMetadata` using `.findIndex()` and remove that entry from the array using `.splice(index, 1)`.
* Find the corresponding `.photo-item[data-id="..."]` element in `#gallery` and remove it from the page using `.remove()`.
* Reset `selectedPhotoId = null` and clear the preview image and metadata text inside `#preview-panel`.
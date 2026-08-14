# Image Dimensionality Reduction for Neural Networks

Project developed at Machine Learning Specialist Training Bootcamp, under the guidance of specialist [Diego Renan](https://github.com/diegobrunoDIO "Diego Renan").
Following the binarization algorithm, implement the process in Python to convert a color image into grayscale (0 to 255) and into a binarized (0 and 255) black-and-white image.
The original image allows you to visualize both expected outcomes.

- **Original**:

<img width="199" height="199" alt="input" src="https://github.com/user-attachments/assets/672662f6-96fc-4367-a927-410478efdf2f" />

- **Grayscale**:

<img width="199" height="199" alt="output_grayscale" src="https://github.com/user-attachments/assets/58d54d44-c81c-4c8b-869d-38124b3f6d79" />

- **Binarized**:

<img width="199" height="199" alt="output_binary" src="https://github.com/user-attachments/assets/39a73ae1-bcd1-406a-a240-78f759a0d818" />

## Technologies Used

- **Python**: Use a small [OpenCV](https://opencv.org/) script to read an image, convert it to grayscale, apply optional blurring, and perform adaptive or Otsu binarization; it generates grayscale and binary PNG files for further processing.
- **HTML**: main page (semantic structure, accessible controls).
- **CSS**: responsive, dark-first styling and light mode.
- **JavaScript**: client-side logic: image loading, grayscale conversion, adaptive/Otsu binarization, downloads, theme & language persistence.

## Features

- **Dark-first** UI with toggle (moon/sun icons). Preference saved in `localStorage`.
- **Multilanguage** UI: English (en-US), Portuguese (pt-BR), Spanish (es-ES). Language saved in `localStorage`.
- **Backend**: run the Python script to preprocess images before training (e.g., `python preprocess.py --input images/ --out processed/ --method adaptive --block 199 --C 5`), producing grayscale and binary PNGs ready for dimensionality reduction and model input.
- **Accessibility**: semantic elements, ARIA labels, keyboard-friendly controls, `aria-live` status updates.
- **Responsiveness**: layout adapts to desktop/tablet/mobile.
- **Two binarization methods**:
  - Adaptive Gaussian (local thresholding with block size and C)
  - Otsu (global thresholding)
- **Download** processed images as PNG.

## Usage

1. Open `index.html` in a modern browser (Chrome, Edge, Firefox, Safari).
2. Choose an image using **Choose an image** or click **Use sample image**.
3. Select method and parameters:
   - **Adaptive**: set odd `block size` (e.g., 11, 31, 99, 199) and `C` (e.g., 0–10).
   - **Otsu**: global automatic threshold.
4. Click **Process** to generate Grayscale and Binary canvases.
5. Use **Download Grayscale** / **Download Binary** to save results.

## Notes & tips

- For images with uneven lighting, **Adaptive** usually performs better.
- For images with a clear bimodal histogram, **Otsu** is fast and effective.
- The demo uses a small Gaussian blur and integral-image approach for adaptive thresholding to keep performance reasonable in the browser.
- If you want to integrate with your Python dimensionality reduction pipeline, you can export the processed images and feed them into your training scripts.

<img width="866" height="551" alt="Image_Grayscale_ _Binary" src="https://github.com/user-attachments/assets/e62ab7d8-2a30-4444-85ee-6dec8299f985" />

[LICENSE](/LICENSE)

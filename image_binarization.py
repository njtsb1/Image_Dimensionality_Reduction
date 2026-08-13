import cv2
import argparse
import sys

def parse_args():
    parser = argparse.ArgumentParser(description="Convert image to grayscale and binary")
    parser.add_argument("--input", "-i", required=True, help="Path to input image")
    parser.add_argument("--method", "-m", choices=["adaptive", "otsu"], default="adaptive",
                        help="Binarization method: adaptive (adaptive threshold) or otsu")
    parser.add_argument("--block", "-b", type=int, default=199,
                        help="blockSize for adaptive (odd > 1). Ignored for Otsu")
    parser.add_argument("--C", "-c", type=int, default=5,
                        help="Constant C subtracted in adaptiveThreshold. Ignored for Otsu")
    parser.add_argument("--gap", type=int, default=10, help="Space in px between windows")
    return parser.parse_args()

def load_image(path):
    image = cv2.imread(path)
    if image is None:
        print(f"Error: could not read image '{path}'. Check the path.")
        sys.exit(1)
    return image

def to_grayscale(image):
    return cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)

def binarize_adaptive(gray, block_size=199, C=5):
    # Ensure block_size is odd and > 1
    if block_size % 2 == 0:
        block_size += 1
    if block_size <= 1:
        block_size = 3
    blurred = cv2.GaussianBlur(gray, (5, 5), 0)
    return cv2.adaptiveThreshold(blurred, 255, cv2.ADAPTIVE_THRESH_GAUSSIAN_C,
                                 cv2.THRESH_BINARY, block_size, C)

def binarize_otsu(gray):
    blurred = cv2.GaussianBlur(gray, (5, 5), 0)
    _, binary = cv2.threshold(blurred, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)
    return binary

def show_separate_windows(original, gray, binary, gap=10, base_x=50, base_y=50):
    cv2.namedWindow('Original', cv2.WINDOW_NORMAL)
    cv2.namedWindow('Grayscale', cv2.WINDOW_NORMAL)
    cv2.namedWindow('Binary', cv2.WINDOW_NORMAL)

    cv2.imshow('Original', original)
    cv2.imshow('Grayscale', gray)
    cv2.imshow('Binary', binary)

    h, w = original.shape[:2]
    cv2.moveWindow('Original', base_x, base_y)
    cv2.moveWindow('Grayscale', base_x + w + gap, base_y)
    cv2.moveWindow('Binary', base_x + 2 * (w + gap), base_y)

def main():
    args = parse_args()
    img = load_image(args.input)
    gray = to_grayscale(img)

    if args.method == "adaptive":
        binary = binarize_adaptive(gray, block_size=args.block, C=args.C)
    else:
        binary = binarize_otsu(gray)

    # Save results
    saved_gray = cv2.imwrite('output_grayscale.png', gray)
    saved_binary = cv2.imwrite('output_binary.png', binary)
    if saved_gray:
        print("Saved 'output_grayscale.png'.")
    else:
        print("Failed to save 'output_grayscale.png'.")
    if saved_binary:
        print("Saved 'output_binary.png'.")
    else:
        print("Failed to save 'output_binary.png'.")

    # Show separate windows side by side
    show_separate_windows(img, gray, binary, gap=args.gap)
    cv2.waitKey(0)
    cv2.destroyAllWindows()

if __name__ == "__main__":
    main()

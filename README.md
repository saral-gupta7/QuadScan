# QuadScan

QuadScan is a full-stack computer vision system for real-time document detection and scanning using live webcam input.
It combines a FastAPI-based OpenCV backend with a web frontend to produce clean, scanner-like outputs from raw images.

---

## Features (v0)

- Real-time document detection from webcam frames
- OpenCV-based edge detection and quadrilateral extraction
- Perspective-corrected document scanning
- Performance-aware processing pipeline for low-latency scans

---

## Tech Stack

### Backend

- FastAPI – API layer
- OpenCV – Computer vision pipeline
- Python – Core backend logic
- PIL / NumPy – Image decoding and processing
- uv – Dependency management

### Frontend (coming soon)

- Next.js – Web interface
- Web APIs – Webcam capture

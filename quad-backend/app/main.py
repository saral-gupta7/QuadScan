from fastapi import FastAPI, UploadFile, File
from app.services.image_loader import read_image_from_bytes

app = FastAPI()


@app.get("/")
def health_check():
    return {"status": "ok"}


@app.post("/files")
async def create_upload_file(file: UploadFile = File(...)):
    image_bytes = await file.read()
    pil_image = read_image_from_bytes(image_bytes)
    return {
        "filename_bytes": file.filename,
        "image_format": pil_image.format,
        "width": pil_image.width,
        "height": pil_image.height,
    }

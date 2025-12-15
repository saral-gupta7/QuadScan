import io
from PIL import Image


def read_image_from_bytes(data: bytes) -> Image.Image:
    image = Image.open(io.BytesIO(data))
    return image

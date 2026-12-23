const MAX_SIZE = 1800;

export const shrinkImage = async (file) => {
  try {
    const image = await createImageBitmap(file);
    const scale = MAX_SIZE / Math.max(image.width, image.height);

    if (scale >= 1) {
      return file;
    }

    const canvas = document.createElement("canvas");
    canvas.width = Math.round(image.width * scale);
    canvas.height = Math.round(image.height * scale);

    const context = canvas.getContext("2d");
    context.imageSmoothingQuality = "high";
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);

    const smallFile = await new Promise((resolve) =>
      canvas.toBlob(resolve, "image/jpeg", 0.9),
    );

    return smallFile ?? file;
  } catch {
    return file;
  }
};

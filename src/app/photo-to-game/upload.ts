"use server";

export async function uploadToS3Action(arrayBuffer: ArrayBuffer, imageType: string, htmlContent: string) {
  const formData = new FormData();
  
  // Convert the ArrayBuffer back to a Blob for the backend request
  const imageBlob = new Blob([arrayBuffer], { type: imageType });
  const htmlBlob = new Blob([htmlContent], { type: 'text/html' });

  // Use the exact form keys and filenames from your curl
  formData.append("files", imageBlob, "image.jpg");
  formData.append("files", htmlBlob, "index.html");
  formData.append("path", "photo-to-game");

  try {
    const response = await fetch('https://backend.pikoo.ai/upload-to-s3/', {
      method: 'POST',
      headers: {
        'X-Auth-Password': '#Pikoo@1919',
      },
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      return { error: data.message || "Upload failed at S3" };
    }

    return data; // Success response
  } catch (err: any) {
    return { error: err.message || "Internal Server Error during upload" };
  }
}
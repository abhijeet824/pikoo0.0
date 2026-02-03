"use server";

export async function uploadToS3Action(arrayBuffer: ArrayBuffer, imageType: string, htmlContent: string) {
  const formData = new FormData();
  
  const imageBlob = new Blob([arrayBuffer], { type: imageType });
  const htmlBlob = new Blob([htmlContent], { type: 'text/html' });

  // Use the exact filenames the index.html expects (image.jpg and index.html)
  formData.append("files", imageBlob, "image.jpg");
  formData.append("files", htmlBlob, "index.html");
  
  // Custom path for your valentine projects
  formData.append("path", "valentine-cards");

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

    return data;
  } catch (err: any) {
    return { error: err.message || "Internal Server Error during upload" };
  }
}
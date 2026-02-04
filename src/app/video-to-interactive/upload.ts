"use server";

export async function uploadToS3Action(configBuffer: ArrayBuffer, configType: string, htmlContent: string) {
  const formData = new FormData();
  
  const configBlob = new Blob([configBuffer], { type: configType });
  const htmlBlob = new Blob([htmlContent], { type: 'text/html' });

  // Sending both as JSON and HTML
  // Key: "files" matches your backend requirement
  formData.append("files", configBlob, "config.json"); 
  formData.append("files", htmlBlob, "index.html");
  formData.append("path", "transcript-quiz");

  try {
    const response = await fetch('https://backend.pikoo.ai/upload-to-s3/', {
      method: 'POST',
      headers: {
        'X-Auth-Password': '#Pikoo@1919',
      },
      body: formData,
    });

    const data = await response.json();
    if (!response.ok) return { error: data.message || "S3 Upload failed" };

    return data;
  } catch (err: any) {
    return { error: err.message || "Server Error during upload" };
  }
}
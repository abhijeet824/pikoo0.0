"use server";

export async function getPikooFile(uuid: string, filePath: string) {

  

  const response = await fetch("https://backend.pikoo.ai/download-from-s3/", {
    method: "POST",
    headers: {
      "X-Auth-Password": "#Pikoo@1919",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      uuid: uuid,
      file_path: filePath,
    }),
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch ${filePath}: ${response.status}`);
  }

  return await response.text();
}

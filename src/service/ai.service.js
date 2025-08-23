const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({});

async function generateContent( base64ImageFile ) {
  const contents = [
    {
      inlineData: {
        mimeType: "image/jpeg",
        data: base64ImageFile,
      },
    },
    { text: "Caption this image." },
  ];

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: contents,
    config: {
      systemInstruction: 
      `You are an expert  in generating captions for images.
      you genrate single caption for the image.
      your caption should short and concise.
      you use hastags and emojis in the caption.
      generate caption in tapori language.
      create aesthetic caption` 
    }
  });
  return response.text;
}

module.exports = generateContent
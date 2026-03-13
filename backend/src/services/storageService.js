const ImageKit = require("imagekit");

const imagekit = new ImageKit({
    publicKey: process.env.IMAGE_PUBLIC_KEY,
    privateKey: process.env.IMAGE_PRIVATE_KEY,
    urlEndpoint: process.env.IMAGE_URL_ENDPOINT
});

const uploadFile = async (fileBuffer, fileName) => {

    const base64File = fileBuffer.toString("base64");

    const result = await imagekit.upload({
        file: base64File,   // REQUIRED
        fileName: fileName
    });

    return result;
}

module.exports ={
  uploadFile
}
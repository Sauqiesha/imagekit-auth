import ImageKit from "imagekit";

const imagekit = new ImageKit({
  publicKey: "public_bqyjN6gv7Z67EcTl3uEd9Jk+cM8=",
  privateKey: process.env.PRIVATE_KEY,
  urlEndpoint: "https://ik.imagekit.io/webuptkota"
});

export default function handler(req, res) {
  const result = imagekit.getAuthenticationParameters();
  res.status(200).json(result);
}

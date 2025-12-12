export default function handler(req, res) {
  res.status(200).json({
    ok: true,
    message: "API serverless function is running on Vercel"
  });
};

export const verifyTurnstile = async (req, res, next) => {
  try {
    const { turnstileToken } = req.body;

    if (!turnstileToken) {
      return res.status(400).json({ message: "Captcha verification required" });
    }

    const formData = new URLSearchParams();
    formData.append("secret", process.env.TURNSTILE_SECRET_KEY);
    formData.append("response", turnstileToken);

    const result = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: formData,
    });

    const data = await result.json();

    if (!data.success) {
      return res.status(400).json({ message: "Captcha verification failed" });
    }

    next();
  } catch (error) {
    return res.status(500).json({ message: "Captcha verification error" });
  }
};
export const validateContact = (req, res, next) => {
  const { name, email, phone, message } = req.body;

  if (!name || !email || !phone || !message) {
    return res.status(400).json({
      message: "Name, email, phone, and message are required",
    });
  }

  if (name.length > 80) {
    return res.status(400).json({ message: "Name is too long" });
  }

  if (email.length > 120) {
    return res.status(400).json({ message: "Email is too long" });
  }

  if (phone.length > 20) {
    return res.status(400).json({ message: "Phone number is too long" });
  }

  if (message.length > 1000) {
    return res.status(400).json({ message: "Message is too long" });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    return res.status(400).json({
      message: "Invalid email format",
    });
  }

  next();
};
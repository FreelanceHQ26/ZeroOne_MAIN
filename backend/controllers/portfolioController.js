import Portfolio from "../models/portfolioModel.js";

export const createPortfolio = async (req, res) => {
  try {
    const newPortfolio = new Portfolio(req.body);
    await newPortfolio.save();

    res.status(201).json({
      message: "Portfolio item saved"
    });
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};

export const getPortfolio = async (req, res) => {
  try {
    const projects = await Portfolio.find().sort({ createdAt: -1 });

    res.status(200).json(projects);
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};

export const deletePortfolio = async (req, res) => {
  try {
    await Portfolio.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Portfolio item deleted"
    });
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};
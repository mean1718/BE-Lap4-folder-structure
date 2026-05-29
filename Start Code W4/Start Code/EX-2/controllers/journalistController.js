import * as model from "../models/data.js";

export const getJournalists = (req, res) => {
  res.json(model.getAllJournalists());
};

export const getJournalist = (req, res) => {
  const id = parseInt(req.params.id);
  const journalist = model.getJournalistById(id);
  if (!journalist)
    return res.status(404).json({ error: "Journalist not found" });
  res.json(journalist);
};

export const createJournalist = (req, res) => {
  const { name, email } = req.body;
  if (!name || !email)
    return res.status(400).json({ error: "Name and email required" });
  const newJournalist = model.createJournalist(name, email);
  res.status(201).json(newJournalist);
};

export const updateJournalist = (req, res) => {
  const id = parseInt(req.params.id);
  const { name, email } = req.body;
  const updated = model.updateJournalist(id, name, email);
  if (!updated) return res.status(404).json({ error: "Journalist not found" });
  res.json(updated);
};

export const deleteJournalist = (req, res) => {
  const id = parseInt(req.params.id);
  const deleted = model.deleteJournalist(id);
  if (!deleted) return res.status(404).json({ error: "Journalist not found" });
  res.status(204).send();
};

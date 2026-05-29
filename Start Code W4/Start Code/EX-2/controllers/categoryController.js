import * as model from "../models/data.js";

export const getCategories = (req, res) => {
  res.json(model.getAllCategories());
};

export const getCategory = (req, res) => {
  const id = parseInt(req.params.id);
  const category = model.getCategoryById(id);
  if (!category) return res.status(404).json({ error: "Category not found" });
  res.json(category);
};

export const createCategory = (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ error: "Name required" });
  const newCategory = model.createCategory(name);
  res.status(201).json(newCategory);
};

export const updateCategory = (req, res) => {
  const id = parseInt(req.params.id);
  const { name } = req.body;
  const updated = model.updateCategory(id, name);
  if (!updated) return res.status(404).json({ error: "Category not found" });
  res.json(updated);
};

export const deleteCategory = (req, res) => {
  const id = parseInt(req.params.id);
  const deleted = model.deleteCategory(id);
  if (!deleted) return res.status(404).json({ error: "Category not found" });
  res.status(204).send();
};

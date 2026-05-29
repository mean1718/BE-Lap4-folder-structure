import * as model from "../models/data.js";

export const getArticles = (req, res) => {
  res.json(model.getAllArticles());
};

export const getArticle = (req, res) => {
  const id = parseInt(req.params.id);
  const article = model.getArticleById(id);
  if (!article) return res.status(404).json({ error: "Article not found" });
  res.json(article);
};

export const createArticle = (req, res) => {
  const { title, content, journalistId, categoryId } = req.body;
  if (!title || !content || !journalistId || !categoryId) {
    return res
      .status(400)
      .json({ error: "title, content, journalistId, categoryId required" });
  }
  const journalist = model.getJournalistById(journalistId);
  const category = model.getCategoryById(categoryId);
  if (!journalist)
    return res.status(400).json({ error: "Journalist not found" });
  if (!category) return res.status(400).json({ error: "Category not found" });

  const newArticle = model.createArticle(
    title,
    content,
    journalistId,
    categoryId,
  );
  res.status(201).json(newArticle);
};

export const updateArticle = (req, res) => {
  const id = parseInt(req.params.id);
  const { title, content, journalistId, categoryId } = req.body;
  const updated = model.updateArticle(
    id,
    title,
    content,
    journalistId,
    categoryId,
  );
  if (!updated) return res.status(404).json({ error: "Article not found" });
  res.json(updated);
};

export const deleteArticle = (req, res) => {
  const id = parseInt(req.params.id);
  const deleted = model.deleteArticle(id);
  if (!deleted) return res.status(404).json({ error: "Article not found" });
  res.status(204).send();
};

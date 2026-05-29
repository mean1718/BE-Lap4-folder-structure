// data.js

const journalists = [
  { id: 1, name: "Alice Johnson", email: "alice.johnson@newsco.com" },
  { id: 2, name: "Bob Martinez", email: "bob.martinez@newsco.com" },
  { id: 3, name: "Clara Lee", email: "clara.lee@newsco.com" },
];

const categories = [
  { id: 1, name: "Politics" },
  { id: 2, name: "Technology" },
  { id: 3, name: "Sports" },
];

const articles = [
  {
    id: 1,
    title: "Election Results 2025",
    content: "The final results of the 2025 elections are out...",
    journalistId: 1,
    categoryId: 1,
  },
  {
    id: 2,
    title: "New Smartphone Breakthrough",
    content: "A revolutionary phone with foldable glass has been released...",
    journalistId: 2,
    categoryId: 2,
  },
  {
    id: 3,
    title: "Champions League Highlights",
    content: "Here's what you missed in last night's Champions League game...",
    journalistId: 3,
    categoryId: 3,
  },
  {
    id: 4,
    title: "Tech Giants Face Congress",
    content: "Major tech CEOs testify on regulation and privacy...",
    journalistId: 1,
    categoryId: 2,
  },
  {
    id: 5,
    title: "Olympics 2028: Cities Shortlisted",
    content: "These are the cities that made the final cut...",
    journalistId: 3,
    categoryId: 3,
  },
];

// export {
//     articles,
//     journalists,
//     categories
// };

// -------------------- Journalist helpers --------------------
export const getAllJournalists = () => journalists;
export const getJournalistById = (id) => journalists.find((j) => j.id === id);
export const createJournalist = (name, email) => {
  const newJournalist = { id: journalists.length + 1, name, email };
  journalists.push(newJournalist);
  return newJournalist;
};
export const updateJournalist = (id, name, email) => {
  const journalist = getJournalistById(id);
  if (!journalist) return null;
  if (name !== undefined) journalist.name = name;
  if (email !== undefined) journalist.email = email;
  return journalist;
};
export const deleteJournalist = (id) => {
  const index = journalists.findIndex((j) => j.id === id);
  if (index === -1) return false;
  journalists.splice(index, 1);
  return true;
};

// -------------------- Category helpers --------------------
export const getAllCategories = () => categories;
export const getCategoryById = (id) => categories.find((c) => c.id === id);
export const createCategory = (name) => {
  const newCategory = { id: categories.length + 1, name };
  categories.push(newCategory);
  return newCategory;
};
export const updateCategory = (id, name) => {
  const category = getCategoryById(id);
  if (!category) return null;
  if (name !== undefined) category.name = name;
  return category;
};
export const deleteCategory = (id) => {
  const index = categories.findIndex((c) => c.id === id);
  if (index === -1) return false;
  categories.splice(index, 1);
  return true;
};

// -------------------- Article helpers --------------------
export const getAllArticles = () => articles;
export const getArticleById = (id) => articles.find((a) => a.id === id);
export const createArticle = (title, content, journalistId, categoryId) => {
  const newArticle = {
    id: articles.length + 1,
    title,
    content,
    journalistId,
    categoryId,
  };
  articles.push(newArticle);
  return newArticle;
};
export const updateArticle = (id, title, content, journalistId, categoryId) => {
  const article = getArticleById(id);
  if (!article) return null;
  if (title !== undefined) article.title = title;
  if (content !== undefined) article.content = content;
  if (journalistId !== undefined) article.journalistId = journalistId;
  if (categoryId !== undefined) article.categoryId = categoryId;
  return article;
};
export const deleteArticle = (id) => {
  const index = articles.findIndex((a) => a.id === id);
  if (index === -1) return false;
  articles.splice(index, 1);
  return true;
};

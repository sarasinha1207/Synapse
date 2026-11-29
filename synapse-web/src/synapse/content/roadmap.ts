/**
 * Home page "Roadmap": the club's two-month learning path, drawn as a winding path of numbered stops.
 * Stops 3 to 12 are Modules 1 to 10 of "STC X Synapse AIMLDL Club - 2-Month Roadmap"; the two stops before them
 * cover the maths and Python those modules assume.
 */
export interface RoadmapStep {
  title: string;
  /** Short line under the title (the PDF's domain line). */
  subtitle: string;
  topics: string[];
}

const steps: RoadmapStep[] = [
  {
    title: "Maths for machine learning",
    subtitle: "Foundations",
    topics: [
      "Vectors & matrices",
      "Eigenvalues & eigenvectors",
      "Derivatives & the chain rule",
      "Gradients",
      "Probability & Bayes' theorem",
      "Mean, variance & distributions",
    ],
  },
  {
    title: "Python & ML basics",
    subtitle: "Programming & core ML",
    topics: [
      "Python, NumPy & Pandas",
      "Data cleaning & EDA",
      "Train / test split",
      "Gradient descent",
      "Linear & logistic regression",
      "k-NN & decision trees",
    ],
  },
  {
    title: "Advanced regression & regularization",
    subtitle: "Supervised learning extensions",
    topics: ["Polynomial regression", "Ridge (L2)", "Lasso (L1)", "ElasticNet", "Bias–variance tradeoff"],
  },
  {
    title: "Advanced classification",
    subtitle: "Non-linear & probabilistic classifiers",
    topics: ["SVMs & kernels", "Random forests", "Naive Bayes (Gaussian, Multinomial)"],
  },
  {
    title: "Unsupervised learning & clustering",
    subtitle: "Pattern discovery & partitioning",
    topics: ["K-Means", "Hierarchical clustering (dendrograms)", "DBSCAN"],
  },
  {
    title: "Dimensionality reduction",
    subtitle: "High-dimensional projection",
    topics: ["PCA via Lagrangian optimization", "PCA via SVD", "t-SNE", "UMAP"],
  },
  {
    title: "Evaluation metrics",
    subtitle: "Model validation & diagnostics",
    topics: ["MSE, RMSE, MAE", "R² & adjusted R²", "Accuracy, precision, recall, F1", "ROC-AUC"],
  },
  {
    title: "Ensemble methods & boosting",
    subtitle: "High-performance ensembling",
    topics: ["Bagging", "Gradient boosting", "XGBoost, LightGBM, CatBoost", "Stacking & blending"],
  },
  {
    title: "Hyperparameter tuning & model selection",
    subtitle: "Tuning strategies",
    topics: ["Grid & random search", "Bayesian optimization", "Stratified & k-fold cross-validation"],
  },
  {
    title: "Model serialization & APIs",
    subtitle: "Production readiness",
    topics: ["Saving models (Joblib, Pickle)", "REST APIs with Flask", "Async APIs with FastAPI"],
  },
  {
    title: "Cloud deployment & hosting",
    subtitle: "Cloud infrastructure & serving",
    topics: ["AWS (EC2, Lambda)", "Azure App Service", "Heroku containers"],
  },
  {
    title: "Deep learning & neural networks",
    subtitle: "Neural foundations",
    topics: ["Feed-forward networks (MLP)", "Backpropagation & activations", "CNNs for image recognition"],
  },
];

export const roadmap = {
  eyebrow: "Roadmap",
  before: "Your learning ",
  accent: "roadmap",
  description: "From the maths behind machine learning to deploying models and training neural networks, one stop at a time.",
  steps,
};

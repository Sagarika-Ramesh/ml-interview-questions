// Parameter glossary: hover (or tap) a parameter name to see what it means, with an example.
window.PARAM_TIPS = {
  alpha: ["Strength of the regularisation penalty in Ridge, Lasso and ElasticNet. Higher alpha pushes the weights harder towards zero, so the model gets simpler.", "Ridge(alpha=1000) barely bends: validation mean squared error (MSE) 24.5. Ridge(alpha=1) follows the curve: validation MSE 2.3. Lower is better, so lower alpha to fix underfitting."],
  C: ["Inverse of the regularisation strength in LogisticRegression and SVMs (roughly 1 / alpha). Higher C means a weaker penalty, so the model fits the training data more closely.", "Breast cancer data: C=0.001 gives a validation accuracy of 0.891, C=1 gives a validation accuracy of 0.981 (higher is better). Raise it to fix underfitting, lower it to fix overfitting."],
  ccp_alpha: ["Cost-complexity pruning for decision trees: a branch is cut unless it lowers the error by at least this much.", "ccp_alpha=0.01 prunes away branches that only fit noise; the default 0 means no pruning."],
  max_depth: ["The most splits allowed from the root of a tree down to a leaf.", "max_depth=1 is a single split and underfits; max_depth=None keeps splitting until leaves are pure and can overfit."],
  min_samples_leaf: ["The fewest training rows a leaf of a tree may hold.", "min_samples_leaf=20 stops leaves built for one or two rows; lower it to let the tree capture finer patterns."],
  min_child_samples: ["LightGBM's minimum number of rows in a leaf.", "min_child_samples=50 forces bigger, smoother leaves; the default is 20."],
  num_leaves: ["The most leaves one LightGBM tree may have: its main complexity setting.", "Default num_leaves=31; raise it to 63 or 127 for a more expressive model, lower it to rein in overfitting."],
  n_estimators: ["How many trees a forest builds, or how many rounds boosting runs.", "n_estimators=300 trees in a random forest; in boosting, set it high (e.g. 5000) and let early stopping pick the number."],
  max_features: ["How many features a random-forest split may look at.", "\"sqrt\" with 100 features means 10 per split; fewer features per split gives more varied trees."],
  max_samples: ["The share of rows each bagged model is trained on.", "max_samples=0.8: every model sees a different random 80% of the rows."],
  learning_rate: ["How big each update step is: the shrinkage per boosting tree, or the optimiser's step size in a neural network.", "learning_rate=0.05 with more trees is a safe default; a tiny rate with too few rounds underfits."],
  reg_lambda: ["L2 penalty on leaf values in LightGBM and XGBoost.", "reg_lambda=1.0 smooths the predictions; 0 switches it off. Lower it if the model underfits."],
  reg_alpha: ["L1 penalty on leaf values in LightGBM and XGBoost.", "reg_alpha=0.5 pushes small leaf values to exactly zero."],
  subsample: ["The share of rows sampled for each boosting tree.", "subsample=0.8 trains each tree on a random 80% of the rows, which adds randomness and reduces overfitting."],
  colsample_bytree: ["The share of features sampled for each tree.", "colsample_bytree=0.8: each tree sees a random 80% of the columns."],
  weight_decay: ["L2 penalty on neural-network weights, applied by the optimiser.", "AdamW(params, weight_decay=1e-4); lower it if the network underfits."],
  p: ["Dropout probability: the share of neurons switched off at each training step.", "nn.Dropout(p=0.3) drops 30%; p=0.7 on a small network can cause underfitting."],
  degree: ["The highest power PolynomialFeatures creates.", "degree=2 turns [x1, x2] into [1, x1, x2, x1², x1·x2, x2²], so a linear model can fit curves."],
  kernel: ["The shape of an SVM's decision boundary.", "\"linear\" draws a straight boundary; \"rbf\" can curve around clusters, which helps an underfitting SVM."],
  gamma: ["How far one training point's influence reaches in an RBF SVM.", "Higher gamma gives a tighter, wigglier boundary; too low a gamma underfits, too high overfits."],
  n_neighbors: ["k in k-nearest neighbours: how many nearby rows are averaged for a prediction.", "n_neighbors=50 averages the pattern away and underfits; n_neighbors=5 follows it more closely."],
  k: ["How many features SelectKBest keeps.", "k=20 keeps the 20 best-scoring features and drops the rest."],
  score_func: ["How SelectKBest scores each feature.", "score_func=f_classif uses an ANOVA F-test between each feature and the label."],
  n_features_to_select: ["How many features recursive feature elimination (RFE) keeps.", "n_features_to_select=10 stops once 10 features are left."],
  step: ["How many features RFE removes per round.", "step=1 drops the weakest feature, refits, and repeats."],
  estimator: ["The model RFE fits to rank the features.", "estimator=LogisticRegression() ranks features by the size of their weights."],
  threshold: ["SelectFromModel's cut-off on feature importance.", "threshold=\"median\" keeps the more important half of the features."],
  n_splits: ["How many folds cross-validation uses.", "n_splits=5: train on 4 folds, validate on the 5th, and rotate 5 times."],
  shuffle: ["Whether to shuffle rows before cutting them into folds.", "shuffle=True avoids folds made of sorted chunks. Never shuffle time series."],
  random_state: ["Seed for the random number generator, so a run can be repeated exactly.", "random_state=42 gives the same split every time."],
  test_size: ["The share of rows held out for testing.", "test_size=0.2 gives 80% training rows and 20% test rows."],
  stratify: ["Keeps the class proportions the same in every split.", "stratify=y: a 10% positive rate stays 10% in both train and test."],
  gap: ["TimeSeriesSplit: rows skipped between the training and test window.", "gap=7 leaves a week out so information can't leak across the boundary."],
  cv: ["How many folds (or which splitter) cross-validation uses.", "cv=5 runs 5-fold cross-validation."],
  return_train_score: ["Also report the score on the training folds.", "return_train_score=True lets you compare train and validation scores: a big gap means overfitting, both low means underfitting."],
  groups: ["The group of each row, so GroupKFold never puts one group in both training and validation.", "groups=user_id keeps all rows of one user in the same fold."],
  early_stopping: ["Stop training when the validation score stops improving.", "early_stopping=True in scikit-learn's MLP and SGD models."],
  validation_fraction: ["The share of training rows held back to watch for early stopping.", "validation_fraction=0.1 holds back 10%."],
  n_iter_no_change: ["Patience: how many epochs without improvement before training stops.", "n_iter_no_change=10 waits 10 epochs."],
  patience: ["How many epochs or rounds to wait without improvement before early stopping.", "patience=10 is typical; patience=1 can stop on one noisy epoch and leave the model underfit."],
  stopping_rounds: ["LightGBM's patience for early stopping.", "early_stopping(stopping_rounds=100) stops after 100 rounds with no validation improvement."],
  eval_set: ["The validation data LightGBM watches during training.", "eval_set=[(X_val, y_val)] is what early stopping checks."],
  penalty: ["The type of regularisation in LogisticRegression.", "penalty=\"l2\" shrinks all weights; \"l1\" can set some exactly to zero."],
  voting: ["How VotingClassifier combines its models.", "voting=\"soft\" averages predicted probabilities; \"hard\" takes a majority vote."],
  estimators: ["The list of base models in a stacking or voting ensemble.", "estimators=[(\"rf\", rf), (\"lr\", lr)]."],
  epsilon: ["HuberRegressor: where the loss switches from squared to linear, in units of the residual scale.", "epsilon=1.35 is the standard choice: robust to outliers, nearly as efficient as least squares on clean data."],
  delta: ["Huber loss threshold: errors smaller than delta are squared, larger ones grow only linearly.", "nn.HuberLoss(delta=1.0): an error of 10 adds a loss of 9.5, where half squared error would add 50, so one outlier pulls the fit far less."],
  residual_threshold: ["RANSAC: the largest error a point may have and still count as an inlier.", "residual_threshold=2.0: points more than 2 units off the fitted line are treated as outliers."],
  objective: ["The loss function LightGBM optimises.", "objective=\"huber\" for outlier-robust regression; \"regression\" is squared error."],
  nu: ["Degrees of freedom of a Student-t distribution: lower means heavier tails.", "nu=3 tolerates outliers; as nu grows it approaches a normal distribution."]
};

(function () {
  var KW = new Set(("import from as def return for in if else elif not and or is lambda with class " +
    "None True False try except while pass yield raise").split(" "));
  function esc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function highlight(src) {
    var re = /(#[^\n]*)|(f?"(?:[^"\\]|\\.)*"|f?'(?:[^'\\]|\\.)*')|(\b\d+(?:\.\d+)?\b)|([A-Za-z_][A-Za-z0-9_]*)|([=<>!+\-*\/]=?)|([\s\S])/g;
    var out = "", m;
    while ((m = re.exec(src))) {
      if (m[1]) out += '<span class="tk-com">' + esc(m[1]) + "</span>";
      else if (m[2]) out += '<span class="tk-str">' + esc(m[2]) + "</span>";
      else if (m[3]) out += '<span class="tk-num">' + m[3] + "</span>";
      else if (m[4]) {
        var w = m[4], rest = src.slice(re.lastIndex).match(/^\(/);
        if (KW.has(w)) out += '<span class="tk-kw">' + w + "</span>";
        else if (rest) out += '<span class="tk-fn">' + w + "</span>";
        else if (window.PARAM_TIPS && window.PARAM_TIPS[w] && /^\s*=(?!=)/.test(src.slice(re.lastIndex)) && /[(,]\s*$/.test(src.slice(0, re.lastIndex - w.length))) out += '<span class="ptip" tabindex="0" data-p="' + w + '">' + w + "</span>";
        else out += esc(w);
      }
      else if (m[5]) out += '<span class="tk-op">' + esc(m[5]) + "</span>";
      else out += esc(m[6]);
    }
    return out;
  }
  document.querySelectorAll("pre code.py").forEach(function (el) {
    el.innerHTML = highlight(el.textContent);
  });
  document.querySelectorAll(".copy").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var code = btn.closest(".code-inner").querySelector("pre");
      var text = code.textContent;
      function selectIt() {
        var r = document.createRange(); r.selectNodeContents(code);
        var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
        btn.textContent = "selected";
      }
      try {
        navigator.clipboard.writeText(text).then(function () { btn.textContent = "copied"; }, selectIt);
      } catch (e) { selectIt(); }
      setTimeout(function () { btn.textContent = "copy"; }, 1600);
    });
  });
})();

// Flash cards: click (or Enter/Space, since they're buttons) to flip
document.querySelectorAll(".flash").forEach(function (card) {
  card.addEventListener("click", function () {
    card.setAttribute("aria-pressed", card.getAttribute("aria-pressed") === "true" ? "false" : "true");
  });
});

// Parameter tooltips: inline <code> whose text is a parameter, or name=value pairs inside inline code.
(function () {
  var T = window.PARAM_TIPS;
  function esc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  document.querySelectorAll("code").forEach(function (el) {
    if (el.closest("pre") || el.closest(".flash")) return;
    var t = el.textContent.trim();
    if (T[t]) { el.classList.add("ptip"); el.tabIndex = 0; el.dataset.p = t; return; }
    var re = /[A-Za-z_][A-Za-z0-9_]*(?=\s*=(?!=))/g;
    if (!re.test(t)) return;
    el.innerHTML = esc(el.textContent).replace(/[A-Za-z_][A-Za-z0-9_]*(?=\s*=(?!=))/g, function (w) {
      return T[w] ? '<span class="ptip" tabindex="0" data-p="' + w + '">' + w + "</span>" : w;
    });
  });
  var pop = document.createElement("div");
  pop.className = "ptip-pop"; pop.setAttribute("role", "tooltip"); pop.hidden = true;
  document.body.appendChild(pop);
  var cur = null;
  function show(el) {
    var d = T[el.dataset.p]; if (!d) return;
    cur = el;
    pop.innerHTML = '<span class="ptip-name">' + esc(el.dataset.p) + "</span>" + esc(d[0]) +
      '<span class="ptip-ex"><span class="ptip-eg">Example</span>' + esc(d[1]) + "</span>";
    pop.hidden = false;
    var r = el.getBoundingClientRect(), w = pop.offsetWidth, h = pop.offsetHeight;
    var left = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), window.innerWidth - w - 8);
    var top = r.top - h - 10; if (top < 8) top = r.bottom + 10;
    pop.style.left = left + "px"; pop.style.top = top + "px";
  }
  function hide() { pop.hidden = true; cur = null; }
  document.addEventListener("mouseover", function (e) { var el = e.target.closest && e.target.closest(".ptip"); if (el) show(el); });
  document.addEventListener("mouseout", function (e) { var el = e.target.closest && e.target.closest(".ptip"); if (el && !el.contains(e.relatedTarget)) hide(); });
  document.addEventListener("focusin", function (e) { if (e.target.classList && e.target.classList.contains("ptip")) show(e.target); });
  document.addEventListener("focusout", function (e) { if (e.target === cur) hide(); });
  document.addEventListener("click", function (e) {
    var el = e.target.closest && e.target.closest(".ptip");
    if (el) { e.preventDefault(); e.stopPropagation(); if (cur === el && !pop.hidden) hide(); else show(el); }
    else hide();
  }, true);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") hide(); });
  window.addEventListener("scroll", hide, { passive: true });
})();

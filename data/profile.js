/**
 * data/profile.js
 * Edit your bio, research pillars, selected publications, office hours, and contact links here.
 */
window.SITE_DATA = window.SITE_DATA || {};

Object.assign(window.SITE_DATA, {
  "profile": {
    "name": "Abolfazl Hashemi",
    "role": "Assistant Professor of ECE, Purdue University · Director, MINDS Group",
    "scholarUrl": "https://scholar.google.com/citations?hl=en&user=Se7mocgAAAAJ&view_op=list_works&sortby=pubdate",
    "bioParagraphs": [
      "I lead the MINDS Group at Purdue’s Elmore Family School of ECE, developing mathematically grounded algorithms for large-scale optimization, machine learning, and networked decision-making.",
      "Previously, I was a Postdoctoral Fellow at the Oden Institute (UT Austin), following a Ph.D. and M.S.E. from UT Austin and a B.Sc. from Sharif University of Technology."
    ]
  },
  "researchPillars": [
    {
      "icon": "optimization",
      "accent": "amber",
      "title": "Large-Scale Optimization",
      "description": "Nonconvex, stochastic, minimax, and constrained optimization with provable guarantees."
    },
    {
      "icon": "sampling",
      "accent": "cyan",
      "title": "ML, Sampling & Games",
      "description": "Deep learning theory, Langevin & diffusion sampling, games, and reinforcement learning."
    },
    {
      "icon": "network",
      "accent": "amber",
      "title": "Networked Systems",
      "description": "Federated learning, medical imaging, NextG manufacturing, and cyber-physical systems."
    }
  ],
  "selectedPublications": [
    {
      "direction": "Large-Scale Optimization",
      "title": "Beyond Bounded Variance: Variance-Reduced Normalized Methods for Nonconvex Optimization under Blum-Gladyshev Noise",
      "venue": "Conference on Neural Information Processing Systems (NeurIPS)",
      "year": "2026",
      "url": "https://arxiv.org/abs/2605.15314"
    },
    {
      "direction": "ML, Sampling & Games",
      "title": "Zeroth-Order Non-Log-Concave Sampling with Variance Reduction and Applications to Inverse Problems",
      "venue": "International Conference on Machine Learning (ICML)",
      "year": "2026",
      "url": "https://arxiv.org/abs/2605.30573"
    },
    {
      "direction": "Networked Systems",
      "title": "First-Order Softmax Weighted Switching Gradient Method for Distributed Stochastic Minimax Optimization with Stochastic Constraints",
      "venue": "Conference on Uncertainty in Artificial Intelligence (UAI)",
      "year": "2026",
      "url": "https://arxiv.org/abs/2603.05774"
    }
  ],
  "contact": {
    "email": "abolfazl@purdue.edu",
    "phone": "765-496-6040",
    "department": "The Elmore Family School of Electrical and Computer Engineering",
    "office": "MSEE 344, West Lafayette, Indiana 47907, United States",
    "officeHours": "Fall 2026: Wednesdays 5:00 – 6:00 PM",
    "links": [
      {
        "label": "Google Scholar",
        "url": "https://scholar.google.com/citations?hl=en&user=Se7mocgAAAAJ&view_op=list_works&sortby=pubdate"
      },
      {
        "label": "GitHub",
        "url": "https://github.com/abolfazlh"
      },
      {
        "label": "OPT4XL Lectures (YouTube)",
        "url": "https://www.youtube.com/@opt4xl"
      },
      {
        "label": "Purdue RoboMaster Club",
        "url": "https://purduerm.org/"
      }
    ]
  }
});
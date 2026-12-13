/**
 * data/news.js
 * Complete 2020–2026 News Feed.
 *
 * HOW TO ADD A NEW ENTRY (paste at the top of the array):
 * {
 *   date: 'JAN 2027',
 *   category: 'accepted', // 'accepted' | 'preprint' | 'service'
 *   venue: 'ICLR 2027',
 *   venueUrl: 'https://iclr.cc/',
 *   accent: 'cyan',       // 'amber' | 'cyan' | 'neutral'
 *   summary: 'Accepted to ICLR 2027:',
 *   papers: [
 *     { title: 'Your Paper Title', url: 'https://arxiv.org/abs/...' }
 *   ]
 * },
 */
window.SITE_DATA = window.SITE_DATA || {};

window.SITE_DATA.news = [
  {
    "date": "DEC 2026",
    "category": "accepted",
    "venue": "IEEE TSP",
    "venueUrl": "https://signalprocessingsociety.org/publications-resources/ieee-transactions-signal-processing",
    "accent": "amber",
    "summary": "Accepted to IEEE Transactions on Signal Processing (TSP):",
    "papers": [
      {
        "title": "Strong Antithetic Variates: Theory and Applications",
        "url": "https://www.cs.purdue.edu/homes/amakur/docs/AntitheticVariates.pdf"
      }
    ]
  },
  {
    "date": "NOV 2026",
    "category": "service",
    "venue": "Purdue Award",
    "accent": "amber",
    "summary": "Recipient of the 2026 Purdue Seed for Success Acorn Award.",
    "papers": []
  },
  {
    "date": "NOV 2026",
    "category": "service",
    "venue": "Area Chair · 2027",
    "accent": "cyan",
    "summary": "Serving as an Area Chair for 2027 Machine Learning Conferences:",
    "papers": [
      {
        "title": "30th International Conference on Artificial Intelligence and Statistics (AISTATS 2027)"
      },
      {
        "title": "15th International Conference on Learning Representations (ICLR 2027)",
        "url": "https://iclr.cc/"
      },
      {
        "title": "41st Annual AAAI Conference on Artificial Intelligence (AAAI 2027)"
      }
    ]
  },
  {
    "date": "NOV 2026",
    "category": "preprint",
    "venue": "Preprint",
    "accent": "neutral",
    "summary": "New preprint released:",
    "papers": [
      {
        "title": "Free Lunch Uncertainty: Sequence-Level Renyi Entropy from Particle Decoding for Adaptive LLM Reasoning",
        "url": "https://arxiv.org/abs/2611.13414"
      }
    ]
  },
  {
    "date": "OCT 2026",
    "category": "preprint",
    "venue": "4 Preprints",
    "accent": "neutral",
    "summary": "Four new papers released:",
    "papers": [
      {
        "title": "Input Loss Curvature as a Proxy for Memorization in Diffusion Models"
      },
      {
        "title": "Robust Langevin Sampling under State-Dependent Heavy-Tailed Noise with Applications to LLM Fine-Tuning"
      },
      {
        "title": "Why Does Adaptive Batching Help LLM Pretraining? A Perspective from Unbounded Variance"
      },
      {
        "title": "Breaking Homogeneity: Diversifying Persona Sets for Creative LLM Outputs"
      }
    ]
  },
  {
    "date": "SEP 2026",
    "category": "service",
    "venue": "NeurIPS Award",
    "venueUrl": "https://neurips.cc/",
    "accent": "amber",
    "summary": "Recognized as a NeurIPS 2026 Top Area Chair (awarded to the top 8% of Area Chairs).",
    "papers": []
  },
  {
    "date": "SEP 2026",
    "category": "service",
    "venue": "Action Editor",
    "venueUrl": "https://jmlr.org/tmlr/",
    "accent": "cyan",
    "summary": "Appointed Action Editor for Transactions on Machine Learning Research (TMLR) (Sept. 2026 – Present).",
    "papers": []
  },
  {
    "date": "SEP 2026",
    "category": "accepted",
    "venue": "NeurIPS 2026",
    "venueUrl": "https://neurips.cc/",
    "accent": "amber",
    "summary": "Three papers accepted to 2026 Conference on Neural Information Processing Systems (NeurIPS):",
    "papers": [
      {
        "title": "Unified High-Probability Analysis of Stochastic Variance-Reduced Estimation"
      },
      {
        "title": "Beyond Bounded Variance: Variance-Reduced Normalized Methods for Nonconvex Optimization under Blum-Gladyshev Noise"
      },
      {
        "title": "Quotient-Categorical Representations for Bellman-Compatible Average-Reward Distributional Reinforcement Learning"
      }
    ]
  },
  {
    "date": "SEP 2026",
    "category": "preprint",
    "venue": "2 Preprints",
    "accent": "neutral",
    "summary": "Two new papers released:",
    "papers": [
      {
        "title": "EGGROLL, Unrolled: Understanding and Improving Low-Rank Evolution Strategies at Scale",
        "url": "https://arxiv.org/abs/2609.10980"
      },
      {
        "title": "Connecting Score Matching, Maximum Likelihood, and Expectation-Maximization in Mixed Linear Regression"
      }
    ]
  },
  {
    "date": "AUG 2026",
    "category": "preprint",
    "venue": "2 Preprints",
    "accent": "neutral",
    "summary": "Two new papers released:",
    "papers": [
      {
        "title": "Learning to Control Coupled-Dynamics Environments with Joint Markov Decision Processes"
      },
      {
        "title": "A Banach-Space Theory of Markovian Halpern Iteration for Non-Expansive Maps"
      }
    ]
  },
  {
    "date": "JUL 2026",
    "category": "service",
    "venue": "CVPR Award",
    "accent": "amber",
    "summary": "Recognized as a CVPR 2026 Outstanding Reviewer (awarded to the top 5% of reviewers).",
    "papers": []
  },
  {
    "date": "JUL 2026",
    "category": "accepted",
    "venue": "Invited Paper",
    "accent": "cyan",
    "summary": "Accepted to Machine Learning: Engineering Focus Collection (Augmented Intelligence for Smart Manufacturing):",
    "papers": [
      {
        "title": "A Failure-efficient Prediction of Remaining Useful Life"
      }
    ]
  },
  {
    "date": "JUN 2026",
    "category": "accepted",
    "venue": "UAI 2026",
    "accent": "cyan",
    "summary": "Five papers accepted to 2026 Conference on Uncertainty in Artificial Intelligence (UAI):",
    "papers": [
      {
        "title": "Joint MDPs and Reinforcement Learning in Coupled-Dynamics Environments (Oral Presentation)"
      },
      {
        "title": "First-Order Softmax Weighted Switching Gradient Method for Distributed Stochastic Minimax Optimization with Stochastic Constraints"
      },
      {
        "title": "Stochastic Dominance Driven First-Order Policy Optimization for Multi-Objective Reinforcement Learning"
      },
      {
        "title": "Mitigating Spurious Correlations with Memorization-Guided Dataset De-Biasing"
      },
      {
        "title": "Variance Reduction for Non-Log-Concave Sampling with Applications to Inverse Problems"
      }
    ]
  },
  {
    "date": "MAY 2026",
    "category": "accepted",
    "venue": "ICML 2026",
    "venueUrl": "https://icml.cc/",
    "accent": "cyan",
    "summary": "Accepted to 2026 International Conference on Machine Learning (ICML):",
    "papers": [
      {
        "title": "Zeroth-Order Non-Log-Concave Sampling with Variance Reduction and Applications to Inverse Problems"
      }
    ]
  },
  {
    "date": "MAY 2026",
    "category": "accepted",
    "venue": "CVPRW 2026",
    "accent": "neutral",
    "summary": "Two papers accepted to 2026 IEEE/CVF CVPR Workshops (CVPRW):",
    "papers": [
      {
        "title": "Phase-map synthesis from magnitude-only MR images using conditional score-based diffusion models with application in training of accelerated MRI reconstruction models"
      },
      {
        "title": "Multimodal Abnormality Classifier Using Anatomy-Guided Connection for 3D Medical Images"
      }
    ]
  },
  {
    "date": "FEB 2026",
    "category": "accepted",
    "venue": "TMLR",
    "venueUrl": "https://jmlr.org/tmlr/",
    "accent": "neutral",
    "summary": "Accepted to Transactions on Machine Learning Research (TMLR):",
    "papers": [
      {
        "title": "Learning to Localize Leakage of Cryptographic Sensitive Variables",
        "url": "https://arxiv.org/pdf/2503.07464"
      }
    ]
  },
  {
    "date": "JAN 2026",
    "category": "service",
    "venue": "Area Chair · 2026",
    "accent": "cyan",
    "summary": "Serving as an Area Chair for 2026 Machine Learning Conferences:",
    "papers": [
      {
        "title": "40th Annual Conference on Neural Information Processing Systems (NeurIPS 2026)",
        "url": "https://neurips.cc/"
      },
      {
        "title": "43rd International Conference on Machine Learning (ICML 2026)",
        "url": "https://icml.cc/"
      },
      {
        "title": "40th Annual AAAI Conference on Artificial Intelligence (AAAI 2026)"
      },
      {
        "title": "29th International Conference on Artificial Intelligence and Statistics (AISTATS 2026)"
      }
    ]
  },
  {
    "date": "JAN 2026",
    "category": "accepted",
    "venue": "ICLR 2026",
    "venueUrl": "https://iclr.cc/",
    "accent": "cyan",
    "summary": "Accepted to 2026 International Conference on Learning Representations (ICLR):",
    "papers": [
      {
        "title": "Memorization Through the Lens of Sample Gradients",
        "url": "https://abolfazlh.github.io/mypubs/"
      }
    ]
  },
  {
    "date": "DEC 2025",
    "category": "accepted",
    "venue": "TMLR",
    "venueUrl": "https://jmlr.org/tmlr/",
    "accent": "neutral",
    "summary": "Accepted to Transactions on Machine Learning Research (TMLR):",
    "papers": [
      {
        "title": "Characterizing Evolution in Expectation-Maximization Estimates for Overspecified Mixed Linear Regression",
        "url": "https://arxiv.org/pdf/2508.10154"
      }
    ]
  },
  {
    "date": "NOV 2025",
    "category": "preprint",
    "venue": "Preprint",
    "accent": "neutral",
    "summary": "New paper out:",
    "papers": [
      {
        "title": "Structural Properties, Cycloid Trajectories and Non-Asymptotic Guarantees of EM Algorithm for Mixed Linear Regression",
        "url": "https://arxiv.org/pdf/2511.04937"
      }
    ]
  },
  {
    "date": "OCT 2025",
    "category": "service",
    "venue": "NSF Grant · $1M",
    "venueUrl": "https://www.nsf.gov/awardsearch/show-award?AWD_ID=2502560",
    "accent": "amber",
    "summary": "Lead PI (with Co-PIs Kaushik Roy and Hayden Schaeffer at UCLA), NSF MFAI Grant ($1M, Oct. 2025 – Sept. 2028):",
    "papers": [
      {
        "title": "Collaborative Research: MFAI: Uncovering the Mathematical, Statistical, and Contextual Mechanisms behind Memorization in Artificial Intelligence (NSF Award #2502560)",
        "url": "https://www.nsf.gov/awardsearch/show-award?AWD_ID=2502560"
      }
    ]
  },
  {
    "date": "OCT 2025",
    "category": "preprint",
    "venue": "Preprint",
    "accent": "neutral",
    "summary": "New paper out:",
    "papers": [
      {
        "title": "Beyond Convexity: Proximal-Perturbed Lagrangian Methods for Efficient Functional Constrained Optimization",
        "url": "https://arxiv.org/pdf/2406.17107"
      }
    ]
  },
  {
    "date": "SEP 2025",
    "category": "accepted",
    "venue": "NeurIPS 2025",
    "venueUrl": "https://neurips.cc/",
    "accent": "amber",
    "summary": "Accepted to Conference on Neural Information Processing Systems (NeurIPS):",
    "papers": [
      {
        "title": "Principled Long-Tailed Generative Modeling via Diffusion Models",
        "url": "https://openreview.net/pdf/de76fd08b8ca0d04430c26de6b3d9e9b7649f3d9.pdf"
      }
    ]
  },
  {
    "date": "AUG 2025",
    "category": "preprint",
    "venue": "Preprint",
    "accent": "neutral",
    "summary": "New paper out:",
    "papers": [
      {
        "title": "Characterizing Evolution in Expectation-Maximization Estimates for Overspecified Mixed Linear Regression",
        "url": "https://arxiv.org/pdf/2508.10154"
      }
    ]
  },
  {
    "date": "JUL 2025",
    "category": "preprint",
    "venue": "Preprint",
    "accent": "neutral",
    "summary": "New paper out:",
    "papers": [
      {
        "title": "Strong Antithetic Variates: Theory and Applications",
        "url": "https://www.cs.purdue.edu/homes/amakur/docs/AntitheticVariates.pdf"
      }
    ]
  },
  {
    "date": "JUN 2025",
    "category": "accepted",
    "venue": "Elsevier Energy",
    "venueUrl": "https://www.sciencedirect.com/journal/energy",
    "accent": "neutral",
    "summary": "Paper accepted to Elsevier Energy:",
    "papers": [
      {
        "title": "Towards Memorization Estimation: Fast, Formal and Free",
        "url": "https://abolfazlh.github.io/mypubs/"
      }
    ]
  },
  {
    "date": "MAY 2025",
    "category": "preprint",
    "venue": "Preprint",
    "accent": "neutral",
    "summary": "New paper out:",
    "papers": [
      {
        "title": "Optimization via First-Order Switching Methods: Skew-Symmetric Dynamics and Optimistic Discretization",
        "url": "https://arxiv.org/pdf/2505.09146"
      }
    ]
  },
  {
    "date": "MAY 2025",
    "category": "accepted",
    "venue": "ICML 2025",
    "venueUrl": "https://icml.cc/",
    "accent": "cyan",
    "summary": "Accepted to 2025 International Conference on Machine Learning (ICML):",
    "papers": [
      {
        "title": "Towards Memorization Estimation: Fast, Formal and Free",
        "url": "https://openreview.net/pdf?id=KZlQEoEtiu"
      }
    ]
  },
  {
    "date": "APR 2025",
    "category": "accepted",
    "venue": "IEEE ISIT 2025",
    "venueUrl": "https://2025.ieee-isit.org/",
    "accent": "neutral",
    "summary": "Accepted to 2025 IEEE International Symposium on Information Theory (ISIT):",
    "papers": [
      {
        "title": "Strong Antithetic Variance Reduction Inequalities",
        "url": "https://ieeexplore.ieee.org/abstract/document/11195416/"
      }
    ]
  },
  {
    "date": "MAR 2025",
    "category": "preprint",
    "venue": "2 Preprints",
    "accent": "neutral",
    "summary": "Two new papers out:",
    "papers": [
      {
        "title": "Building Machine Learning Challenges for Anomaly Detection in Science",
        "url": "https://arxiv.org/pdf/2503.02112"
      },
      {
        "title": "Learning to Localize Leakage of Cryptographic Sensitive Variables",
        "url": "https://arxiv.org/pdf/2503.07464"
      }
    ]
  },
  {
    "date": "JAN 2025",
    "category": "service",
    "venue": "Area Chair · 2025",
    "accent": "cyan",
    "summary": "Serving as an Area Chair for 2025 Machine Learning Conferences:",
    "papers": [
      {
        "title": "42nd International Conference on Machine Learning (ICML 2025)",
        "url": "https://icml.cc/"
      },
      {
        "title": "28th International Conference on Artificial Intelligence and Statistics (AISTATS 2025)"
      },
      {
        "title": "39th Annual AAAI Conference on Artificial Intelligence (AAAI 2025)"
      }
    ]
  },
  {
    "date": "JAN 2025",
    "category": "accepted",
    "venue": "ICLR 2025",
    "venueUrl": "https://iclr.cc/",
    "accent": "cyan",
    "summary": "Accepted to 2025 International Conference on Learning Representations (ICLR):",
    "papers": [
      {
        "title": "Asynchronous Federated Reinforcement Learning with Policy Gradient Updates: Algorithm Design and Convergence Analysis",
        "url": "https://arxiv.org/abs/2404.08003"
      }
    ]
  },
  {
    "date": "NOV 2024",
    "category": "accepted",
    "venue": "IEEE TSP",
    "venueUrl": "https://signalprocessingsociety.org/publications-resources/ieee-transactions-signal-processing",
    "accent": "amber",
    "summary": "Accepted to IEEE Transactions on Signal Processing:",
    "papers": [
      {
        "title": "Localized Distributional Robustness in Submodular Multi-Task Subset Selection",
        "url": "https://arxiv.org/pdf/2404.03759"
      }
    ]
  },
  {
    "date": "OCT 2024",
    "category": "preprint",
    "venue": "Preprint",
    "accent": "neutral",
    "summary": "New paper out:",
    "papers": [
      {
        "title": "Equitable Federated Learning with Activation Clustering",
        "url": "https://arxiv.org/pdf/2410.19207"
      }
    ]
  },
  {
    "date": "OCT 2024",
    "category": "accepted",
    "venue": "IEEE TAC",
    "venueUrl": "https://ieeecss.org/publication/transactions-automatic-control",
    "accent": "amber",
    "summary": "Accepted to IEEE Transactions on Automatic Control:",
    "papers": [
      {
        "title": "A Unified Model for Large-Scale Inexact Fixed-Point Iteration: A Stochastic Optimization Perspective",
        "url": "https://ieeexplore.ieee.org/abstract/document/10735348"
      }
    ]
  },
  {
    "date": "SEP 2024",
    "category": "accepted",
    "venue": "IEEE TAC",
    "venueUrl": "https://ieeecss.org/publication/transactions-automatic-control",
    "accent": "amber",
    "summary": "Accepted to IEEE Transactions on Automatic Control:",
    "papers": [
      {
        "title": "Accelerated Distributed Stochastic Non-Convex Optimization over Time-Varying Directed Networks",
        "url": "https://ieeexplore.ieee.org/abstract/document/10715643"
      }
    ]
  },
  {
    "date": "AUG 2024",
    "category": "preprint",
    "venue": "Preprint",
    "accent": "neutral",
    "summary": "New paper out:",
    "papers": [
      {
        "title": "Submodular Maximization Approaches for Equitable Client Selection in Federated Learning",
        "url": "https://arxiv.org/pdf/2408.13683"
      }
    ]
  },
  {
    "date": "AUG 2024",
    "category": "accepted",
    "venue": "Automatica",
    "venueUrl": "https://www.sciencedirect.com/journal/automatica",
    "accent": "amber",
    "summary": "Accepted to Automatica:",
    "papers": [
      {
        "title": "Randomized Greedy Methods for Weak Submodular Sensor Selection with Robustness Considerations",
        "url": "https://arxiv.org/abs/2404.03740"
      }
    ]
  },
  {
    "date": "JUL 2024",
    "category": "accepted",
    "venue": "IEEE CDC 2024",
    "venueUrl": "https://cdc2024.ieeecss.org/",
    "accent": "neutral",
    "summary": "Accepted to IEEE Conference on Decision and Control (CDC):",
    "papers": [
      {
        "title": "Equitable Client Selection in Federated Learning via Truncated Submodular Maximization",
        "url": "https://abolfazlh.github.io"
      }
    ]
  },
  {
    "date": "MAY 2024",
    "category": "accepted",
    "venue": "ICML 2024",
    "venueUrl": "https://icml.cc/Conferences/2024",
    "accent": "cyan",
    "summary": "Two papers accepted to ICML 2024:",
    "papers": [
      {
        "title": "Unveiling the Cycloid Trajectory of EM Iterations in Mixed Linear Regression",
        "url": "https://arxiv.org/pdf/2405.18237"
      },
      {
        "title": "Unveiling Privacy, Memorization, and Input Curvature Links",
        "url": "https://arxiv.org/abs/2402.18726"
      }
    ]
  },
  {
    "date": "APR 2024",
    "category": "accepted",
    "venue": "UAI 2024 (Oral)",
    "venueUrl": "https://www.auai.org/uai2024/",
    "accent": "amber",
    "summary": "Accepted to UAI 2024 as an Oral Presentation:",
    "papers": [
      {
        "title": "Optimistic Regret Bounds for Online Learning in Adversarial Markov Decision Processes",
        "url": "https://arxiv.org/abs/2405.02188"
      }
    ]
  },
  {
    "date": "APR 2024",
    "category": "preprint",
    "venue": "4 Preprints",
    "accent": "neutral",
    "summary": "Four new papers out:",
    "papers": [
      {
        "title": "Asynchronous Federated Reinforcement Learning with Policy Gradient Updates: Algorithm Design and Convergence Analysis",
        "url": "https://arxiv.org/abs/2404.08003"
      },
      {
        "title": "Randomized Greedy Methods for Weak Submodular Sensor Selection with Robustness Considerations",
        "url": "https://arxiv.org/abs/2404.03740"
      },
      {
        "title": "Localized Distributional Robustness in Submodular Multi-Task Subset Selection",
        "url": "https://arxiv.org/abs/2404.03759"
      },
      {
        "title": "AdaGossip: Adaptive Consensus Step-size for Decentralized Deep Learning with Communication Compression",
        "url": "https://arxiv.org/abs/2404.05919"
      }
    ]
  },
  {
    "date": "MAR 2024",
    "category": "preprint",
    "venue": "Preprint",
    "accent": "neutral",
    "summary": "New paper out:",
    "papers": [
      {
        "title": "FedNMUT -- Federated Noisy Model Update Tracking Convergence Analysis",
        "url": "https://arxiv.org/abs/2403.13247"
      }
    ]
  },
  {
    "date": "FEB 2024",
    "category": "preprint",
    "venue": "Preprint",
    "accent": "neutral",
    "summary": "New paper out:",
    "papers": [
      {
        "title": "Unveiling Privacy, Memorization, and Input Curvature Links",
        "url": "https://arxiv.org/pdf/2402.18726.pdf"
      }
    ]
  },
  {
    "date": "JAN 2024",
    "category": "accepted",
    "venue": "ISMRM 2024",
    "venueUrl": "https://www.ismrm.org/24m/",
    "accent": "neutral",
    "summary": "Our paper on MRI phase synthesis with diffusion models is accepted to the 32nd Annual Meeting of ISMRM.",
    "papers": []
  },
  {
    "date": "DEC 2023",
    "category": "service",
    "venue": "Area Chair · 2024",
    "venueUrl": "https://icml.cc/",
    "accent": "cyan",
    "summary": "Serving as an Area Chair for the 41st International Conference on Machine Learning (ICML 2024).",
    "papers": []
  },
  {
    "date": "NOV 2023",
    "category": "accepted",
    "venue": "SCMR 2024",
    "venueUrl": "https://scmr.org/page/CMR2024-welcome-message",
    "accent": "neutral",
    "summary": "Our paper on Deep Learning-based Image Reconstruction is accepted to the 27th Annual Scientific Sessions of SCMR.",
    "papers": []
  },
  {
    "date": "OCT 2023",
    "category": "service",
    "venue": "NSF Grant · $1.2M",
    "venueUrl": "https://www.nsf.gov/awardsearch/showAward?AWD_ID=2313109&HistoricalAwards=false",
    "accent": "amber",
    "summary": "Lead PI (with Co-PIs Christopher G. Brinton and Cong Shen at University of Virginia), NSF CPS Medium Grant ($1.2M, Oct. 2023 – Sept. 2027):",
    "papers": [
      {
        "title": "Collaborative Research: CPS: Medium: Learning through the Air: Cross-Layer UAV Orchestration for Online Federated Optimization (NSF Award #2313109)",
        "url": "https://www.nsf.gov/awardsearch/showAward?AWD_ID=2313109&HistoricalAwards=false"
      },
      {
        "title": "NSF CPS Project Website",
        "url": "https://sites.google.com/view/nsf-ccpls"
      }
    ]
  },
  {
    "date": "OCT 2023",
    "category": "accepted",
    "venue": "IEEE TAC",
    "venueUrl": "https://ieeecss.org/publication/transactions-automatic-control",
    "accent": "amber",
    "summary": "Accepted to IEEE Transactions on Automatic Control:",
    "papers": [
      {
        "title": "No-Regret Learning in Dynamic Stackelberg Games",
        "url": "https://arxiv.org/abs/2202.04786"
      }
    ]
  },
  {
    "date": "OCT 2023",
    "category": "service",
    "venue": "Area Chair · 2024",
    "venueUrl": "http://aistats.org/aistats2024/",
    "accent": "cyan",
    "summary": "Serving as an Area Chair for the 27th International Conference on Artificial Intelligence and Statistics (AISTATS 2024).",
    "papers": []
  },
  {
    "date": "SEP 2023",
    "category": "accepted",
    "venue": "NeurIPS 2023",
    "venueUrl": "https://nips.cc/",
    "accent": "amber",
    "summary": "Accepted to NeurIPS 2023:",
    "papers": [
      {
        "title": "Global Update Tracking: A Decentralized Learning Algorithm for Heterogeneous Data",
        "url": "https://arxiv.org/pdf/2305.04792.pdf"
      }
    ]
  },
  {
    "date": "AUG 2023",
    "category": "accepted",
    "venue": "Allerton 2023",
    "venueUrl": "https://allerton.csl.illinois.edu/",
    "accent": "neutral",
    "summary": "Two papers on High-Probability Results for Federated Learning and Robust Sensor Selection accepted to 2023 Allerton Conference on Communication, Control, and Computing.",
    "papers": []
  },
  {
    "date": "JUL 2023",
    "category": "accepted",
    "venue": "Asilomar 2023",
    "venueUrl": "https://www.asilomarsscconf.org/",
    "accent": "neutral",
    "summary": "Three papers on High-Probability Results for Sensor Selection, Improved Results for Noisy Federated Learning, and Online Reinforcement Learning accepted to 2023 Asilomar Conference.",
    "papers": []
  },
  {
    "date": "JUN 2023",
    "category": "accepted",
    "venue": "IEEE L-CSS",
    "venueUrl": "https://ieeecss.org/publication/ieee-control-systems-letters",
    "accent": "neutral",
    "summary": "Accepted to IEEE Control Systems Letters:",
    "papers": [
      {
        "title": "On the Convergence of Decentralized Federated Learning Under Imperfect Information Sharing",
        "url": "https://arxiv.org/pdf/2303.10695.pdf"
      }
    ]
  },
  {
    "date": "JUN 2023",
    "category": "accepted",
    "venue": "IEEE Access",
    "venueUrl": "https://ieeeaccess.ieee.org/",
    "accent": "neutral",
    "summary": "Two journal papers accepted to IEEE Access:",
    "papers": [
      {
        "title": "Improved Convergence Analysis and SNR Control Strategies for Federated Learning in the Presence of Noise"
      },
      {
        "title": "Communication-Efficient Zeroth-Order Distributed Online Optimization: Algorithm, Theory, and Applications",
        "url": "https://ieeexplore.ieee.org/stamp/stamp.jsp?arnumber=10147304"
      }
    ]
  },
  {
    "date": "MAR 2023",
    "category": "service",
    "venue": "Invited Talk",
    "venueUrl": "https://www.siam.org/conferences/cm/conference/cse23",
    "accent": "cyan",
    "summary": "Invited talk on \"Theory-guided Methods for Private Federated Learning\" at SIAM CSE 2023.",
    "papers": []
  },
  {
    "date": "FEB 2023",
    "category": "accepted",
    "venue": "ICASSP 2023",
    "venueUrl": "https://2023.ieeeicassp.org/",
    "accent": "neutral",
    "summary": "Two papers accepted to ICASSP 2023:",
    "papers": [
      {
        "title": "Communication-Constrained Exchange of Zeroth-Order Information with Application to Collaborative Target Tracking",
        "url": "https://ieeexplore.ieee.org/abstract/document/10096148"
      },
      {
        "title": "Accelerated Decentralized Stochastic Non-Convex Optimization over Directed Networks",
        "url": "https://ieeexplore.ieee.org/abstract/document/10094584"
      }
    ]
  },
  {
    "date": "FEB 2023",
    "category": "service",
    "venue": "Invited Talk",
    "venueUrl": "https://ita.ucsd.edu/",
    "accent": "cyan",
    "summary": "Invited talk on \"No-Regret Learning in Dynamic Stackelberg Games\" at ITA 2023.",
    "papers": []
  },
  {
    "date": "JAN 2023",
    "category": "accepted",
    "venue": "ACC 2023",
    "venueUrl": "https://acc2023.a2c2.org/",
    "accent": "neutral",
    "summary": "Accepted to ACC 2023:",
    "papers": [
      {
        "title": "Randomized Greedy Algorithms for Sensor Selection in Large-Scale Satellite Constellations"
      }
    ]
  },
  {
    "date": "DEC 2022",
    "category": "service",
    "venue": "Session Organizer",
    "venueUrl": "https://ita.ucsd.edu/",
    "accent": "amber",
    "summary": "Co-organizing four invited sessions on Distributed Learning and Decision Making at ITA 2023.",
    "papers": []
  },
  {
    "date": "NOV 2022",
    "category": "accepted",
    "venue": "ISMRM 2023",
    "venueUrl": "https://www.ismrm.org/23m/",
    "accent": "neutral",
    "summary": "Our paper on Deep Learning for Low-latency Image Reconstruction is accepted to the 31st Annual Meeting of ISMRM.",
    "papers": []
  },
  {
    "date": "OCT 2022",
    "category": "service",
    "venue": "Area Chair · 2023",
    "venueUrl": "http://aistats.org/aistats2023/",
    "accent": "cyan",
    "summary": "Serving as an Area Chair for the 26th International Conference on Artificial Intelligence and Statistics (AISTATS 2023).",
    "papers": []
  },
  {
    "date": "SEP 2022",
    "category": "service",
    "venue": "Invited Talk",
    "venueUrl": "https://meetings.siam.org/sess/dsp_programsess.cfm?SESSIONCODE=74892",
    "accent": "cyan",
    "summary": "Invited talk at SIAM MDS on Generalization Bounds for Sparse Random Feature Expansions:",
    "papers": [
      {
        "title": "Download Slides (PDF)",
        "url": "files/SRFE-Sept2022.pdf"
      }
    ]
  },
  {
    "date": "AUG 2022",
    "category": "accepted",
    "venue": "ACHA",
    "accent": "amber",
    "summary": "Accepted to Applied and Computational Harmonic Analysis:",
    "papers": [
      {
        "title": "Generalization Bounds for Sparse Random Feature Expansions",
        "url": "https://arxiv.org/abs/2103.03191"
      }
    ]
  },
  {
    "date": "JUL 2022",
    "category": "accepted",
    "venue": "IEEE TSP",
    "accent": "amber",
    "summary": "Accepted to IEEE Transactions on Signal Processing:",
    "papers": [
      {
        "title": "On the Benefits of Progressively Increasing Sampling Sizes in Stochastic Greedy Weak Submodular Maximization",
        "url": "https://arxiv.org/abs/1907.09064"
      }
    ]
  },
  {
    "date": "MAY 2022",
    "category": "accepted",
    "venue": "UAI 2022",
    "accent": "cyan",
    "summary": "Accepted to 2022 Conference on Uncertainty in Artificial Intelligence (UAI):",
    "papers": [
      {
        "title": "Faster Non-Convex Federated Learning via Global and Local Momentum",
        "url": "https://arxiv.org/abs/2012.04061"
      }
    ]
  },
  {
    "date": "APR 2022",
    "category": "service",
    "venue": "Invited Talk",
    "venueUrl": "https://www.youtube.com/watch?v=rjHDNhOnjYg&ab_channel=FederatedLearningOneWorldSeminar",
    "accent": "cyan",
    "summary": "Invited talk at FLOW Seminar on Privacy Preserving Federated Learning:",
    "papers": [
      {
        "title": "Watch Video (YouTube)",
        "url": "https://www.youtube.com/watch?v=rjHDNhOnjYg&ab_channel=FederatedLearningOneWorldSeminar"
      },
      {
        "title": "Download Slides (PDF)",
        "url": "files/FLOW-April2022.pdf"
      }
    ]
  },
  {
    "date": "APR 2022",
    "category": "service",
    "venue": "New Course",
    "venueUrl": "https://engineering.purdue.edu/ECE/Academics/Undergraduates/UGO/CourseInfo/courseInfo?courseid=818&show=true&type=grad",
    "accent": "neutral",
    "summary": "Teaching a new graduate course on Optimization for Deep Learning (ECE 695) starting Fall 2022.",
    "papers": []
  },
  {
    "date": "MAR 2022",
    "category": "accepted",
    "venue": "IEEE TAC",
    "venueUrl": "https://ieeecss.org/publication/transactions-automatic-control",
    "accent": "amber",
    "summary": "Conditionally accepted to IEEE Transactions on Automatic Control:",
    "papers": [
      {
        "title": "Learning in Markov Decision Processes with Varying Rewards: High Probability Regret Bounds under Bandit Feedback and Unknown Horizon",
        "url": "https://abolfazlh.github.io/mypubs/"
      }
    ]
  },
  {
    "date": "FEB 2022",
    "category": "accepted",
    "venue": "Signal Processing",
    "accent": "neutral",
    "summary": "Accepted to Elsevier Signal Processing:",
    "papers": [
      {
        "title": "Towards Accelerated Greedy Sampling and Reconstruction of Bandlimited Graph Signals",
        "url": "https://arxiv.org/abs/1807.07222"
      }
    ]
  },
  {
    "date": "JAN 2022",
    "category": "accepted",
    "venue": "AISTATS 2022",
    "accent": "cyan",
    "summary": "Accepted to 2022 International Conference on Artificial Intelligence and Statistics (AISTATS):",
    "papers": [
      {
        "title": "Robust Training in High Dimensions via Block Coordinate Geometric Median Descent",
        "url": "https://arxiv.org/abs/2106.08882"
      }
    ]
  },
  {
    "date": "DEC 2021",
    "category": "accepted",
    "venue": "IEEE TPDS",
    "accent": "amber",
    "summary": "Accepted to IEEE Transactions on Parallel and Distributed Systems:",
    "papers": [
      {
        "title": "On the Benefits of Multiple Gossip Steps in Communication-Constrained Decentralized Federated Learning",
        "url": "https://arxiv.org/abs/2011.10643"
      }
    ]
  },
  {
    "date": "NOV 2021",
    "category": "accepted",
    "venue": "IEEE TAC",
    "venueUrl": "https://ieeecss.org/publication/transactions-automatic-control",
    "accent": "amber",
    "summary": "Accepted to IEEE Transactions on Automatic Control:",
    "papers": [
      {
        "title": "Communication-Efficient Variance-Reduced Decentralized Stochastic Optimization over Time-Varying Directed Graphs",
        "url": "https://arxiv.org/abs/2101.09583"
      }
    ]
  },
  {
    "date": "OCT 2021",
    "category": "service",
    "venue": "Invited Talk",
    "accent": "cyan",
    "summary": "Invited talk at CERIAS on Robustness and Security in Adversarial Environments:",
    "papers": [
      {
        "title": "Download Slides (PDF)",
        "url": "files/CRANE-oct21.pdf"
      }
    ]
  },
  {
    "date": "SEP 2021",
    "category": "service",
    "venue": "Invited Talks",
    "accent": "cyan",
    "summary": "Invited talks at Purdue CS Department and ICON on Collaborative Learning:",
    "papers": [
      {
        "title": "Download Slides (PDF)",
        "url": "files/ML-seminar-sep21.pdf"
      }
    ]
  },
  {
    "date": "JUN 2021",
    "category": "preprint",
    "venue": "3 Preprints",
    "accent": "neutral",
    "summary": "Three new papers out:",
    "papers": [
      {
        "title": "Robust Generative Adversarial Imitation Learning via Local Lipschitzness",
        "url": "https://arxiv.org/abs/2107.00116"
      },
      {
        "title": "Robust Training in High Dimensions via Block Coordinate Geometric Median Descent",
        "url": "https://arxiv.org/abs/2106.08882"
      },
      {
        "title": "DP-NormFedAvg: Normalizing Client Updates for Privacy-Preserving Federated Learning",
        "url": "https://arxiv.org/abs/2106.07094"
      }
    ]
  },
  {
    "date": "MAY 2021",
    "category": "accepted",
    "venue": "UAI 2021",
    "accent": "cyan",
    "summary": "Accepted to UAI 2021:",
    "papers": [
      {
        "title": "No-Regret Learning with High-Probability in Adversarial Markov Decision Processes",
        "url": "https://proceedings.mlr.press/v161/ghasemi21a/ghasemi21a.pdf"
      }
    ]
  },
  {
    "date": "JAN 2021",
    "category": "accepted",
    "venue": "ICASSP & ACC 2021",
    "accent": "neutral",
    "summary": "Three papers accepted to ICASSP 2021 and one paper accepted to ACC 2021.",
    "papers": []
  },
  {
    "date": "SEP 2020",
    "category": "service",
    "venue": "Milestone",
    "accent": "amber",
    "summary": "Started Postdoctoral Fellowship at the Oden Institute (UT Austin) after successfully defending Ph.D. dissertation in August 2020; joined Purdue ECE as Assistant Professor in August 2021.",
    "papers": []
  }
];
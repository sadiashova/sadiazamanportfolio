export type ThesisInfo = {
  topic: string;
  badge: string;
  type: string;
  department: string;
  institution: string;
  description: string;
  focusAreas: string[];
};

export type ResearchItem = {
  id: string;
  title: string;
  authors: string[];
  venue: string;
  venueBadge: string;
  abstract: string;
  keywords: string[];
  pdfUrl?: string;
  type: "conference" | "symposium" | "study" | "system";
  /** True if Sadia presented this work at a conference or symposium. */
  presented?: boolean;
};

export const thesis: ThesisInfo = {
  topic: "Designing Knowledge-Augmented Bangla Domain-specific Question Answering Systems using Large Language Model.",
  badge: "Undergraduate Thesis · In Progress",
  type: "BSc Undergraduate Thesis Research",
  department: "Department of Computer Science and Engineering",
  institution: "Manarat International University, Dhaka, Bangladesh",
  description:
    "Investigating methods to build domain-specific question answering systems tailored for the Bengali language. The research focuses on augmenting Large Language Models (LLMs) with external domain knowledge representations and retrieval mechanisms to overcome low-resource challenges and improve factual consistency and contextual precision.",
  focusAreas: [
    "Large Language Models (LLMs)",
    "Knowledge-Augmented Generation (RAG)",
    "Bangla NLP",
    "Domain-Specific QA Systems",
  ],
};

export const researchItems: ResearchItem[] = [
  {
    id: "sbac-skill-matching",
    presented: true,
    title: "Bridging the Youth Skill–Employment Gap Through AI-Based Skill Matching and Personalised Learning Recommendations",
    authors: ["Sadia Zaman"],
    venue: "13th Social Business Academia Conference (SBAC 2026), Bangkok, Thailand",
    venueBadge: "SBAC 2026 · Accepted Abstract",
    type: "conference",
    abstract:
      "Youth unemployment and underemployment remain major challenges in Bangladesh, partly because the skills possessed by young job seekers do not always correspond to the requirements of available jobs. Conventional job-matching systems commonly rely on keyword overlap, which may fail to recognize semantically similar skills expressed in different terms. This study proposes an AI-enabled framework that combines semantic skill matching, skill-gap analysis, and personalised learning recommendations to support youth employment. The study will use publicly available job-posting data and established skill taxonomies, such as ESCO or O*NET. Candidate profiles will be represented using structured skill, education, and experience information derived from public or synthetically generated data without personally identifiable information. After text preprocessing and taxonomy-based skill normalisation, two conventional baselines—exact keyword matching and TF-IDF cosine similarity—will be compared with pretrained language-model or sentence-embedding approaches. Matching performance will be evaluated using precision, recall, F1-score, precision@K, and NDCG@K. Relevance labels will be derived from occupation–skill mappings and a manually annotated sample of candidate–job pairs, with inter-annotator agreement reported to assess annotation reliability. The framework will also identify missing skills in candidate profiles and generate targeted learning recommendations. These recommendations will be evaluated according to skill coverage, expert assessment, and, where feasible, feedback from young job seekers. Rather than assuming that semantic models will always outperform keyword-based methods, the study will empirically examine their relative strengths and limitations. The research aims to contribute a transparent and socially relevant AI framework that can help universities, training providers, employment programmes, and social enterprises support more informed career decisions and targeted skill development among young people in Bangladesh.",
    keywords: [
      "Youth Employment",
      "Artificial Intelligence",
      "Semantic Skill Matching",
      "Skill-Gap Analysis",
      "Personalised Learning Recommendations",
      "Job Recommendation",
    ],
    pdfUrl: "/research/Bridging-Youth-Skill-Employment-Gap-AI.pdf",
  },
  {
    id: "isrc-cyberbullying-xai",
    presented: true,
    title: "Interpretable Deep Learning Framework for Low-Resource Code-Mixed Bengali Cyberbullying Detection Using Explainable AI",
    authors: ["Sadia Zaman"],
    venue: "Track 1: Computer Science, AI & Data Science — International Student Research Conference (ISRC 2026), University of Dhaka Research Society",
    venueBadge: "ISRC 2026 · Oral Presentation",
    type: "conference",
    abstract:
      "The rapid growth of social media has intensified digital harassment and cyberbullying, particularly in developing regions. In Bangladesh, toxic online discourse is predominantly code-mixed, blending phonetic Banglish (Romanized Bangla) with standard Bengali script, and remains severely under-resourced for automated moderation. Although transformer-based classifiers achieve high accuracy, their black-box nature limits transparency and undermines trust in moderation decisions. To address this, we present an interpretable deep learning framework for multi-class toxic comment detection in code-mixed Bengali. We construct a corpus of 10,000 real-world comments collected from public Facebook and YouTube discussion threads, normalized and annotated into three categories, including offensive targeting, sexism, and threat, with substantial inter-annotator agreement (Cohen's κ = 0.82). We fine-tune Bangla-BERT and integrate LIME and SHAP to provide token-level explanations at inference time. The model achieves 91.4% accuracy and a macro F1-score of 0.89 on imbalanced classes, outperforming baseline architectures including BiLSTM and Random Forest by 0.07 F1 points. Explanation analysis shows that the attribution maps consistently highlight context-dependent colloquial idioms and slang driving each prediction, without altering model outputs. Together, these results show that pairing a fine-tuned transformer with model-agnostic interpretability offers a practical, verifiable basis for transparent content moderation in low-resource, code-mixed settings.",
    keywords: [
      "Cyberbullying Detection",
      "Low-Resource NLP",
      "Code-Mixed Text",
      "Bangla-BERT Fine-Tuning",
      "Explainable AI (LIME & SHAP)",
    ],
    pdfUrl: "/research/Code-Mixed-Bengali-Cyberbullying-Detection-XAI.pdf",
  },
  {
    id: "ieee-flood-sar-mapping",
    presented: true,
    title: "Sentinel-1 SAR-Based Flood Extent Mapping and Population Exposure Assessment in Sylhet and Sunamganj, Bangladesh",
    authors: ["Sadia Zaman", "Md. Tanvir Ahammed", "Muhammad Tasnimul Hasan"],
    venue: "IEEE CS BDC Symposium 2026",
    venueBadge: "IEEE CS BDC Symposium 2026",
    type: "symposium",
    abstract:
      "The June 2022 flood in Sylhet and Sunamganj, Bangladesh, provides a case study for integrating remote sensing, machine learning, and geospatial exposure analysis to support flood disaster response. This study examines whether Sentinel-1 synthetic aperture radar (SAR) imagery, combined with gridded population and infrastructure datasets, can provide a robust and repeatable evidence base for prioritizing relief interventions in monsoon-affected, data-limited environments. An open-access Google Earth Engine workflow links mapped flood extent to population and road-network exposure. Pre-event and peak-flood Sentinel-1 Ground Range Detected (GRD) dual-polarisation (VV/VH) images were radiometrically calibrated and processed with adaptive speckle filtering. Threshold-based SAR masking (using Otsu's method on the VV difference image) was evaluated against a supervised Random Forest classifier. Evaluated against UNOSAT reference flood data, Random Forest attained an IoU of 0.71, F1-score of 0.82, and recall of 0.87 (substantially outperforming the 0.58 IoU threshold baseline). Overall mapped flood extent covered approximately 840 km², impacting around 839,000 individuals and 140 km of roadways, with the most severe exposure centered in Sunamganj and Sylhet haor frontiers.",
    keywords: [
      "Flood Mapping",
      "Sentinel-1 SAR",
      "Population Exposure",
      "Google Earth Engine",
      "Random Forest",
      "Geospatial ML",
    ],
    pdfUrl: "/research/Sentinel-1-SAR-Flood-Extent-Mapping-IEEE.pdf",
  },
  {
    id: "ieee-url-phishing-limits",
    presented: true,
    title: "The Limits of URL-Only Phishing Detection: A Lightweight Machine Learning Baseline and Its Governance Implications",
    authors: ["Muhammad Tasnimul Hasan", "Md. Tanvir Ahammed", "Sadia Zaman"],
    venue: "IEEE CS BDC Symposium 2026",
    venueBadge: "IEEE CS BDC Symposium 2026",
    type: "symposium",
    abstract:
      "This research investigates the operational boundaries and security implications of lightweight phishing detection models operating strictly on lexical and structural URL features. Utilizing the benchmark UCI Phishing Websites dataset containing 11,055 samples (4,898 phishing and 6,157 legitimate), the study performs systematic feature ablation with Random Forest classifiers (100 estimators; 80/20 stratified split). Contrasting a complete 30-feature baseline (achieving 97.51% accuracy, 96.43% recall, and 0.9964 ROC-AUC) against a strictly URL-only 9-feature model, performance drops markedly to 74.22% accuracy and 79.80% recall—yielding a 5.7x escalation in false negatives (198 missed phishing cases out of 980). The study demonstrates that claiming URL-only detection while secretly relying on external reputation or host signals induces critical operational false senses of security. Five vital governance mandates are proposed for deploying lightweight classifiers: continuous data drift monitoring, risk-based escalation, asymmetric decision thresholding, human-in-the-loop controls, and defense-in-depth architectural placement.",
    keywords: [
      "Phishing Detection",
      "Machine Learning",
      "Feature Ablation",
      "AI Governance",
      "Cybersecurity",
      "Defense-in-Depth",
    ],
    pdfUrl: "/research/Limits-of-URL-Only-Phishing-Detection-IEEE.pdf",
  },
  {
    id: "siddiqlens-privacy-risk",
    title: "SiddiqLens: A Lightweight Multilingual Privacy-Risk Detection and Summarization System",
    authors: ["Tobishe Rubab Oyshe", "Sadia Zaman"],
    venue: "Multilingual NLP & Privacy-Risk Research System",
    venueBadge: "System & Research Prototype",
    type: "system",
    abstract:
      "Privacy policies and digital Terms and Conditions describe how services collect, use, share, and protect personal information, but complex legal jargon and dense wording make relevant disclosures difficult for ordinary users to locate and comprehend. This research introduces SiddiqLens, a lightweight Python and Streamlit application developed to parse, analyze, and summarize English and Danish privacy texts. Accepting either raw pasted text or direct webpage URLs, the system applies language detection, text normalization, sentence segmentation, and language-aware regular-expression patterns to categorize disclosures across seven key privacy dimensions. A transparent, weighted heuristic formula calculates an indicative privacy-risk score, complemented by extractive summarization and an intuitive category-driven interface to highlight high-risk clauses. Developed under an artefact-centred software methodology with modular component validation, SiddiqLens offers an inspectable prototype demonstrating the feasibility of lightweight, interpretable multilingual privacy analysis.",
    keywords: [
      "Privacy Policies",
      "Terms & Conditions",
      "Multilingual Text Analysis",
      "Rule-based Classification",
      "Risk Scoring",
      "Extractive Summarization",
      "Streamlit",
    ],
    pdfUrl: "/research/SiddiqLens-Multilingual-Privacy-Risk-Detection.pdf",
  },
  {
    id: "spelling-robust-hate-speech",
    title: "Spelling-Robust Hate Speech Detection in Code-Mixed Bangla: Comparing Classical ML and Transformer Models",
    authors: ["Sadia Zaman", "Afifa Jahan"],
    venue: "NLP Lab Research Project & Experimental Study",
    venueBadge: "NLP Experimental Study",
    type: "study",
    abstract:
      "Automated detection of hate speech and harassment across Bengali social media is hindered by ubiquitous code-mixing (fusing standard Bangla script, Romanized Banglish, and English), unstandardized phonetic spelling variations (such as kharap, khrap, and kharab), and the severe scarcity of annotated low-resource datasets. This research designs a spelling-robust hate speech classification pipeline for code-mixed Bengali. The methodology integrates rule-based phonetic normalization of Romanized spelling variants alongside edit-distance lexicon grouping to mitigate token fragmentation. A rigorous benchmarking framework evaluates classical machine learning architectures (TF-IDF word and character n-grams with Logistic Regression and SVM), deep learning (BiLSTM), and fine-tuned transformers (BanglaBERT and XLM-RoBERTa-base). The research conducts ablation studies on normalization impact, injects synthetic spelling noise (10% and 20%) to test robustness under obfuscation, and examines cross-dataset generalization under class imbalance.",
    keywords: [
      "Bangla NLP",
      "Hate Speech Detection",
      "Banglish Code-Mixing",
      "Text Normalization",
      "BanglaBERT",
      "XLM-RoBERTa",
      "Model Robustness",
    ],
    pdfUrl: "/research/Spelling-Robust-Hate-Speech-Detection-Bangla.pdf",
  },
];

/** Papers presented at conferences and symposiums. */
export const presentedCount = researchItems.filter((r) => r.presented).length;

import { restauClient, restauAdmin, restauLivreur } from "../assets/assets";
import { tsawrLyoga, logoApp } from "../assets/Yoga";
import { eyeTsawr, logoEye } from "../assets/Eye";
import { carImages, logoCars } from "../assets/car";
import { Data, Distribution, Randomforest, Decisiontree, LogisticRegression } from "../assets/datascience";
import { cellulePics } from "../assets/cellule";

const buildGallery = (...groups) =>
  groups.flatMap((group) => Object.values(group || {})).filter(Boolean);

export const dataScienceProject = {
  id: 5,
  title: "Telco Customer Churn",
  category: "Data Science & Machine Learning",
  tagline: "Predict churn early and surface the retention signals that matter most.",
  description:
    "An end-to-end machine learning case study focused on understanding customer churn, comparing multiple models, and translating raw telecom data into practical retention insights.",
  longDescription:
    "This project explores the full lifecycle of a churn prediction workflow, from exploratory analysis and feature inspection to model training and result interpretation. The goal was not only to improve prediction accuracy, but also to understand which customer attributes are most strongly associated with churn so the analysis can support retention decisions.",
  objective:
    "Analyze customer behavior, identify churn patterns, and benchmark several classification models to build a strong and interpretable predictive baseline.",
  overviewStats: [
    { label: "Dataset", value: "7,043 customers" },
    { label: "Models", value: "3 compared" },
    { label: "Best score", value: "79% accuracy" },
  ],
  overviewSections: [
    {
      label: "Goal",
      title: "Understand why telecom customers leave",
      text:
        "The case study starts with a business-oriented question: which customer segments are most at risk of churn, and which signals can help teams act earlier?",
    },
    {
      label: "Approach",
      title: "Blend exploration, feature reading, and model comparison",
      text:
        "I used data exploration, distribution analysis, and three classification models to compare interpretability, stability, and predictive quality on the same dataset.",
    },
    {
      label: "Outcome",
      title: "A clearer retention picture with a stronger predictive baseline",
      text:
        "Random Forest delivered the best score, while the other models helped validate the main churn drivers and provide a more interpretable benchmark.",
    },
  ],
  highlights: [
    "Exploratory analysis of churn distribution across customer segments",
    "Benchmarking Decision Tree, Random Forest, and Logistic Regression",
    "Interpretation of churn drivers for retention-oriented decision making",
  ],
  dataset: {
    name: "Telco Customer Churn",
    source: "Kaggle",
    url: "https://www.kaggle.com/datasets/blastchar/telco-customer-churn/data",
    description:
      "The dataset contains 7,043 telecom customers described through demographics, subscribed services, contract choices, and billing behavior. This mix of categorical and numerical features makes it a solid benchmark for binary churn prediction and feature importance analysis.",
    size: "7,043 rows, 21 columns",
    image: Data.data,
  },
  distribution: {
    title: "Data Distribution",
    image1: Distribution.distribution,
    image2: Distribution.distributionGenre,
    description:
      "The analysis highlights churn balance and helps compare how customer segments such as gender or service usage are represented before modeling.",
  },
  model1: {
    title: "Decision Tree",
    description:
      "A transparent baseline model used to understand the main branching rules that separate retained customers from those likely to churn.",
    objective:
      "Keep the model easy to interpret while identifying the most decisive splitting criteria behind churn classification.",
    images: Decisiontree.decisiontree,
    accuracy: "73%",
  },
  model2: {
    title: "Random Forest",
    description:
      "The strongest model in this study, used to improve predictive quality by combining multiple trees and reducing overfitting.",
    objective:
      "Increase classification performance and reveal the most influential variables across the ensemble.",
    images: Randomforest.randomforest,
    matrix: Randomforest.matrix,
    accuracy: "79%",
  },
  model3: {
    title: "Logistic Regression",
    description:
      "A fast and interpretable linear baseline that helps validate signal direction and compare performance against more complex models.",
    objective:
      "Provide a simpler reference model for binary churn prediction and coefficient-based interpretation.",
    images: LogisticRegression.logistic,
    accuracy: "74%",
  },
  conclusion: {
    title: "Conclusion & Perspectives",
    summary:
      "Random Forest achieved the best overall result with 79% accuracy, while the full comparison helped confirm that contract type, monthly charges, and service configuration are strong churn indicators. Logistic Regression remains useful as an interpretable baseline, and the study opens the door to deeper feature engineering and retention segmentation.",
    keyFindings: [
      "Contract structure and recurring charges strongly influence churn behavior.",
      "Ensemble learning improved reliability over a single decision tree baseline.",
      "Interpretability still matters when results need to support business retention actions.",
    ],
  },
  tech: ["Python", "Scikit-learn", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Jupyter"],
  links: {
    github: null,
    live: null,
  },
  mainImage: Data.logo,
  gallery: [
    Data.data,
    Distribution.distribution,
    Distribution.distributionGenre,
    Randomforest.randomforest,
    Randomforest.matrix,
    Decisiontree.decisiontree,
    LogisticRegression.logistic,
  ],
};

export const PROJECTS = [
  {
    id: 1,
    title: "Restaurant OS",
    category: "Full-Stack Ecosystem",
    tagline: "Three synchronized interfaces built around one delivery workflow.",
    description:
      "Restaurant OS is a multi-portal food delivery product that brings together customer ordering, restaurant operations, and courier execution inside one connected system.",
    longDescription:
      "The project was designed as a complete ordering ecosystem rather than a single storefront. Customers can discover meals, place secure orders, and follow their delivery. Administrators can monitor traffic, manage orders, and track platform activity. Couriers work from a dedicated interface focused on dispatch and delivery flow.",
    overviewStats: [
      { label: "Experience", value: "3 portals" },
      { label: "Focus", value: "Order lifecycle" },
      { label: "Stack", value: "React + Spring Boot" },
    ],
    overviewSections: [
      {
        label: "Context",
        title: "A delivery product needs more than a beautiful client app",
        text:
          "The experience has to stay coherent from menu browsing to back-office supervision and last-mile delivery. This project tackles the entire workflow instead of isolating one role.",
      },
      {
        label: "Build",
        title: "Separate interfaces, shared operational logic",
        text:
          "I structured the product into a customer-facing web experience, an administration dashboard, and a courier interface so every actor has a focused environment without losing system continuity.",
      },
      {
        label: "Result",
        title: "A clearer, more reliable ordering pipeline",
        text:
          "The final product emphasizes smooth checkout, quicker operational visibility, and better delivery coordination through one connected architecture.",
      },
    ],
    highlights: [
      "Customer ordering flow with checkout and payment",
      "Admin workspace for orders, users, and performance tracking",
      "Courier interface for delivery follow-up and task handling",
    ],
    features: [
      "Secure Stripe payments for customer checkout",
      "Real-time order supervision for administrators",
      "Dedicated delivery workflow for couriers",
      "Multi-step order status tracking",
      "Operational dashboards and sales visibility",
      "JWT-based authentication across the platform",
    ],
    mainImage: restauClient.logo,
    gallery: buildGallery(restauClient, restauAdmin, restauLivreur),
    tech: ["React", "Spring Boot", "JWT", "Stripe", "Tailwind", "MySQL"],
    links: {
      live: null,
      github: "https://github.com/Anass200410/RestaurantWEb-site",
    },
  },
  {
    id: 2,
    title: "Yoga Master",
    category: "Wellness Platform",
    tagline: "A calmer digital journey for classes, subscriptions, and coaching content.",
    description:
      "Yoga Master helps instructors publish sessions, manage members, and deliver course content through a wellness-focused platform built for both discovery and retention.",
    longDescription:
      "This platform was imagined for yoga communities that need more than a brochure website. Students can browse courses, reserve sessions, and access premium content, while instructors manage schedules, profiles, and training materials from a dedicated workspace.",
    overviewStats: [
      { label: "Audience", value: "Students & coaches" },
      { label: "Core flow", value: "Booking + content" },
      { label: "Stack", value: "React + Spring Boot" },
    ],
    overviewSections: [
      {
        label: "Context",
        title: "Wellness products need clarity and calm, not friction",
        text:
          "Students should be able to discover classes quickly, while instructors need a structured back-office to manage schedules and premium resources.",
      },
      {
        label: "Build",
        title: "A platform that supports both booking and ongoing engagement",
        text:
          "The solution combines session reservations, membership handling, and content access so the experience works for one-time bookings as well as longer student journeys.",
      },
      {
        label: "Result",
        title: "A more complete experience for modern yoga communities",
        text:
          "The project balances ease of use with operational control and creates a stronger bridge between discovery, booking, and student follow-up.",
      },
    ],
    highlights: [
      "Session reservation and membership flows",
      "Instructor-facing dashboard for content and schedule management",
      "Course-oriented product experience designed for retention",
    ],
    features: [
      "Course and session catalog for students",
      "Reservation workflow with session management",
      "Instructor profile and teaching content space",
      "Subscription-ready platform structure",
      "Administrative dashboard for oversight",
      "Authentication layer for protected user journeys",
    ],
    mainImage: logoApp.logo,
    gallery: buildGallery(tsawrLyoga),
    tech: ["React", "Spring Boot", "MySQL", "JWT", "Stripe", "Tailwind"],
    links: { live: null, github: null },
  },
  {
    id: 3,
    title: "EyePlus Medical",
    category: "Health Tech",
    tagline: "A clinic-facing workflow focused on appointments, records, and patient follow-up.",
    description:
      "EyePlus Medical streamlines patient booking, internal coordination, and medical follow-up for ophthalmology clinics through a structured admin-first experience.",
    longDescription:
      "Built for a healthcare setting, this project focuses on reducing friction in appointment management and clinical coordination. Patients can request appointments more easily, while medical staff get clearer visibility over availability, records, and recurring follow-up actions.",
    overviewStats: [
      { label: "Sector", value: "Health tech" },
      { label: "Priority", value: "Patient flow" },
      { label: "Stack", value: "React + Spring Boot" },
    ],
    overviewSections: [
      {
        label: "Context",
        title: "Healthcare interfaces must stay structured and reassuring",
        text:
          "A clinic needs reliable scheduling, traceable patient information, and clear internal tools to avoid delays or fragmented follow-up.",
      },
      {
        label: "Build",
        title: "A booking and follow-up system tailored for ophthalmology workflows",
        text:
          "The product combines patient-facing appointment requests with a back-office focused on records, scheduling, and communication support for the medical team.",
      },
      {
        label: "Result",
        title: "More visibility for staff and a smoother patient experience",
        text:
          "The result is a cleaner digital workflow that supports intake, communication, and coordination without overwhelming users.",
      },
    ],
    highlights: [
      "Appointment management tailored to a clinic workflow",
      "Medical administration interface for staff visibility",
      "Patient communication and follow-up support",
    ],
    features: [
      "Digital patient record organization",
      "Interactive appointment scheduling",
      "Automated reminder and reply support",
      "Administrative dashboard for clinical staff",
      "Reservation overview and confirmation flow",
      "Structured contact and patient request handling",
    ],
    mainImage: logoEye.logo,
    gallery: buildGallery(eyeTsawr),
    tech: ["Spring Boot", "MySQL", "React", "Tailwind", "Docker"],
    links: { live: "https://aquamarine-pixie-452a38.netlify.app/", github: null },
  },
  {
    id: 4,
    title: "CarRent Pro",
    category: "Fleet Management",
    tagline: "A rental experience centered on availability, reservations, and admin control.",
    description:
      "CarRent Pro centralizes vehicle browsing, booking, and fleet administration in one platform designed to make rental operations faster for both customers and operators.",
    longDescription:
      "This project rethinks the typical car rental workflow by combining a customer reservation journey with an internal interface for fleet oversight. The experience focuses on clear availability, vehicle detail visibility, and the operational steps needed to confirm and manage reservations.",
    overviewStats: [
      { label: "Domain", value: "Mobility" },
      { label: "Core flow", value: "Booking + fleet" },
      { label: "Stack", value: "React + Flask" },
    ],
    overviewSections: [
      {
        label: "Context",
        title: "Rental products need trust, clarity, and operational control",
        text:
          "Customers want simple booking and transparent vehicle information, while operators need an efficient way to manage demand, inventory, and reservation states.",
      },
      {
        label: "Build",
        title: "A dual experience for customers and fleet managers",
        text:
          "The platform combines catalog browsing, reservation steps, and internal management screens so the entire rental cycle stays connected.",
      },
      {
        label: "Result",
        title: "A smoother reservation workflow with stronger fleet visibility",
        text:
          "The final interface supports faster booking decisions and better day-to-day control over fleet activity and customer requests.",
      },
    ],
    highlights: [
      "Vehicle catalog with reservation workflow",
      "Administrative tools for fleet and request management",
      "Customer experience built around clarity and availability",
    ],
    features: [
      "Vehicle discovery with detail pages",
      "Reservation and confirmation handling",
      "Fleet-side administration and status management",
      "Profile and account configuration screens",
      "Authentication for protected booking flows",
      "Operational views for rental follow-up",
    ],
    mainImage: logoCars.logo,
    gallery: buildGallery(carImages),
    tech: ["Flask", "Python", "MySQL", "React", "JWT"],
    links: { live: null, github: null },
  },
  {
    id: 6,
    title: "Cellule Analysis",
    category: "Image Processing & Computer Vision",
    tagline: "Microscopy images transformed into cleaner visual signals and analysis steps.",
    description:
      "Cellule Analysis combines image processing and classification techniques to segment cell structures, compare transformations, and support more consistent visual interpretation.",
    longDescription:
      "This project focuses on a computer vision workflow for cell imagery. It explores preprocessing, edge detection, thresholding, region isolation, and result visualization in order to make segmentation and analysis steps easier to read and compare.",
    overviewStats: [
      { label: "Field", value: "Computer vision" },
      { label: "Workflow", value: "Segmentation pipeline" },
      { label: "Stack", value: "React + Flask + OpenCV" },
    ],
    overviewSections: [
      {
        label: "Context",
        title: "Raw cell imagery often needs multiple processing passes",
        text:
          "Before interpretation, microscopy images usually require contrast enhancement, edge extraction, thresholding, and region selection to isolate meaningful structures.",
      },
      {
        label: "Build",
        title: "A visual pipeline to compare transformation stages",
        text:
          "The application organizes the processing flow into readable stages so users can inspect masks, edges, thresholding, and motion-based outputs more easily.",
      },
      {
        label: "Result",
        title: "A more legible workflow for image-based analysis",
        text:
          "The result is a project that makes image-processing logic easier to demonstrate, verify, and present in a portfolio setting.",
      },
    ],
    highlights: [
      "Segmentation pipeline for cell image preprocessing",
      "Visualization of masks, thresholding, and edge extraction",
      "Machine-learning-ready workflow for image interpretation",
    ],
    features: [
      "Cell image segmentation and preprocessing stages",
      "Thresholding and edge-detection comparisons",
      "Region isolation and mask visualization",
      "Result display for processed outputs",
      "Interactive gallery of transformation steps",
      "Python-based computer vision workflow with OpenCV",
    ],
    mainImage: cellulePics.logo,
    gallery: buildGallery(cellulePics),
    tech: ["Flask", "Python", "React", "OpenCV", "Scikit-learn"],
    links: { live: null, github: null },
  },
  dataScienceProject,
];

export const getProjectById = (id) => PROJECTS.find((project) => project.id === Number(id));

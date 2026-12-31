// Everything you are likely to edit lives in this file.

export const site = {
  email: 'smjuteram@hotmail.com',
  github: 'https://github.com/samanthajuteram',
  linkedin: 'https://www.linkedin.com/in/samantha-juteram/',
  // The file lives in /public. Replace it there to update your resume.
  resume: './Samantha_Juteram_Resume.pdf',
  // Put an MP4 in /public/art and set this to './art/opening.mp4' to play it behind the marquee.
  heroVideo: '',
};

export type Project = {
  id: string; title: string; plain: string; logline: string;
  art?: string; // e.g. './art/scheduler.jpg' replaces the drawn poster. Titles are set over it in Posters.tsx
  question: string; did: string; found: string; reshoot?: string; reshootLabel?: string;
  tools: string; credit?: string; code?: string;
};

export const projects: Project[] = [
  {
    id: 'trip', title: 'The Price of Departure', plain: 'Trip cost engine for Cerebri AI',
    logline: 'Finance wants to know what a business trip will cost before anyone packs a bag.',
    question: 'What should this trip cost?',
    did: 'I was Capstone Modeling Lead on a six-person team, from September to December 2026. We built an engine that estimates the cost of a business trip, along with an API and an app to use it.',
    found: 'This one is under NDA, so the site only gets the trailer. Ask me about my role and I can tell you how the team worked.',
    tools: 'Python, SQL, PostgreSQL, FastAPI, Cursor',
    credit: 'UC Irvine Master of Data Science capstone, with Cerebri AI',
  },
  {
    id: 'scheduler', title: 'The Week That Got Away', plain: 'Dynamic scheduler',
    logline: 'You miss one workout. The rest of the week rearranges itself to save the plan.',
    question: 'What if a missed goal didn’t mean the week was ruined?',
    did: 'An AI class at UCI covered constraint satisfaction problems, and I wanted one running my own calendar. You enter fixed commitments and weekly goals, and a backtracking solver finds a time for each session. When life happens, it replans what’s left and leaves finished sessions alone.',
    found: 'If the week gets too full, the least important goals drop first. You choose what counts as important.',
    tools: 'Python, Streamlit, SQLite, pytest, Claude Code',
    code: 'https://github.com/samanthajuteram/the-dynamic-scheduler',
  },
  {
    id: 'doodles', title: 'Nine Lives O’Clock', plain: 'Turning cats into clocks with a VAE',
    logline: 'A neural network learns to draw cats and clocks, then everything in between.',
    question: 'Can a model learn what sits between two drawings?',
    did: 'We built a variational autoencoder from scratch in PyTorch and trained it on Google’s Quick, Draw! doodles. It squeezes each doodle into 64 numbers, and we walked from a cat’s numbers to a clock’s and drew each stop. Then we retrained it at five settings of beta and scored 200 random pairs.',
    found: 'The lowest setting, beta 0.1, rebuilt doodles most accurately and gave the most gradual change from cat to clock. At beta 5, reconstruction was the worst of the five.',
    tools: 'Python, PyTorch, NumPy, Jupyter',
    credit: 'Made with Sophia Thompson',
    code: 'https://github.com/samanthajuteram/latent-space-interpolation-of-doodles',
  },
  {
    id: 'golf', title: 'Drive for Show', plain: 'Bayesian analysis of PGA Tour scoring',
    logline: 'Golf’s oldest saying says putting pays. The data disagrees.',
    question: 'Does the long game or the short game do more for a pro’s score?',
    did: 'I fit a Bayesian linear regression to 193 players from the 2018 PGA Tour season, controlling for rounds played, with 50,000 posterior samples in JAGS. I checked convergence and repeated it under skeptical and flat priors.',
    found: 'The long game wins. A one standard deviation improvement there takes 0.64 strokes off a player’s average, against 0.43 for the short game. The answer held under every prior I tried.',
    reshoot: 'This cut covers 2018 only. The data goes back to 2010, so the sequel is whether the gap has grown.',
    tools: 'R, JAGS, rjags, coda, ggplot2',
    code: 'https://github.com/samanthajuteram/pga-2018-scoring-factors',
  },
  {
    id: 'spotify', title: 'Turn It Up', plain: 'Predicting streaming success on Spotify',
    logline: 'Twenty thousand songs. Can you hear a hit before it happens?',
    question: 'Can audio features alone predict whether a song streams well?',
    did: 'I cleaned about 20,000 tracks, tested which features separate the hits from the rest, then compared logistic regression, ridge, SVM and random forest.',
    found: 'Loudness mattered most, then energy, then instrumentalness. Louder, more energetic songs did better, and mostly instrumental ones did worse. Random forest came out ahead.',
    reshoot: 'Genre and release date aren’t in the model. Older songs have had longer to collect streams, so I’d control for that first.',
    tools: 'R, randomForest, e1071, glmnet, caret, ggplot2',
    code: 'https://github.com/samanthajuteram/spotify-music-analysis',
  },
];

export const archive = [
  {
    title: 'Appliance energy forecasting',
    text: 'Nearly 20,000 sensor readings from one house in Belgium. A trimmed-down time series model beat the naive baseline and matched a random forest. Hour of day mattered more than any other timing feature.',
    tools: 'R, forecast, randomForest',
    code: 'https://github.com/samanthajuteram/appliance-energy-prediction',
  },
  {
    title: 'Hospital database',
    text: 'A hospital management database designed from a blank page: diagrams, schema, data dictionary, and stored procedures for visits and treatments.',
    tools: 'SQL Server, Visio',
  },
];

export const credits = [
  {when: 'Sep to Dec 2026', role: 'Capstone Modeling Lead', where: 'Cerebri AI, with UC Irvine', text: 'Led modeling on a six-person team building a trip cost engine.'},
  {when: 'Jun to Aug 2026', role: 'Planning and Financial Control Intern', where: 'Republic Bank Limited, Port of Spain', text: 'Reconciled and audited financial risk models in Excel, and cleaned up branch fixed-asset records with regional managers.'},
  {when: 'Jan to Apr 2026', role: 'Data and Analytics Intern', where: 'Centene', text: 'Clustered IT support tickets by what they said, mined them for patterns, and showed management where new issues were forming.'},
  {when: 'May 2024 to May 2025', role: 'Business Analyst Intern', where: 'Centene', text: 'Built a Power BI dashboard on ServiceNow data so leaders could see resolution times, reopened tickets and escalations. A second dashboard saved 16 hours of manual reporting a year.'},
  {when: 'May to Jul 2023', role: 'Data and Analytics Intern', where: 'Millennial Specialty Insurance', text: 'Built Power BI dashboards that cut 5 to 10 hours of manual reporting a week, and tested more than 15 KPI projects.'},
];

export const school = [
  {when: 'December 2026', role: 'Master of Data Science', where: 'University of California, Irvine', text: ''},
  {when: 'May 2025', role: 'B.S. Mathematics', where: 'University of South Florida', text: '4.0 GPA, Summa Cum Laude, King O’Neal Scholar. Concentration in data analytics and business intelligence.'},
];

export const skills = [
  ['Languages', 'Python, SQL, R, Cypher'],
  ['Statistics and modeling', 'Regression, classification, clustering, time series forecasting, Bayesian modeling and MCMC, hierarchical and mixed-effects models, empirical Bayes, hidden Markov models, PCA, association rule mining, cross-validation'],
  ['Machine learning and NLP', 'Neural networks, variational autoencoders, random forests, SVMs, text embeddings, PyTorch, scikit-learn, Sentence Transformers, HDBSCAN, UMAP'],
  ['Data work', 'ETL pipelines, automated validation, data cleaning, data dictionaries, database design, star schemas, stored procedures, pandas, NumPy, SQLAlchemy, dplyr'],
  ['Databases', 'PostgreSQL, SQL Server, Neo4j, SQLite'],
  ['Dashboards and charts', 'Power BI, Power Query, Tableau, Excel, Streamlit, ggplot2, matplotlib, seaborn, plotly'],
  ['Building and shipping', 'FastAPI, Git, GitHub, Jupyter, pytest, JAGS, Visio, Cursor, Claude Code, Microsoft Copilot'],
];

export const stops = [
  {id: 'trinidad', name: 'Trinidad', text: 'I lived here for the first 18 years of my life. I love my culture, and it’s a big part of who I am. Fun fact: I was a junior national golfer.'},
  {id: 'tampa', name: 'Florida', text: 'I came to the University of South Florida in 2021 for biomedical engineering, then switched to math because those were the classes I actually looked forward to. My courses there introduced me to data science, which led me to California.'},
  {id: 'irvine', name: 'California', text: 'I moved to Irvine for my Master of Data Science at UC Irvine, and finished in December 2026.'},
] as const;

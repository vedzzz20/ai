window.HANDBOOK = {
  units: [
    {
      id: 1,
      title: "Introduction: AI for Everyone",
      subtitle: "Understand AI, its evolution, domains and learning methods.",
      sections: [
        {
          heading: "What is Artificial Intelligence?",
          paragraphs: [
            "Artificial Intelligence (AI) refers to the ability of a machine to learn patterns and make predictions. It combines computer science and robust datasets to enable problem-solving.",
            "AI can understand language, recognize images, make predictions, play games and help drive cars. AI adds value to human judgement; it does not simply replace human decisions.",
            "Traditional rule-based systems, simple automation tools, mechanical devices, fixed-function hardware and basic sensors are not automatically AI. The key distinction is the ability to learn from data, adapt and make decisions using patterns."
          ]
        },
        {
          heading: "Evolution of AI",
          table: [
            ["Period", "Milestone"],
            ["1950", "Alan Turing's paper 'Computing Machinery and Intelligence' proposed the imitation game, later known as the Turing Test."],
            ["1956", "The Dartmouth Conference marked the birth of AI as a field. John McCarthy coined the term Artificial Intelligence."],
            ["1960–1970", "Progress in expert systems, early neural networks, symbolic reasoning and problem-solving."],
            ["1980–1990", "Mixed optimism and scepticism; breakthroughs in machine learning and neural networks, followed by an AI winter."],
            ["21st century", "Growth driven by computing power, data and algorithmic advances; machine learning, deep learning and reinforcement learning enabled wider applications."]
          ]
        },
        {
          heading: "Types of AI",
          table: [
            ["Type", "Meaning"],
            ["Narrow AI", "Designed for specific tasks. It can perform those tasks effectively but lacks broad understanding."],
            ["Broad AI", "A midpoint between Narrow and General AI; handles a wider range of related tasks using domain-specific knowledge and data."],
            ["General AI", "A theoretical level at which machines could perform any intellectual task a human can. The handbook notes that current AI does not possess human-like abstract thinking, strategising and creativity."]
          ],
          callout: "Artificial Superintelligence (ASI) is discussed as a possible future development, not as a current capability."
        },
        {
          heading: "Types of Data",
          table: [
            ["Type", "Description", "Examples"],
            ["Structured", "Organised in rows and columns; straightforward to analyse.", "Names, dates, addresses, stock prices."],
            ["Unstructured", "Does not follow a predefined organisation.", "Images, text documents, comments, song lyrics."],
            ["Semi-structured", "Uses metadata to organise some characteristics, but is not fully tabular.", "A social-media video with hashtags."]
          ]
        },
        {
          heading: "Domains of AI",
          table: [
            ["Domain", "Input / focus", "Examples"],
            ["Statistical Data", "Numerical, categorical and alphanumeric data; finding patterns in datasets.", "Search recommendations, Google Maps history, shopping recommendations."],
            ["Natural Language Processing (NLP)", "Text and speech; processing human language.", "Translation, sentiment analysis, summarisation, speech recognition."],
            ["Computer Vision", "Images and videos; interpreting visual information.", "Object detection, image classification, facial recognition, medical imaging."]
          ]
        },
        {
          heading: "NLP, NLU and NLG",
          table: [
            ["Term", "Meaning"],
            ["NLP", "The broad field concerned with how computers work with human language."],
            ["NLU", "A subfield of NLP focused on understanding meaning, intent, information and sentiment."],
            ["NLG", "A subfield of NLP that generates readable human language from structured information."]
          ]
        },
        {
          heading: "Computer Vision: pixels and resolution",
          paragraphs: [
            "A digital image is a grid of tiny coloured dots called pixels. Each pixel contains information about colour and intensity.",
            "Resolution is expressed as the number of pixels along the width and height. An image of 1920 × 1080 has 1920 horizontal pixels and 1080 vertical pixels.",
            "Computers convert visual information into numerical representations. AI algorithms can learn patterns in these numbers to recognise objects."
          ]
        },
        {
          heading: "AI, Machine Learning and Deep Learning",
          paragraphs: [
            "Machine Learning (ML) is a subset of AI. It develops algorithms and models that allow computers to learn from data and make predictions or decisions without being explicitly programmed for every case.",
            "Deep Learning (DL) is an AI function based on multiple levels of calculations inspired by the human brain. It uses artificial neural networks to learn patterns from data."
          ],
          table: [
            ["Machine Learning", "Deep Learning"],
            ["Can work with smaller datasets in the comparison given by the handbook.", "Typically works with large datasets."],
            ["Can use lower-end machines.", "More dependent on high-end machines."],
            ["Often divides tasks into subtasks and combines results.", "Can solve problems end-to-end."],
            ["Takes less time to train in the handbook's comparison.", "Takes longer to train in the handbook's comparison."]
          ]
        },
        {
          heading: "Artificial Neural Networks",
          paragraphs: [
            "Artificial Neural Networks (ANNs) are inspired by the structure and connections of neurons in the human brain. They contain an input layer, one or more hidden layers and an output layer.",
            "If a node's output is above a specified threshold, the node is activated and passes data to the next layer. Otherwise, data is not passed forward.",
            "If the total number of layers, including input and output, is more than three, the network is called a Deep Neural Network."
          ]
        },
        {
          heading: "Types of Machine Learning",
          table: [
            ["Type", "Training data / method", "Goal"],
            ["Supervised Learning", "Labelled data, with correct outputs provided.", "Learn a mapping from inputs to outputs and predict unseen cases."],
            ["Unsupervised Learning", "Unlabelled data, without supplied correct outputs.", "Discover hidden patterns, clusters, associations or anomalies."],
            ["Reinforcement Learning", "An agent interacts with an environment and receives rewards or penalties.", "Learn actions that maximise cumulative reward."]
          ],
          callout: "Examples in the handbook: supervised — linear regression, logistic regression and decision trees; unsupervised — k-means and hierarchical clustering; reinforcement — Q-learning and deep Q-networks."
        },
        {
          heading: "Benefits and limitations of AI",
          table: [
            ["Benefits", "Limitations"],
            ["Increased efficiency and productivity.", "Job displacement and the need for retraining."],
            ["Improved data-driven decision-making.", "Bias, misuse, surveillance and manipulation concerns."],
            ["Enhanced innovation and creativity.", "Lack of explainability in some complex models."],
            ["Progress in science and healthcare.", "Data privacy and security concerns."]
          ]
        }
      ]
    },
    {
      id: 2,
      title: "Unlocking Your Future in AI",
      subtitle: "Explore AI careers, skills, tools and industries.",
      sections: [
        {
          heading: "The global demand for AI professionals",
          paragraphs: [
            "AI is used in everyday services, recommendations and systems across industries. As AI adoption expands, demand for people who can develop, manage and apply AI technologies also grows.",
            "AI may automate some traditional roles, but it also creates new career paths and specialisations. Opportunities exist in machine learning, NLP, robotics and data analytics."
          ]
        },
        {
          heading: "Common job roles in AI",
          table: [
            ["Role", "Main responsibility"],
            ["Machine Learning Engineer", "Develops scalable machine-learning models and systems."],
            ["Data Scientist", "Uses machine learning and predictive analytics to extract insights from datasets."],
            ["Business Intelligence Developer", "Designs and maintains datasets to analyse business and market trends."],
            ["Robotics Engineer", "Designs and maintains robots and robotic systems."],
            ["Software Engineer", "Builds and maintains software products, including AI applications."],
            ["NLP Engineer", "Works on language technologies such as voice assistants and speech recognition."],
            ["Computer Vision Engineer", "Develops systems that analyse and interpret images and videos."],
            ["AI Ethicist", "Addresses fairness, transparency, accountability and responsible use."],
            ["AI Consultant", "Advises organisations on how AI can address business challenges."]
          ]
        },
        {
          heading: "Technical skills",
          bullets: [
            "Knowledge of neural networks, machine learning and deep learning.",
            "Knowledge of big-data technologies and techniques.",
            "Familiarity with TensorFlow, SciPy and NumPy.",
            "Programming knowledge: Python, R, Java and C++.",
            "Mathematics: linear algebra, probability, statistics and signal processing."
          ]
        },
        {
          heading: "Soft skills",
          bullets: [
            "Communication — explaining technical concepts to non-technical people.",
            "Teamwork and collaboration.",
            "Problem-solving, decision-making and analytical thinking.",
            "Time management and organisation.",
            "Business understanding and critical thinking."
          ]
        },
        {
          heading: "Professional toolkit",
          table: [
            ["Tool / language", "Purpose described in the handbook"],
            ["Python", "Versatile language with libraries for advanced and scientific computing."],
            ["R", "Data collection, organisation, analysis and statistical functions."],
            ["Java", "Used for AI programming, neural networks and machine-learning solutions."],
            ["C++", "Flexible language used in procedural programming and hardware manipulation."],
            ["TensorFlow", "Open-source platform for developing AI applications."],
            ["SciPy and NumPy", "Scientific computing, mathematical operations and data manipulation."]
          ]
        },
        {
          heading: "AI opportunities across industries",
          table: [
            ["Industry", "Example roles"],
            ["Automobile", "Autonomous Vehicle Engineer, Simulation Engineer, Robotics Engineer."],
            ["Agriculture", "Precision Agriculture Specialist, Crop Yield Prediction Analyst, Livestock Monitoring Specialist."],
            ["Retail", "Inventory Management Specialist, Sales Forecasting Analyst, Customer Experience Designer."],
            ["Media", "Visual Effects Artist, Content Creator, Audience Analyst."],
            ["Information Technology", "Machine Learning Engineer, AI Software Developer, AI Infrastructure Specialist."],
            ["Healthcare", "Medical Imaging Analyst, Virtual Nurse Assistant, Drug Discovery Researcher."],
            ["Finance", "Quantitative Analyst, Fraud Detection Analyst, Financial Advisor."],
            ["Tourism", "Travel Recommendation Engine Developer, Customer Service Chatbot Developer, Itinerary Planner."],
            ["Banking", "Loan Approval Specialist, Fraud Detection Analyst, Financial Advisor."],
            ["Design", "Generative Design Assistant, AI-powered UX Designer, AI-powered Content Creator."]
          ]
        },
        {
          heading: "Learning resources mentioned in the handbook",
          bullets: [
            "News and blogs: Analytics Insight, Towards Data Science, KDnuggets, Data Science Central and Datanami.",
            "Learning platforms: IBM SkillsBuild, Kaggle, Udemy, freeCodeCamp, DataCamp, W3Schools and Codecademy.",
            "The handbook also lists IIT Madras' BS in Data Science and Applications and AICTE Digital Skilling as further exploration resources."
          ]
        }
      ]
    },
    {
      id: 3,
      title: "Python Programming",
      subtitle: "Python foundations, data structures, files and useful libraries.",
      sections: [
        {
          heading: "Python in AI",
          paragraphs: [
            "Python is a versatile programming language used in AI because it has reusable libraries and tools for scientific computing, data analysis and machine learning.",
            "A library is a collection of reusable modules or functions. It simplifies development by providing pre-written code for common tasks. A library must be imported before its functions are used."
          ]
        },
        {
          heading: "Working with dictionaries",
          paragraphs: [
            "A dictionary stores data as key-value pairs. It is useful when values need to be accessed through meaningful keys rather than only through numeric positions.",
            "The handbook demonstrates displaying values stored in a dictionary and using dictionaries as a source for creating tabular data."
          ],
          code: `student = {"name": "Asha", "mark": 92}\n\nprint(student["name"])\nprint(student["mark"])`
        },
        {
          heading: "CSV files",
          paragraphs: [
            "CSV stands for Comma Separated Values. It stores tabular data in rows and columns, with values separated by commas. Each line is a data record, and each record contains fields or columns.",
            "Python's csv module provides functionality to read and write tabular data. A file can be opened in reading mode ('r') or writing mode ('w'), and should be closed after use."
          ],
          code: `import csv\n\nfile = open("students.csv", "w", newline="")\nwriter = csv.writer(file)\nwriter.writerow(["rollno", "name", "mark"])\nwriter.writerow([12, "Kalesh", 480])\nfile.close()\n\nfile = open("students.csv", "r")\nreader = csv.reader(file)\nfor record in reader:\n    print(record)\nfile.close()`
        },
        {
          heading: "Introducing NumPy",
          paragraphs: [
            "NumPy stands for Numerical Python. It is a general-purpose array-processing package used for numerical computing.",
            "Its ndarray is an N-dimensional array. NumPy arrays are homogeneous, meaning their elements have the same data type. They can contain numerical types such as integers and floating-point values.",
            "NumPy can be used to store and efficiently calculate totals, averages, highest values and lowest values in datasets."
          ],
          code: `pip install numpy\n\nimport numpy as np\nscores = np.array([78, 85, 92, 69])\nprint(scores.mean())\nprint(scores.max())`
        },
        {
          heading: "Introducing Pandas",
          paragraphs: [
            "Pandas is a Python library for data manipulation and analysis. It is particularly well suited to tabular data such as spreadsheets or SQL tables. It is built on top of NumPy.",
            "A Series is a one-dimensional labelled array. A DataFrame is a two-dimensional labelled data structure with rows and columns. Columns can contain different data types."
          ],
          table: [
            ["Structure", "Description"],
            ["Series", "One-dimensional sequence of values with index labels."],
            ["DataFrame", "Two-dimensional table with row and column labels."]
          ],
          code: `pip install pandas\n\nimport pandas as pd\n\nmarks = {\n    "Name": ["Asha", "Ravi"],\n    "AI": [92, 85]\n}\nresult = pd.DataFrame(marks)\nprint(result)`
        },
        {
          heading: "DataFrame operations",
          bullets: [
            "Dictionary keys become column labels when a DataFrame is created from a list of dictionaries.",
            "NaN (Not a Number) can appear when a corresponding value is missing.",
            "DataFrame.loc[] accesses data using labels; DataFrame.iloc[] accesses data using index positions.",
            "DataFrame.drop() removes rows or columns. Axis 0 refers to rows and axis 1 refers to columns.",
            "isnull() identifies missing values; dropna() removes rows with missing values; fillna() replaces missing values.",
            "Useful attributes: index, columns, dtypes, values and shape.",
            "head(n) displays the first n rows; tail(n) displays the last n rows.",
            "read_csv() imports a CSV file into a DataFrame; to_csv() exports a DataFrame to a CSV file."
          ],
          code: `import pandas as pd\n\ndf = pd.read_csv("students.csv")\nprint(df.head(2))\nprint(df.shape)\nprint(df.isnull())\ndf = df.fillna(0)\ndf.to_csv("result.csv", index=False)`
        },
        {
          heading: "Scikit-learn and the Iris dataset",
          paragraphs: [
            "Scikit-learn (sklearn) provides tools for machine learning and statistical modelling. Its features include supervised and unsupervised algorithms, model selection, evaluation and validation.",
            "The Iris dataset contains measurements of iris flowers: sepal length, sepal width, petal length and petal width. The three species are setosa, versicolor and virginica.",
            "The handbook describes X as the feature vectors (input data) and y as the target variable (the output to be predicted)."
          ],
          code: `pip install scikit-learn\n\nfrom sklearn.datasets import load_iris\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neighbors import KNeighborsClassifier\n\niris = load_iris()\nX = iris.data\ny = iris.target\n\nX_train, X_test, y_train, y_test = train_test_split(\n    X, y, test_size=0.2, random_state=1\n)\n\nknn = KNeighborsClassifier(n_neighbors=3)\nknn.fit(X_train, y_train)\ny_pred = knn.predict(X_test)`
        },
        {
          heading: "Training and testing data",
          paragraphs: [
            "A dataset is commonly divided into a training set and a testing set. The training set is used to train the model; the testing set is used to test it.",
            "The handbook gives 80:20 as a common split: 80% for training and 20% for testing. In train_test_split(), test_size=0.2 assigns 20% to testing. random_state makes the split reproducible."
          ]
        }
      ]
    },
    {
      id: 4,
      title: "Introduction to Capstone Project",
      subtitle: "Solve a real-world problem through problem decomposition and Design Thinking.",
      sections: [
        {
          heading: "What is a Capstone Project?",
          paragraphs: [
            "A Capstone Project gives students an opportunity to integrate their knowledge, research real-world situations, exchange viewpoints and develop a solution to a problem.",
            "It encourages critical thinking, creativity, teamwork, research, communication and practical problem-solving."
          ]
        },
        {
          heading: "Before developing an AI solution",
          paragraphs: [
            "A fundamental question to ask before beginning an AI development journey is whether the problem is suitable for an AI-based solution. The problem must be understood before choosing an approach or writing code.",
            "The handbook introduces problem categories such as classification, regression, anomaly detection and recommendation."
          ]
        },
        {
          heading: "Problem decomposition",
          bullets: [
            "Understand the problem and restate it clearly.",
            "Break the problem into a few large pieces.",
            "Break complicated pieces into smaller pieces.",
            "Take one issue at a time and try to find a solution."
          ],
          callout: "Example from the handbook: a traffic problem can be split into bad roads, accidents, office hours, rash driving, inappropriate signals and overcrowded areas. Rash driving can then be divided into overspeeding, inexperienced drivers and careless driving."
        },
        {
          heading: "Critical and creative thinking",
          table: [
            ["Critical thinking", "Creative thinking"],
            ["Analysing a situation and making a judgement based on facts and data.", "Coming up with new ideas or solutions."]
          ],
          paragraphs: [
            "Both skills help people ask questions, gather and assess information, brainstorm ideas and form well-reasoned conclusions. The handbook introduces Design Thinking as a systematic approach for addressing complex problems."
          ]
        },
        {
          heading: "The five stages of Design Thinking",
          table: [
            ["Stage", "Purpose"],
            ["1. Empathize", "Understand the user and the problem from the user's perspective through observation, interaction or imagination."],
            ["2. Define", "Use the information gathered to state the challenge in a human-centred way."],
            ["3. Ideate", "Generate many possible ideas and solutions."],
            ["4. Prototype", "Create a quick, simple model of a possible solution."],
            ["5. Test", "Show the prototype to users, collect feedback and learn what needs improvement."]
          ]
        },
        {
          heading: "Empathy maps",
          paragraphs: [
            "An empathy map helps a team understand users' needs and behaviour. It can help create a persona or general representation of a user.",
            "The four quadrants are Says, Thinks, Does and Feels."
          ],
          table: [
            ["Quadrant", "What it records"],
            ["Says", "What the user says aloud."],
            ["Thinks", "The user's thoughts about the problem."],
            ["Does", "The user's actions."],
            ["Feels", "The user's emotional state."]
          ]
        },
        {
          heading: "Define: the 5W1H method",
          table: [
            ["Question", "What it helps establish"],
            ["Who?", "Who experiences the problem?"],
            ["What?", "What exactly is the problem?"],
            ["When?", "When does it occur?"],
            ["Where?", "Where does it occur?"],
            ["Why?", "Why does it happen?"],
            ["How?", "How might it be solved?"]
          ]
        },
        {
          heading: "Ideation techniques",
          table: [
            ["Technique", "Description"],
            ["Brainstorm", "A group generates ideas together, building on one another's suggestions."],
            ["Brain dump", "An individual writes down their thoughts and ideas."],
            ["Brainwriting", "Participants write ideas and pass them to others, who add to them."]
          ],
          paragraphs: [
            "During ideation, the initial focus is on generating many ideas rather than judging them. Storyboarding or a visual mock-up can help communicate an idea."
          ]
        },
        {
          heading: "Prototype and test",
          paragraphs: [
            "A prototype is a simple model designed to address a user's problem. It may be a drawing, poster, role-play, homemade gadget or 3D-printed product.",
            "Testing allows designers to receive feedback from end users. Testing and prototyping can happen in parallel, and feedback can lead to further improvement."
          ]
        },
        {
          heading: "Sustainable Development Goals (SDGs)",
          paragraphs: [
            "The United Nations has announced 17 Sustainable Development Goals. Sustainable development meets present needs without compromising the ability of future generations to meet their own needs.",
            "Students can select problems aligned with SDGs and explore possible AI solutions. The handbook gives examples such as Zero Hunger, good health and well-being, gender equality, renewable energy, education and safe cities."
          ]
        },
        {
          heading: "Project abstract format",
          bullets: [
            "Project name.",
            "Team members' names.",
            "Problem selection and its SDG alignment.",
            "Users affected by the problem.",
            "Empathize — create an empathy map.",
            "Define — answer 5W1H and write a problem statement.",
            "Ideate — brainstorm ideas.",
            "Prototype — create a simple model.",
            "Test — collect user feedback (optional at this stage)."
          ]
        }
      ]
    },
    {
      id: 5,
      title: "Data Literacy — Data Collection to Data Analysis",
      subtitle: "Collect, explore, analyse, represent and prepare data.",
      sections: [
        {
          heading: "What is Data Literacy?",
          paragraphs: [
            "Data is a representation of facts or instructions about an entity that can be processed or communicated by humans or machines.",
            "Data literacy means being able to find and use data effectively. It includes collecting, organising, checking quality, analysing, understanding results and using data ethically.",
            "AI is data-driven. Data must be collected, organised and analysed properly so that it is valid and appropriate for an AI model."
          ]
        },
        {
          heading: "Data collection",
          paragraphs: [
            "Data collection records events so that analysis can reveal recurring patterns. These patterns can help build predictive models using machine-learning algorithms.",
            "The amount of data required depends on the number of features and the complexity of the model. Diversity is important because the data should cover the scenarios in which the model will be used.",
            "The handbook identifies two main sources: primary and secondary."
          ]
        },
        {
          heading: "Primary sources of data",
          table: [
            ["Method", "Description"],
            ["Survey", "Collecting information from a population using interviews, questionnaires or online forms."],
            ["Interview", "Direct communication with individuals or groups; can be structured, semi-structured or unstructured."],
            ["Observation", "Watching and recording behaviours or events as they occur."],
            ["Experiment", "Manipulating variables to observe their effects and study cause-and-effect relationships."],
            ["Marketing campaign data", "Using customer data to predict behaviour and optimise campaign performance."],
            ["Questionnaire", "A survey tool containing questions; can gather quantitative or qualitative information."]
          ]
        },
        {
          heading: "Secondary sources of data",
          table: [
            ["Method", "Description / example"],
            ["Social media data tracking", "Collecting posts, comments and interactions from social platforms."],
            ["Web scraping", "Using automated tools to extract specific content from websites."],
            ["Satellite data tracking", "Using satellite information about Earth's surface and atmosphere."],
            ["Online data platforms", "Using existing datasets from platforms such as Kaggle and GitHub."]
          ]
        },
        {
          heading: "Exploring data and levels of measurement",
          paragraphs: [
            "Exploring data means getting to know its values: whether they are typical, unusual, spread out or extreme. It also helps identify problems that could affect conclusions.",
            "The handbook divides levels of measurement into qualitative and quantitative data. Qualitative data may be nominal or ordinal. Quantitative data may be discrete or continuous, and its measurement levels include interval and ratio."
          ],
          table: [
            ["Level", "Key property", "Example"],
            ["Nominal", "Categories with no meaningful order or ranking.", "Eye colour, yes/no responses, smartphone brands."],
            ["Ordinal", "Categories have an order, but the differences between ranks cannot be measured.", "Service ratings such as excellent, good, satisfactory."],
            ["Interval", "Ordered values with measurable differences, but no absolute zero.", "Temperature in Celsius or Fahrenheit."],
            ["Ratio", "Has an absolute zero; ratios are meaningful.", "Weight and scores."]
          ],
          callout: "Remember: nominal = names; ordinal = order; interval = equal differences but no absolute zero; ratio = equal differences and a meaningful zero."
        },
        {
          heading: "Measures of central tendency",
          paragraphs: [
            "Central tendency summarises a dataset using a single value that represents its distribution. The handbook introduces mean, median and mode."
          ],
          table: [
            ["Measure", "Meaning", "Useful when"],
            ["Mean", "Sum of values divided by the number of observations.", "Values are relatively evenly spread and there are no exceptional highs or lows."],
            ["Median", "The middle value after arranging the data.", "Data contains exceptionally high or low values; it is also useful for ordinal data."],
            ["Mode", "The value that occurs most frequently.", "The most common or popular value is important."]
          ],
          callout: "For grouped data, the handbook gives the mean formula as M = Σfx / n, where f is frequency, x is the score and n is the total number of cases."
        },
        {
          heading: "Variance and standard deviation",
          paragraphs: [
            "Variance and standard deviation measure dispersion — how spread out values are around the centre.",
            "Variance is calculated by finding deviations from the mean, squaring them and averaging the squared deviations. Standard deviation is the square root of variance.",
            "A small variance or standard deviation means values tend to be close to the mean. A high value indicates greater spread."
          ]
        },
        {
          heading: "Data representation and visualisation",
          paragraphs: [
            "Data representation presents large volumes of data compactly so that important information can be interpreted more easily.",
            "Non-graphical techniques include tabular and case forms. Graphical techniques use visual forms such as charts and graphs. The handbook introduces line graphs, bar diagrams, histograms, scatter plots and pie diagrams."
          ],
          table: [
            ["Visualisation", "Best used for"],
            ["Line graph", "Showing trends and changes in continuous data, often over time."],
            ["Bar graph", "Comparing values across categories."],
            ["Histogram", "Showing the frequency distribution of numerical values grouped into bins."],
            ["Scatter plot", "Showing relationships or correlations between two numerical variables."],
            ["Pie chart", "Showing proportions or percentages of a whole; the handbook recommends keeping categories limited for clarity."]
          ]
        },
        {
          heading: "Python tools for statistics and visualisation",
          paragraphs: [
            "The statistics library provides mean(), median(), mode(), variance() and stdev().",
            "Matplotlib is a Python library for creating plots. pyplot provides a convenient interface for drawing charts."
          ],
          code: `import statistics\n\nvalues = [5, 10, 15, 20, 30]\nprint(statistics.mean(values))\nprint(statistics.median(values))\nprint(statistics.mode(values))`
        },
        {
          heading: "Matplotlib essentials",
          bullets: [
            "Install using: pip install matplotlib",
            "Import using: import matplotlib.pyplot as plt",
            "title() adds a chart title.",
            "xlabel() and ylabel() label the axes.",
            "xlim() and ylim() set axis limits.",
            "xticks() and yticks() set tick marks.",
            "show() displays the graph.",
            "savefig() saves a graph to a specified location.",
            "figure(figsize=(width, height)) sets the figure size.",
            "plot() draws a line graph; bar() draws a bar chart; hist() draws a histogram; scatter() draws a scatter plot; pie() draws a pie chart."
          ]
        },
        {
          heading: "Matrices",
          paragraphs: [
            "A matrix is a rectangular arrangement of values in rows and columns. The handbook introduces matrices as a way of representing data such as images.",
            "A digital image can be represented numerically, with pixel values arranged in a grid. This allows a computer to process the image as data."
          ]
        },
        {
          heading: "Data preprocessing and modelling",
          paragraphs: [
            "Data must be prepared so that it is suitable for a model. The handbook introduces data preprocessing as part of preparing data for analysis and modelling.",
            "Data quality, missing values and the suitability of collected information matter because poor input data can affect the conclusions or predictions produced by a model."
          ]
        }
      ]
    }
  ],

  flashcards: [
    [1,"What is Artificial Intelligence?","The ability of a machine to learn patterns and make predictions."],
    [1,"What happened at the Dartmouth Conference?","In 1956, it marked the birth of AI as a field; John McCarthy coined the term Artificial Intelligence."],
    [1,"What is Narrow AI?","AI designed to perform specific tasks, without broad general understanding."],
    [1,"What are the three types of data?","Structured, unstructured and semi-structured."],
    [1,"What does NLP focus on?","Processing text and speech so computers can work with human language."],
    [1,"What is the difference between NLU and NLG?","NLU focuses on understanding language; NLG focuses on generating language."],
    [1,"What are the three main types of machine learning?","Supervised, unsupervised and reinforcement learning."],
    [1,"What is supervised learning?","Learning from labelled data containing the correct outputs."],
    [1,"What is reinforcement learning?","An agent learns by interacting with an environment and receiving rewards or penalties."],
    [2,"Name three AI career roles.","Examples: Machine Learning Engineer, Data Scientist and Robotics Engineer."],
    [2,"Name four technical skills useful in AI.","Machine learning, neural networks, programming, statistics and mathematics are examples."],
    [2,"What does an AI Ethicist work on?","Fairness, transparency, accountability and responsible use of AI."],
    [2,"What is TensorFlow?","An open-source machine-learning platform for developing AI applications."],
    [3,"What is a Python library?","A collection of reusable modules or functions."],
    [3,"What does CSV stand for?","Comma Separated Values."],
    [3,"What is NumPy?","A Python library for numerical computing and array processing."],
    [3,"What is a Pandas Series?","A one-dimensional labelled array."],
    [3,"What is a DataFrame?","A two-dimensional labelled data structure with rows and columns."],
    [3,"What is the difference between loc and iloc?","loc accesses by labels; iloc accesses by integer positions."],
    [3,"What is the common training/testing split in the handbook?","80% training and 20% testing."],
    [4,"What are the five stages of Design Thinking?","Empathize, Define, Ideate, Prototype and Test."],
    [4,"What are the four empathy-map quadrants?","Says, Thinks, Does and Feels."],
    [4,"What does 5W1H stand for?","Who, What, When, Where, Why and How."],
    [4,"What is brainwriting?","Participants write ideas and pass them to others, who add to them."],
    [4,"What is a prototype?","A simple model of a possible solution, created for feedback and testing."],
    [4,"What is problem decomposition?","Breaking a complex problem into smaller, manageable parts."],
    [5,"What is data literacy?","The ability to find and use data effectively, including collecting, organising, checking, analysing and interpreting it ethically."],
    [5,"What are the two main sources of data?","Primary and secondary sources."],
    [5,"What is nominal data?","Categorical data with no meaningful order."],
    [5,"What is ordinal data?","Categorical data with an order, but without measurable differences between ranks."],
    [5,"What is interval data?","Ordered data with measurable differences but no absolute zero."],
    [5,"What is ratio data?","Data with a meaningful absolute zero, allowing ratios to be calculated."],
    [5,"What is the median?","The middle value after arranging the data."],
    [5,"What does standard deviation measure?","The spread of values around the mean."],
    [5,"Which graph is useful for comparing categories?","A bar graph."],
    [5,"Which graph shows a relationship between two numerical variables?","A scatter plot."]
  ],

  questions: [
    [1,"Which year is associated with the Dartmouth Conference?",["1950","1956","1960","1980"],1,"The Dartmouth Conference in 1956 marked the birth of AI as a field."],
    [1,"Which type of data is organised in rows and columns?",["Unstructured","Semi-structured","Structured","Visual"],2,"Structured data is organised in rows and columns."],
    [1,"Which AI domain works with images and videos?",["NLP","Computer Vision","Statistical Data","Data Entry"],1,"Computer Vision interprets visual information."],
    [1,"Which subfield focuses on understanding meaning in language?",["NLG","NLU","CSV","ANN"],1,"Natural Language Understanding focuses on meaning, intent and sentiment."],
    [1,"Which learning type uses labelled data?",["Unsupervised","Reinforcement","Supervised","Deep"],2,"Supervised learning uses labelled input-output examples."],
    [1,"Which learning type uses rewards and penalties?",["Supervised","Unsupervised","Reinforcement","Regression"],2,"Reinforcement learning learns through interaction and feedback."],
    [1,"What is the output layer's role in a neural network?",["Receives input","Produces output","Stores CSV files","Removes hidden layers"],1,"The output layer provides the network's output."],
    [1,"Which is a limitation of AI?",["Efficiency","Improved analysis","Data privacy concerns","Innovation"],2,"Data privacy and security are concerns associated with AI."],
    [2,"Which role specialises in speech recognition and language technologies?",["NLP Engineer","Robotics Engineer","BI Developer","Simulation Engineer"],0,"NLP Engineers specialise in human language processing."],
    [2,"Which is a soft skill?",["Linear algebra","Python","Communication","TensorFlow"],2,"Communication is a soft skill."],
    [2,"Which tool is an open-source machine-learning platform?",["TensorFlow","CSV","HTML","PowerPoint"],0,"The handbook describes TensorFlow as an open-source ML platform."],
    [2,"Which role addresses fairness and accountability in AI?",["AI Ethicist","Data Entry Operator","Simulation Engineer","Sales Analyst"],0,"AI Ethicists address ethical considerations in AI."],
    [3,"What does CSV stand for?",["Computer Stored Values","Comma Separated Values","Column System Variables","Common Statistical Values"],1,"CSV stands for Comma Separated Values."],
    [3,"Which library is used for numerical array computing?",["Pandas","NumPy","Matplotlib","CSV"],1,"NumPy provides the ndarray structure for numerical computing."],
    [3,"A Pandas Series is:",["Two-dimensional","One-dimensional","A chart","A file format"],1,"A Series is a one-dimensional labelled array."],
    [3,"Which method accesses DataFrame elements using labels?",["iloc[]","loc[]","head[]","shape[]"],1,"loc[] accesses elements using labels."],
    [3,"Which method identifies missing values?",["isnull()","to_csv()","tail()","fit()"],0,"isnull() checks for missing values."],
    [3,"What is the common training/testing split described?",["50:50","60:40","80:20","90:10"],2,"The handbook gives 80% training and 20% testing as a common split."],
    [3,"Which method trains a KNN classifier?",["predict()","fit()","read_csv()","show()"],1,"fit() trains the classifier using the training data."],
    [4,"Which is the first stage of Design Thinking?",["Define","Ideate","Empathize","Prototype"],2,"Design Thinking begins with Empathize."],
    [4,"Which empathy-map quadrant records a user's actions?",["Says","Thinks","Does","Feels"],2,"Does records the user's actions."],
    [4,"Which method uses Who, What, When, Where, Why and How?",["5W1H","SWOT","CSV","KNN"],0,"5W1H helps define a problem."],
    [4,"Which ideation method is individual idea generation?",["Brain dump","Testing","Prototyping","Observation"],0,"Brain dump is similar to brainstorming but done individually."],
    [4,"What is the purpose of testing a prototype?",["Avoid user feedback","Collect feedback","Skip the problem","Replace empathy"],1,"Testing provides feedback from end users."],
    [4,"How many SDGs are mentioned in the handbook?",["5","10","17","20"],2,"The handbook describes 17 Sustainable Development Goals."],
    [5,"Which is a primary data collection method?",["Web scraping","Survey","Kaggle dataset","Satellite archive"],1,"Surveys are a primary source of data."],
    [5,"Which is a secondary data source method?",["Experiment","Interview","Web scraping","Observation"],2,"Web scraping extracts existing information from websites."],
    [5,"Which measurement level has no meaningful order?",["Ordinal","Nominal","Interval","Ratio"],1,"Nominal data consists of categories without meaningful order."],
    [5,"Which measurement level has an absolute zero?",["Nominal","Ordinal","Interval","Ratio"],3,"Ratio data has a meaningful absolute zero."],
    [5,"Which measure is less affected by extreme values?",["Mean","Median","Range","Variance"],1,"The median is useful when data contains unusually high or low values."],
    [5,"Which measure gives the most frequent value?",["Mean","Median","Mode","Standard deviation"],2,"Mode is the most frequently occurring value."],
    [5,"Which graph is used for categorical comparisons?",["Bar graph","Scatter plot","Line graph","Histogram"],0,"Bar graphs compare values across categories."],
    [5,"Which Python library is used for plotting?",["NumPy","Matplotlib","CSV","Sklearn"],1,"Matplotlib is used for data visualisation."],
    [5,"Which function draws a histogram in pyplot?",["plot()","bar()","hist()","pie()"],2,"hist() draws a histogram."],
    [5,"What does standard deviation measure?",["Central value","Spread around mean","Number of categories","Missing values"],1,"Standard deviation measures dispersion around the mean."]
  ],

  maps: [
    { unit:1, title:"AI for Everyone", nodes:["Artificial Intelligence","Evolution","1950: Turing Test","1956: Dartmouth","Types of AI","Narrow · Broad · General","Domains","Statistical Data · NLP · Vision","Machine Learning","Supervised · Unsupervised · Reinforcement","Deep Learning","Neural Networks","Benefits","Efficiency · Decisions · Innovation","Limitations","Bias · Privacy · Explainability · Jobs"] },
    { unit:2, title:"Future in AI", nodes:["AI Careers","Job Roles","ML Engineer · Data Scientist","Robotics · NLP · Vision","AI Ethicist · Consultant","Technical Skills","Programming · Mathematics · ML","Soft Skills","Communication · Teamwork · Problem-solving","Tools","Python · R · Java · C++","Libraries","TensorFlow · SciPy · NumPy","Industries","Health · Finance · Retail · Agriculture"] },
    { unit:3, title:"Python Programming", nodes:["Python","Libraries","CSV","Read · Write · Close","NumPy","ndarray · Numerical computing","Pandas","Series · DataFrame","DataFrame Operations","loc · iloc · drop · isnull","Scikit-learn","Iris dataset · KNN","Model Split","Training 80% · Testing 20%"] },
    { unit:4, title:"Capstone Project", nodes:["Capstone Project","Understand the problem","Problem decomposition","Break into smaller tasks","Design Thinking","Empathize","Says · Thinks · Does · Feels","Define","5W1H","Ideate","Brainstorm · Brain dump · Brainwriting","Prototype","Simple model","Test","User feedback","SDGs","17 goals"] },
    { unit:5, title:"Data Literacy", nodes:["Data Literacy","Find · Collect · Organise · Analyse","Data Collection","Primary Sources","Survey · Interview · Observation · Experiment","Secondary Sources","Web scraping · Social media · Satellite · Platforms","Measurement","Nominal · Ordinal · Interval · Ratio","Statistics","Mean · Median · Mode","Dispersion","Variance · Standard deviation","Visualisation","Line · Bar · Histogram · Scatter · Pie","Python Tools","Statistics · Matplotlib · Pandas"] }
  ],

  achievements: [
    ["First steps","Open your first unit.", "✧", s => s.visited.length >= 1],
    ["Curious mind","Open all five units.", "⌘", s => s.visited.length >= 5],
    ["Recall ready","Complete five flashcards.", "▧", s => s.flashSeen >= 5],
    ["Quiz starter","Answer five quiz questions.", "✳", s => s.answered >= 5],
    ["Sharp thinker","Get ten quiz answers correct.", "◇", s => s.correct >= 10],
    ["Resilient learner","Retry a question from your mistakes.", "↗", s => s.retried >= 1],
    ["Focus mode","Complete one focus session.", "◷", s => s.focusSessions >= 1],
    ["Knowledge builder","Earn 100 XP.", "✦", s => s.xp >= 100]
  ]
};

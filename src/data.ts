export type Lesson = {
  id: string
  title: string
  duration: string
  objective: string
  explanation: string[]
  activity: string
  reflection: string
}

export type Module = { id: string; title: string; summary: string; lessons: Lesson[] }
export type Course = {
  id: string
  title: string
  category: string
  level: 'Beginner' | 'Intermediate'
  duration: string
  description: string
  icon: string
  accent: string
  outcome: string
  modules: Module[]
}

const lesson = (id: string, title: string, duration: string, objective: string, explanation: string[], activity: string, reflection: string): Lesson => ({ id, title, duration, objective, explanation, activity, reflection })
const makeModule = (id: string, title: string, summary: string, lessons: Lesson[]): Module => ({ id, title, summary, lessons })

export const courses: Course[] = [
  {
    id: 'coding-foundations', title: 'Coding Foundations', category: 'Technology', level: 'Beginner', duration: '2.5 hours', icon: '⌘', accent: 'lavender',
    description: 'Understand how websites work and build your first small interactive page.', outcome: 'Create a simple personal webpage using HTML, CSS and JavaScript.',
    modules: [
      makeModule('web-basics', 'How the web works', 'Learn the building blocks behind a website.', [
        lesson('web-1', 'Websites, browsers and code', '8 min', 'Describe what a browser does and how HTML, CSS and JavaScript work together.', ['A browser requests website files and displays the result.','HTML gives a page its structure, CSS controls its presentation, and JavaScript adds behaviour.','A webpage is usually made from many small, understandable pieces.'], 'Write one sentence explaining the job of HTML, CSS and JavaScript.', 'Which of the three technologies would you use to change a button colour?'),
        lesson('web-2', 'Your first HTML structure', '10 min', 'Recognise the basic structure of an HTML document.', ['HTML elements are written with tags, such as <h1> and <p>.','Headings organise information. Paragraphs contain supporting text.','Semantic elements such as <main> and <nav> make structure clearer.'], 'Plan a page with one main heading, two subheadings and a short paragraph under each.', 'How does a clear heading structure help a reader?'),
      ]),
      makeModule('html-content', 'Build with HTML', 'Structure accessible page content.', [
        lesson('html-1', 'Links and images', '9 min', 'Add meaningful links and image descriptions.', ['Use an anchor element for navigation.','Images that communicate information should have useful alternative text.','Link text should explain where the link goes.'], 'Draft a link to a learning resource and write useful alternative text for a course image.', 'Why is “click here” less useful than a descriptive link?'),
        lesson('html-2', 'Forms and labels', '10 min', 'Explain how form labels help users complete inputs.', ['A label tells users what information belongs in a field.','Use the correct input type where possible, such as email.','A form should explain errors in clear language.'], 'Sketch a sign-up form with a display name and email field, each with a visible label.', 'What could make a form difficult to use with a keyboard?'),
      ]),
      makeModule('css-style', 'Style with CSS', 'Make a page readable and responsive.', [
        lesson('css-1', 'Selectors and properties', '10 min', 'Connect CSS selectors to the elements they style.', ['A selector targets elements.','A declaration pairs a property with a value.','Consistent spacing, contrast and type sizes improve readability.'], 'Write a style plan for a card: background, padding, border radius and heading size.', 'Why should visual consistency matter across a website?'),
        lesson('css-2', 'Responsive layouts', '12 min', 'Describe how a layout adapts to different screen widths.', ['Responsive layouts adapt to the available space.','Flexible widths and grid or flex layouts help content rearrange.','Test at narrow and wide viewport sizes.'], 'Draw a course card layout for a phone and a desktop screen.', 'Which content should remain easiest to find on a small screen?'),
      ]),
      makeModule('js-interaction', 'JavaScript interactions', 'Add simple behaviour and test it.', [
        lesson('js-1', 'Values and functions', '12 min', 'Explain variables and functions at a beginner level.', ['Variables give names to values.','Functions group instructions that can be reused.','Clear names make code easier to understand.'], 'Describe a function called showWelcome that displays a greeting.', 'What makes a function name understandable?'),
        lesson('js-2', 'Events and debugging', '12 min', 'Explain how an event can trigger an action.', ['A click is an event.','An event handler responds when that event occurs.','Debugging means finding and fixing the cause of unexpected behaviour.'], 'List three checks you would make if a button did not respond.', 'Why should you test both the expected and unexpected inputs?'),
      ]),
    ],
  },
  {
    id: 'english-communication', title: 'English Communication', category: 'English Language', level: 'Beginner', duration: '2 hours', icon: 'Aa', accent: 'peach',
    description: 'Strengthen reading, vocabulary, writing and everyday communication.', outcome: 'Write a clear paragraph and explain your ideas with confidence.',
    modules: [
      makeModule('reading-skills', 'Reading for meaning', 'Find main ideas and supporting evidence.', [
        lesson('read-1', 'Main idea and details', '8 min', 'Identify a text’s central idea and supporting details.', ['The main idea is the central point a text communicates.','Supporting details explain, illustrate or provide evidence for that point.','A useful summary keeps the central meaning and removes unnecessary detail.'], 'Choose a short article and write its main idea in one sentence, followed by two supporting details.', 'Which detail best supports the main idea, and why?'),
        lesson('read-2', 'Inference and evidence', '10 min', 'Make an inference and support it with evidence.', ['An inference combines clues from a text with what you already know.','Evidence should come from the text, not just personal opinion.','Explain how the evidence supports your interpretation.'], 'Write one inference about a character or situation and identify the clue that supports it.', 'How is an inference different from a guess?'),
      ]),
      makeModule('vocabulary', 'Vocabulary in context', 'Understand and use new words accurately.', [
        lesson('vocab-1', 'Context clues', '8 min', 'Use surrounding words to work out an unfamiliar word.', ['A definition clue explains a word directly.','An example clue provides a situation that illustrates meaning.','Check a dictionary when the context is not enough.'], 'Find an unfamiliar word in a text and list two clues that help explain it.', 'What would you do if two possible meanings seemed reasonable?'),
        lesson('vocab-2', 'Precise word choice', '9 min', 'Choose words that communicate a precise meaning.', ['Specific verbs often make writing clearer.','Avoid repeating the same vague word when a more exact word fits.','Choose vocabulary for the audience and purpose.'], 'Replace three vague words in a paragraph with more precise alternatives.', 'How can word choice change the tone of a message?'),
      ]),
      makeModule('writing', 'Clear paragraph writing', 'Organise ideas into a coherent paragraph.', [
        lesson('write-1', 'Topic sentences', '9 min', 'Write a topic sentence that guides a paragraph.', ['A topic sentence introduces the paragraph’s main point.','Supporting sentences explain the point with reasons or examples.','A concluding sentence can connect the details back to the main idea.'], 'Write a topic sentence about why learning a new skill is useful.', 'Does every supporting sentence connect to your topic sentence?'),
        lesson('write-2', 'Revise and edit', '10 min', 'Distinguish revising ideas from editing conventions.', ['Revision improves meaning, organisation and clarity.','Editing checks grammar, spelling and punctuation.','Reading aloud can reveal awkward or unclear sentences.'], 'Review a paragraph twice: first for meaning and organisation, then for spelling and punctuation.', 'Which revision made the biggest improvement?'),
      ]),
      makeModule('speaking-listening', 'Speaking and listening', 'Communicate thoughtfully with others.', [
        lesson('listen-1', 'Active listening', '8 min', 'Use listening behaviours that show attention.', ['Listen to understand rather than preparing your reply too early.','Ask a relevant follow-up question.','Paraphrase key points to check your understanding.'], 'Create two follow-up questions for someone explaining a new idea.', 'How can paraphrasing prevent misunderstandings?'),
        lesson('listen-2', 'Explain an idea clearly', '10 min', 'Organise a short spoken explanation.', ['Start with the point you want the listener to understand.','Give one or two supporting examples.','Finish by restating the key message.'], 'Prepare a one-minute explanation of a skill you would like to learn.', 'What would you change for a younger audience?'),
      ]),
    ],
  },
  {
    id: 'public-speaking', title: 'Public Speaking Essentials', category: 'Communication', level: 'Beginner', duration: '2 hours', icon: '◉', accent: 'mint',
    description: 'Plan presentations, structure a message and speak to an audience.', outcome: 'Deliver a short, organised presentation with a clear message.',
    modules: [
      makeModule('speech-structure', 'Structure your message', 'Give your presentation a clear beginning, middle and end.', [
        lesson('speech-1', 'Know your purpose', '8 min', 'Identify the purpose and audience of a presentation.', ['A presentation may inform, persuade or explain.','Audience knowledge helps you choose examples and vocabulary.','One clear central message keeps the presentation focused.'], 'Write the purpose and intended audience for a two-minute talk about a hobby.', 'What information might your audience already know?'),
        lesson('speech-2', 'Opening and closing', '9 min', 'Create an opening that introduces the topic and a closing that reinforces it.', ['An opening gives the audience a reason to pay attention.','A closing brings the main message together.','Avoid introducing a completely new argument in the final sentence.'], 'Draft an opening sentence and a closing sentence for a short talk.', 'Do the opening and closing support the same central message?'),
      ]),
      makeModule('delivery', 'Voice and delivery', 'Use pace, volume and pauses effectively.', [
        lesson('delivery-1', 'Pace and pauses', '8 min', 'Explain how pace and pauses affect understanding.', ['Speaking too quickly can make ideas difficult to follow.','Pauses give listeners time to process important points.','Practise with a timer, but prioritise clarity over speed.'], 'Mark two places in a short script where a pause would help.', 'Which sentence deserves extra time for the audience to understand?'),
        lesson('delivery-2', 'Clear vocal delivery', '9 min', 'Identify practical ways to make speech easier to hear.', ['Use a volume that reaches the room without shouting.','Pronounce key terms carefully.','Vary emphasis to highlight important ideas.'], 'Read a short paragraph aloud and underline the words that carry the main message.', 'How would you adjust your voice in a large room?'),
      ]),
      makeModule('visual-support', 'Present with visuals', 'Use slides and visual aids to support a message.', [
        lesson('visual-1', 'Simple slide design', '9 min', 'Recognise readable and focused slide design.', ['One main idea per slide makes information easier to scan.','Use readable text and strong contrast.','Visuals should support the speaker, not compete with the message.'], 'Plan three slides for a short presentation using a title and no more than three key points per slide.', 'What could you remove from a crowded slide?'),
        lesson('visual-2', 'Use evidence responsibly', '10 min', 'Choose evidence and credit its source.', ['Use sources that are relevant and trustworthy.','Check dates and authorship when possible.','Credit images, quotations and data according to their licence and source requirements.'], 'Find one claim that would benefit from evidence and note what source could support it.', 'Why should an audience be able to check a claim?'),
      ]),
      makeModule('practice-feedback', 'Practise and improve', 'Prepare, reflect and use constructive feedback.', [
        lesson('practice-1', 'Rehearsal techniques', '10 min', 'Plan a useful rehearsal routine.', ['Practise the message and transitions, not only individual sentences.','Record or rehearse a presentation and review one improvement at a time.','Prepare notes as prompts rather than a script to read word for word.'], 'Create a three-step rehearsal plan for a two-minute presentation.', 'What is one specific thing you will check during rehearsal?'),
        lesson('practice-2', 'Respond to questions', '10 min', 'Respond to audience questions thoughtfully.', ['Listen to the full question before answering.','If you know, answer directly and briefly.','If you are unsure, say so and explain how you would check.'], 'Write a respectful response to a question you cannot answer yet.', 'Why is it better to acknowledge uncertainty than invent an answer?'),
      ]),
    ],
  },
  {
    id: 'creative-design', title: 'Creative Design Basics', category: 'Creative Skills', level: 'Beginner', duration: '2 hours', icon: '✳', accent: 'pink',
    description: 'Learn visual hierarchy, colour, typography and design thinking.', outcome: 'Create a simple, readable poster or digital graphic.',
    modules: [
      makeModule('design-principles', 'Design principles', 'Understand the foundations of visual communication.', [lesson('design-1','Hierarchy and alignment','8 min','Explain how hierarchy guides attention.',['Visual hierarchy makes the most important information easiest to notice.','Size, contrast, spacing and position can establish order.','Alignment creates relationships between elements.'],'Sketch a poster layout with a title, supporting message and call to action.','What should the viewer notice first?'),lesson('design-2','Contrast and spacing','9 min','Use contrast and spacing to improve readability.',['Contrast helps text and important elements stand out.','Whitespace gives content room to breathe.','Avoid using decoration that competes with the message.'],'Identify two places where more spacing could improve a sample design.','How can too little contrast affect accessibility?')]),
      makeModule('colour-type','Colour and typography','Choose readable colours and type.',[lesson('colour-1','Colour relationships','8 min','Describe how colour choices influence visual organisation.',['A limited palette creates consistency.','Check text and background contrast.','Do not rely on colour alone to communicate meaning.'],'Choose a small palette for a learning poster and explain the role of each colour.','Can the design still communicate meaning without colour?'),lesson('colour-2','Typography choices','9 min','Choose type styles for a clear information hierarchy.',['Use a small number of type families.','Body text must remain readable at typical screen sizes.','Use weight and size consistently for headings.'],'Create a type scale with a title, heading and body text.','Which text needs to be easiest to read?')]),
      makeModule('design-process','The design process','Move from a brief to a first draft.',[lesson('process-1','Understand the brief','8 min','Extract audience, purpose and constraints from a design brief.',['A brief describes the problem to solve.','Identify the audience and the message.','List constraints such as format, deadline and required content.'],'Write a mini brief for a poster advertising a school club.','What would you clarify before starting?'),lesson('process-2','Review a design','10 min','Use criteria to review a design.',['Check whether the design meets the brief.','Review readability, hierarchy and consistency.','Make changes based on evidence, not only personal taste.'],'Write two strengths and one specific improvement for a design you know.','How can feedback be made actionable?')]),
      makeModule('portfolio','Build a mini portfolio','Document your decisions and finished work.',[lesson('portfolio-1','Present your work','9 min','Explain the purpose and decisions behind a design.',['Show the final work clearly.','Explain the audience and goal.','Describe one design decision and why you made it.'],'Write a short project description for a design you created.','What would someone need to know to understand your work?'),lesson('portfolio-2','Reflect and iterate','9 min','Identify a next improvement after completing a project.',['Reflection identifies what worked and what did not.','Choose one improvement that can be tested.','Keep earlier versions when they help show your process.'],'Write a short reflection with one strength and one next step.','What evidence would show that your revision worked?')]),
    ],
  },
  {
    id: 'business-startup', title: 'Business and Entrepreneurship', category: 'Business', level: 'Beginner', duration: '2.5 hours', icon: '↗', accent: 'yellow',
    description: 'Explore customer needs, business ideas, marketing and simple planning.', outcome: 'Prepare a one-page business idea with a clear audience and value.',
    modules: [
      makeModule('business-problem','Find a problem worth solving','Start with a real need.',[lesson('biz-1','Understand customer needs','9 min','Describe a customer problem without jumping to a solution.',['A useful idea starts with understanding a need.','Ask neutral questions and listen to patterns.','Do not assume one person represents every potential customer.'],'Write three neutral questions you could ask to understand a common school-related problem.','What assumptions would you need to test?'),lesson('biz-2','Define a value proposition','10 min','Explain who an idea helps and how.',['A value proposition describes the benefit offered.','Be specific about the intended audience.','A clear value proposition can be tested with feedback.'],'Complete: “This idea helps ___ by ___.”','What evidence would show the idea is useful?')]),
      makeModule('research','Research and test','Gather information before committing to an idea.',[lesson('research-1','Basic market research','10 min','Identify useful primary and secondary research.',['Primary research is information you collect directly.','Secondary research uses information already published.','Check source reliability and avoid collecting unnecessary personal information.'],'List one primary and one secondary research method for a student project.','What could make your research biased?'),lesson('research-2','Test a small idea','10 min','Plan a low-risk test of an idea.',['A prototype is an early version used to learn.','A test should answer a specific question.','Use feedback to improve the idea rather than defend it.'],'Plan a paper prototype and one question you want it to answer.','What result might make you change your idea?')]),
      makeModule('marketing','Marketing fundamentals','Communicate value clearly and honestly.',[lesson('market-1','Audience and message','8 min','Match a message to an intended audience.',['A target audience is a group an idea is designed to serve.','A message should explain a relevant benefit.','Avoid claims that cannot be supported.'],'Write a short message for a school event aimed at new students.','How would the message change for parents or teachers?'),lesson('market-2','Brand identity','9 min','Explain how brand elements create recognition.',['A brand identity includes name, visual elements and tone.','Consistency helps people recognise a project.','A logo should not replace a clear explanation of the offer.'],'Choose three words that should describe a fictional brand and explain why.','Does the visual identity match the intended audience?')]),
      makeModule('planning','Plan the project','Set realistic milestones and reflect on results.',[lesson('plan-1','Simple budgets','10 min','Identify basic costs and revenue assumptions.',['Costs are resources needed to create or deliver something.','Revenue is money received from sales or services.','Estimates should be labelled as estimates, not facts.'],'Create a simple list of three possible project costs.','Which estimate would you need to verify?'),lesson('plan-2','Pitch your idea','10 min','Present a concise business idea.',['Explain the problem, audience and proposed solution.','Describe what makes the idea useful.','Finish with a clear next step or request for feedback.'],'Prepare a 60-second pitch outline with four points.','What is the strongest evidence supporting your idea?')]),
    ],
  },
  {
    id: 'digital-citizenship', title: 'Digital Citizenship and AI', category: 'Technology', level: 'Beginner', duration: '1.5 hours', icon: '◎', accent: 'blue',
    description: 'Learn privacy, online safety, misinformation and responsible AI use.', outcome: 'Evaluate an online claim and describe safe digital habits.',
    modules: [
      makeModule('privacy','Privacy and personal information','Understand what should stay private.',[lesson('privacy-1','Personal information','8 min','Recognise information that should not be shared publicly.',['Personal information can identify or locate someone.','Use privacy settings and share only what is necessary.','Never share passwords, authentication codes or private account details.'],'Make a checklist of three privacy habits for a learning account.','Why should a learning app collect only the information it needs?'),lesson('privacy-2','Strong account habits','8 min','Describe safer account practices.',['Use a unique password for each important account.','Use a password manager where appropriate and enable multi-factor authentication when available.','Do not share login codes with anyone.'],'Write a short account-safety reminder for a new learner.','Why is reusing passwords risky?')]),
      makeModule('information','Evaluate online information','Check claims before sharing them.',[lesson('info-1','Spot unreliable claims','9 min','Identify questions that help evaluate an online claim.',['Check who published the information and why.','Look for evidence and independent confirmation.','Be cautious with emotional headlines and unsupported certainty.'],'Choose a claim and list two checks you would make before sharing it.','What would count as independent confirmation?'),lesson('info-2','Sources and copyright','9 min','Explain why sources and creator rights matter.',['Credit the original creator when required.','Check the licence before reusing images or text.','A source being online does not mean it is free to copy.'],'Write a source note for an image you might use in a school project.','How can you find material that is permitted for reuse?')]),
      makeModule('ai-literacy','Use AI thoughtfully','Understand strengths and limitations of AI tools.',[lesson('ai-1','What AI can and cannot do','9 min','Describe a limitation of generative AI.',['AI systems can generate useful drafts and explanations.','They can also produce inaccurate or incomplete information.','Verify important claims with reliable sources.'],'Write one task where AI could help and one check you would make on its output.','Why should AI output not automatically be treated as fact?'),lesson('ai-2','Responsible prompting','9 min','Create a prompt that gives context without exposing private information.',['State the task and relevant context.','Ask for a suitable format or level of explanation.','Do not include passwords, private records or identifying information.'],'Rewrite a vague request as a clear learning prompt without personal details.','What information can be removed while keeping the prompt useful?')]),
    ],
  },
]

export const categories = ['All', 'Technology', 'English Language', 'Communication', 'Creative Skills', 'Business']

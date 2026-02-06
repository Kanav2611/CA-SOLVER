// Global variables to store student data
let studentData = {};
let swotData = {};
let generatedSpeech = '';

// Check if all required data exists
window.onload = function() {
    const studentDetails = localStorage.getItem('studentDetails');
    const swotAnswers = localStorage.getItem('swotAnswers');

    if (!studentDetails || !swotAnswers) {
        alert('Required data is missing. Please complete all steps.');
        window.location.href = 'index.html';
        return;
    }

    // Parse the data
    studentData = JSON.parse(studentDetails);
    swotData = JSON.parse(swotAnswers);

    // Generate the presentation speech with AI enhancement
    generateEnhancedSpeech(studentData, swotData);
};

// Function to generate AI-enhanced speech
async function generateEnhancedSpeech(student, answers) {
    const speechBox = document.getElementById('speechBox');
    speechBox.innerHTML = '<p style="text-align: center; color: #667eea;">🤖 Generating your professional speech...</p>';

    try {
        const response = await fetch("https://api.anthropic.com/v1/messages", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                model: "claude-sonnet-4-20250514",
                max_tokens: 1500,
                messages: [{
                    role: "user",
                    content: `Create a professional, confident presentation speech for a Communication Skills class SWOT Analysis. The speech should be 450-550 words, natural, and conversational.

Student: ${student.studentName}, ${student.regNumber}, Roll ${student.rollNumber}, Section ${student.section}

SWOT Details:
Program: ${answers.q1}
Career Goal: ${answers.q2}
Technical Skills: ${answers.q3}
Strengths: ${answers.q4}
Weaknesses: ${answers.q5}
Challenges: ${answers.q6}
Opportunities: ${answers.q7}
Learning Methods: ${answers.q8}
Threats: ${answers.q9}
Action Plan: ${answers.q10}

Create a complete speech with:
1. Professional greeting and introduction
2. Explanation of SWOT purpose
3. Discussion of each SWOT element with specific examples from the student's responses
4. Action plan explanation
5. Strong, confident conclusion

Make it sound natural, not robotic. Use the student's actual responses to make it personal and unique.`
                }]
            })
        });

        if (!response.ok) throw new Error('AI generation failed');

        const data = await response.json();
        generatedSpeech = data.content.find(block => block.type === 'text').text;
        speechBox.textContent = generatedSpeech;

    } catch (error) {
        console.log('AI enhancement unavailable, using enhanced standard speech generation');
        generatedSpeech = generateDetailedSpeech(student, answers);
        speechBox.textContent = generatedSpeech;
    }
}

// Enhanced detailed speech generation
function generateDetailedSpeech(student, answers) {
    const techSkillsList = answers.q3.split(',').map(s => s.trim()).join(', ');
    const strengthsList = answers.q4.split(',').map(s => s.trim());
    const weaknessesList = answers.q5.split(',').map(s => s.trim());
    
    return `Good morning/afternoon everyone,

My name is ${student.studentName}, Registration Number ${student.regNumber}, Roll Number ${student.rollNumber}, Section ${student.section}.

Today, I will present my SWOT Analysis for Career Development as part of our Communication Skills-1 course. SWOT stands for Strengths, Weaknesses, Opportunities, and Threats. It is a strategic planning tool that helps in evaluating internal and external factors affecting personal and professional growth.

I am currently pursuing ${answers.q1}, and my primary career aspiration is to become ${answers.q2}. This SWOT analysis has provided valuable insights into my current position and helped me create a structured career development plan.

Starting with my Strengths, I have developed strong technical competencies. I have good understanding of ${techSkillsList}. These programming skills form a solid foundation for my career goals. Beyond technical skills, my key personal strengths include ${strengthsList[0] || 'teamwork'}, ${strengthsList[1] || 'communication'}, and ${strengthsList[2] || 'logical thinking'}. These qualities enable me to work effectively in professional environments and contribute meaningfully to team projects.

Moving to Weaknesses, I acknowledge that I need to improve in several areas. Specifically, ${answers.q5}. Additionally, I face challenges such as ${answers.q6}. Being aware of these weaknesses is the first step toward improvement. I am committed to addressing these areas through consistent practice and focused learning.

Looking at Opportunities, I have identified several pathways for growth. ${answers.q7}. I actively leverage these opportunities through ${answers.q8}. This approach keeps me updated with industry trends and helps me continuously enhance my skill set. The availability of online learning resources and practice platforms has been particularly beneficial for my development.

Regarding Threats, I am aware of external challenges that could impact my career trajectory. ${answers.q9}. The technology field is highly competitive with rapid changes in tools and frameworks. This requires constant adaptation and continuous learning to remain relevant and competitive.

To address all these factors, my strategic action plan is clear. ${answers.q10} I will leverage my strengths to capitalize on available opportunities, while systematically addressing my weaknesses through targeted learning and practice. This approach will help me mitigate potential threats and achieve my career objectives.

In conclusion, this SWOT analysis has been instrumental in providing a comprehensive understanding of my current position and future direction. It has enhanced my self-awareness and communication skills. With proper planning, consistent effort, and continuous learning, I am confident in achieving my goal of becoming ${answers.q2}.

Thank you for your attention. I am happy to answer any questions you may have.`;
}

// Function to generate enhanced PowerPoint with detailed, personalized content
async function generatePPT() {
    const button = event.target;
    const originalText = button.innerHTML;
    button.innerHTML = '<span class="icon">🤖</span> Generating Detailed PPT...';
    button.disabled = true;

    try {
        // Try to get AI-enhanced content
        const enhancedContent = await generateAIEnhancedContent();
        createDetailedPowerPoint(enhancedContent);
        
        button.innerHTML = '<span class="icon">✅</span> Downloaded!';
        setTimeout(() => {
            button.innerHTML = originalText;
            button.disabled = false;
        }, 2000);

    } catch (error) {
        console.log('Creating detailed PPT with standard enhancement');
        createDetailedPowerPoint(null);
        
        button.innerHTML = '<span class="icon">✅</span> Downloaded!';
        setTimeout(() => {
            button.innerHTML = originalText;
            button.disabled = false;
        }, 2000);
    }
}

// Generate AI-enhanced detailed content
async function generateAIEnhancedContent() {
    try {
        const response = await fetch("https://api.anthropic.com/v1/messages", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                model: "claude-sonnet-4-20250514",
                max_tokens: 3000,
                messages: [{
                    role: "user",
                    content: `Create detailed, professional PowerPoint content for a SWOT Analysis presentation. Make it unique and personalized based on the student's specific responses. Use 2-3 detailed bullet points per section, each explaining WHY and HOW.

Student Info:
- Name: ${studentData.studentName}
- Program: ${swotData.q1}
- Career Goal: ${swotData.q2}
- Technical Skills: ${swotData.q3}
- Personal Strengths: ${swotData.q4}
- Weaknesses: ${swotData.q5}
- Challenges: ${swotData.q6}
- Opportunities: ${swotData.q7}
- Learning Methods: ${swotData.q8}
- Threats: ${swotData.q9}
- Action Plan: ${swotData.q10}

Generate ONLY JSON with this exact structure:
{
  "introduction": {
    "what": "Detailed explanation of SWOT (2-3 sentences)",
    "importance": "Why SWOT matters for students (2-3 sentences)",
    "role": "How it helps in career planning (2-3 sentences)"
  },
  "objectives": [
    "Detailed objective 1 specific to this student",
    "Detailed objective 2",
    "Detailed objective 3",
    "Detailed objective 4"
  ],
  "background": {
    "program": "Detailed explanation about their program with context",
    "aspiration": "Detailed career aspiration with flexibility/options",
    "interests": "Core interests based on their skills",
    "focus": "Professional growth focus areas"
  },
  "strengths": [
    "Detailed strength 1 with explanation and impact",
    "Detailed strength 2 with examples",
    "Detailed strength 3 with application",
    "Detailed strength 4 with benefits",
    "Detailed strength 5 with relevance"
  ],
  "weaknesses": [
    "Detailed weakness 1 with context and plan",
    "Detailed weakness 2 with acknowledgment",
    "Detailed weakness 3 with commitment",
    "Detailed weakness 4 with strategy",
    "Detailed weakness 5 with improvement path"
  ],
  "opportunities": [
    "Detailed opportunity 1 with industry context",
    "Detailed opportunity 2 with resources",
    "Detailed opportunity 3 with platforms",
    "Detailed opportunity 4 with certifications",
    "Detailed opportunity 5 with growth potential"
  ],
  "threats": [
    "Detailed threat 1 with industry analysis",
    "Detailed threat 2 with differentiation challenge",
    "Detailed threat 3 with technology changes",
    "Detailed threat 4 with requirements",
    "Detailed threat 5 with networking importance"
  ],
  "challenges": {
    "time": "Time management challenge with details",
    "subjects": "Multiple subject management with explanation",
    "practice": "Practice time limitation with context",
    "balance": "Balancing priorities with specifics"
  },
  "conclusion": [
    "Key takeaway 1 from SWOT analysis",
    "Key takeaway 2 about skill strengthening",
    "Key takeaway 3 about continuous learning",
    "Key takeaway 4 about trying new approaches",
    "Key takeaway 5 about career planning"
  ]
}

Make each point detailed (20-40 words), personalized to the student's actual responses, and professional. No generic content.`
                }]
            })
        });

        if (!response.ok) throw new Error('AI failed');

        const data = await response.json();
        const content = data.content.find(block => block.type === 'text').text;
        const cleanContent = content.replace(/```json|```/g, '').trim();
        return JSON.parse(cleanContent);

    } catch (error) {
        console.log('Using enhanced standard content');
        return null;
    }
}

// Create detailed PowerPoint with personalized content
function createDetailedPowerPoint(aiContent) {
    let pptx = new PptxGenJS();

    pptx.author = studentData.studentName;
    pptx.title = 'SWOT Analysis for Career Development';
    pptx.subject = 'Communication Skills-1 (PEL121)';
    pptx.layout = 'LAYOUT_WIDE';

    const primaryColor = '4A90E2';
    const secondaryColor = '7B68EE';
    const accentColor = 'F39C12';
    const darkText = '2C3E50';

    // SLIDE 1: TITLE SLIDE
    let slide1 = pptx.addSlide();
    slide1.background = { fill: 'FFFFFF' };
    
    slide1.addText('SWOT Analysis for Career Development', {
        x: 0.5, y: 2.0, w: 9, h: 0.8,
        fontSize: 40, bold: true, color: primaryColor, align: 'center'
    });
    
    slide1.addText('Communication Skills-1 (PEL121)', {
        x: 0.5, y: 2.9, w: 9, h: 0.5,
        fontSize: 24, color: secondaryColor, align: 'center'
    });
    
    slide1.addText([
        { text: 'Submitted by:       Registration No.:           Roll No.:                       Section:\n', options: { fontSize: 12, color: darkText } },
        { text: `${studentData.studentName}`, options: { fontSize: 12, bold: true, color: primaryColor } },
        { text: `                      ${studentData.regNumber}`, options: { fontSize: 12, bold: true, color: primaryColor } },
        { text: `                        ${studentData.rollNumber}`, options: { fontSize: 12, bold: true, color: primaryColor } },
        { text: `                 ${studentData.section}`, options: { fontSize: 12, bold: true, color: primaryColor } }
    ], { x: 1.5, y: 4.2, w: 7, h: 0.8, align: 'left' });

    // SLIDE 2: INTRODUCTION
    let slide2 = pptx.addSlide();
    addDetailedHeader(slide2, pptx, 'Introduction to SWOT Analysis', primaryColor);
    
    const introWhat = aiContent?.introduction?.what || 
        `SWOT stands for Strengths, Weaknesses, Opportunities, and Threats. It is a strategic planning tool used to evaluate internal and external factors that affect personal and professional growth.`;
    
    const introImportance = aiContent?.introduction?.importance ||
        `SWOT analysis helps individuals understand their capabilities and areas for improvement. It enables better decision-making by providing a clear picture of where you stand in your career journey.`;
    
    const introRole = aiContent?.introduction?.role ||
        `By identifying strengths and weaknesses, SWOT analysis improves self-awareness and communication skills. It helps in creating structured career development plans and setting realistic professional goals.`;
    
    slide2.addText([
        { text: 'What is SWOT Analysis?\n', options: { fontSize: 16, bold: true, color: primaryColor } },
        { text: introWhat, options: { fontSize: 14, color: darkText } }
    ], { x: 0.7, y: 1.5, w: 8.6, h: 1.0 });
    
    slide2.addText([
        { text: 'Importance for Students and Professionals\n', options: { fontSize: 16, bold: true, color: primaryColor } },
        { text: introImportance, options: { fontSize: 14, color: darkText } }
    ], { x: 0.7, y: 2.6, w: 8.6, h: 1.0 });
    
    slide2.addText([
        { text: 'Role in Communication and Career Planning\n', options: { fontSize: 16, bold: true, color: primaryColor } },
        { text: introRole, options: { fontSize: 14, color: darkText } }
    ], { x: 0.7, y: 3.7, w: 8.6, h: 1.2 });

    // SLIDE 3: OBJECTIVES
    let slide3 = pptx.addSlide();
    addDetailedHeader(slide3, pptx, 'Objectives of the SWOT Analysis', primaryColor);
    
    const objectives = aiContent?.objectives || [
        `To analyze personal strengths and weaknesses in a professional manner`,
        `To identify career opportunities in the field of ${swotData.q1}`,
        `To understand external threats affecting career growth`,
        `To develop better communication and self-awareness skills`,
        `To plan career development in a structured way`
    ];
    
    objectives.forEach((obj, index) => {
        slide3.addText(`• ${obj}`, {
            x: 0.7, y: 1.5 + (index * 0.7), w: 8.6, h: 0.65,
            fontSize: 16, color: darkText, bullet: { code: '2022' }
        });
    });

    // SLIDE 4: PROFESSIONAL BACKGROUND
    let slide4 = pptx.addSlide();
    addDetailedHeader(slide4, pptx, 'Professional Background', primaryColor);
    
    const bgProgram = aiContent?.background?.program ||
        `${swotData.q1} with focus on building strong technical foundations and industry-relevant skills`;
    
    const bgAspiration = aiContent?.background?.aspiration ||
        `Primary goal is to become ${swotData.q2}, with flexibility to explore related roles based on industry demands and personal growth opportunities`;
    
    const bgInterests = aiContent?.background?.interests ||
        `Building strong technical foundations in ${swotData.q3.split(',')[0]}. Committed to continuous learning and staying updated with emerging technologies.`;
    
    const bgFocus = aiContent?.background?.focus ||
        `Developing both technical skills and soft skills necessary for successful career advancement in the technology industry`;
    
    slide4.addText([
        { text: 'Academic Program\n', options: { fontSize: 16, bold: true, color: primaryColor } },
        { text: bgProgram, options: { fontSize: 14, color: darkText } }
    ], { x: 0.7, y: 1.4, w: 8.6, h: 0.8 });
    
    slide4.addText([
        { text: 'Career Aspiration\n', options: { fontSize: 16, bold: true, color: primaryColor } },
        { text: bgAspiration, options: { fontSize: 14, color: darkText } }
    ], { x: 0.7, y: 2.4, w: 8.6, h: 0.8 });
    
    slide4.addText([
        { text: 'Core Interests\n', options: { fontSize: 16, bold: true, color: primaryColor } },
        { text: bgInterests, options: { fontSize: 14, color: darkText } }
    ], { x: 0.7, y: 3.4, w: 8.6, h: 0.8 });
    
    slide4.addText([
        { text: 'Professional Growth Focus\n', options: { fontSize: 16, bold: true, color: primaryColor } },
        { text: bgFocus, options: { fontSize: 14, color: darkText } }
    ], { x: 0.7, y: 4.4, w: 8.6, h: 0.8 });

    // SLIDE 5: STRENGTHS (Detailed)
    let slide5 = pptx.addSlide();
    addDetailedHeader(slide5, pptx, 'Strengths', '27AE60');
    
    const strengths = aiContent?.strengths || generateDetailedStrengths(swotData);
    
    strengths.slice(0, 5).forEach((strength, index) => {
        slide5.addText(`• ${strength}`, {
            x: 0.7, y: 1.4 + (index * 0.75), w: 8.6, h: 0.7,
            fontSize: 14, color: darkText
        });
    });

    // SLIDE 6: WEAKNESSES (Detailed)
    let slide6 = pptx.addSlide();
    addDetailedHeader(slide6, pptx, 'Weaknesses', 'E74C3C');
    
    const weaknesses = aiContent?.weaknesses || generateDetailedWeaknesses(swotData);
    
    weaknesses.slice(0, 5).forEach((weakness, index) => {
        slide6.addText(`• ${weakness}`, {
            x: 0.7, y: 1.4 + (index * 0.75), w: 8.6, h: 0.7,
            fontSize: 14, color: darkText
        });
    });

    // SLIDE 7: OPPORTUNITIES (Detailed)
    let slide7 = pptx.addSlide();
    addDetailedHeader(slide7, pptx, 'Opportunities', 'F39C12');
    
    const opportunities = aiContent?.opportunities || generateDetailedOpportunities(swotData);
    
    opportunities.slice(0, 5).forEach((opp, index) => {
        slide7.addText(`• ${opp}`, {
            x: 0.7, y: 1.4 + (index * 0.75), w: 8.6, h: 0.7,
            fontSize: 14, color: darkText
        });
    });

    // SLIDE 8: THREATS (Detailed)
    let slide8 = pptx.addSlide();
    addDetailedHeader(slide8, pptx, 'Threats', 'E67E22');
    
    const threats = aiContent?.threats || generateDetailedThreats(swotData);
    
    threats.slice(0, 5).forEach((threat, index) => {
        slide8.addText(`• ${threat}`, {
            x: 0.7, y: 1.4 + (index * 0.75), w: 8.6, h: 0.7,
            fontSize: 14, color: darkText
        });
    });

    // SLIDE 9: CHALLENGES FACED
    let slide9 = pptx.addSlide();
    addDetailedHeader(slide9, pptx, 'Challenges Faced', secondaryColor);
    
    const challenges = aiContent?.challenges || generateDetailedChallenges(swotData);
    
    slide9.addText([
        { text: 'Time Management in Academic Schedule\n', options: { fontSize: 16, bold: true, color: primaryColor } },
        { text: challenges.time || `${swotData.q6} significantly impacts the ability to manage time effectively for personal study and skill development activities`, options: { fontSize: 14, color: darkText } }
    ], { x: 0.7, y: 1.4, w: 8.6, h: 1.0 });
    
    slide9.addText([
        { text: 'Multiple Subject Management\n', options: { fontSize: 16, bold: true, color: primaryColor } },
        { text: challenges.subjects || `Managing multiple subjects within academic schedule requires careful planning and creates challenges in maintaining focus across different topics`, options: { fontSize: 14, color: darkText } }
    ], { x: 0.7, y: 2.6, w: 8.6, h: 1.0 });
    
    slide9.addText([
        { text: 'Limited Practice Time\n', options: { fontSize: 16, bold: true, color: primaryColor } },
        { text: challenges.practice || `Limited time availability for regular coding practice and hands-on implementation due to academic workload`, options: { fontSize: 14, color: darkText } }
    ], { x: 0.7, y: 3.8, w: 8.6, h: 1.0 });

    // SLIDE 10: CONCLUSION
    let slide10 = pptx.addSlide();
    addDetailedHeader(slide10, pptx, 'Conclusion and Strategic Learning', primaryColor);
    
    const conclusions = aiContent?.conclusion || [
        `SWOT analysis provides valuable insights into personal strengths and areas requiring improvement, enabling focused career development`,
        `Strengthening existing skills through regular practice and dedication is essential for long-term professional success`,
        `Maintaining continuous curiosity and willingness to learn new technologies supports sustained career growth`,
        `${swotData.q10}`,
        `SWOT analysis plays a crucial role in career planning and developing effective communication skills necessary for professional success`
    ];
    
    slide10.addText('Key Takeaways from SWOT Analysis:', {
        x: 0.7, y: 1.4, w: 8.6, h: 0.4,
        fontSize: 16, bold: true, color: primaryColor
    });
    
    conclusions.forEach((conclusion, index) => {
        slide10.addText(`• ${conclusion}`, {
            x: 0.7, y: 1.9 + (index * 0.7), w: 8.6, h: 0.65,
            fontSize: 13, color: darkText
        });
    });

    // Generate and download
    const fileName = `SWOT_Analysis_${studentData.studentName.replace(/\s+/g, '_')}.pptx`;
    pptx.writeFile({ fileName: fileName });
}

// Helper function to add detailed headers
function addDetailedHeader(slide, pptx, title, color) {
    slide.addShape(pptx.ShapeType.rect, {
        x: 0, y: 0, w: '100%', h: 1.2,
        fill: { color: color }
    });
    
    slide.addText(title, {
        x: 0.5, y: 0.35, w: 9, h: 0.5,
        fontSize: 28, bold: true, color: 'FFFFFF', align: 'left'
    });
}

// Generate detailed strengths from student responses
function generateDetailedStrengths(answers) {
    const techSkills = answers.q3.split(',').map(s => s.trim());
    const personalStrengths = answers.q4.split(',').map(s => s.trim());
    
    return [
        `Programming Knowledge: Good understanding of ${techSkills.slice(0, 3).join(', ')}, which forms a solid technical foundation for ${answers.q2} career path`,
        `Continuous Learning: Currently learning ${answers.q8}, which strengthens core fundamentals and demonstrates commitment to skill development`,
        `${personalStrengths[0] || 'Teamwork'}: Ability to work effectively in team-oriented environments and capability to take leadership roles when required in collaborative projects`,
        `${personalStrengths[1] || 'Logical Thinking'}: Developing strong problem-solving mindset that is crucial for software development and technical challenges`,
        `${personalStrengths[2] || 'Communication Skills'}: Building professional communication abilities necessary for technical discussions, presentations, and team collaboration`
    ];
}

// Generate detailed weaknesses
function generateDetailedWeaknesses(answers) {
    const weaknesses = answers.q5.split(',').map(s => s.trim());
    
    return [
        `${weaknesses[0] || 'Advanced Coding Skills'}: Need to improve advanced techniques and implementation skills to handle complex programming challenges effectively`,
        `${weaknesses[1] || 'Logical Thinking'}: Requires deeper practice and more exposure to complex problem-solving scenarios to strengthen analytical capabilities`,
        `${weaknesses[2] || 'Communication Skills'}: Continuous improvement needed for professional settings, presentations, and technical discussions`,
        `Time Management: ${answers.q6}, especially when balancing academic coursework with self-learning and skill development`,
        `Consistency and Discipline: Developing consistency in daily skill practice and maintaining regular learning schedules for sustained growth`
    ];
}

// Generate detailed opportunities
function generateDetailedOpportunities(answers) {
    return [
        `Industry Demand: Growing demand for ${answers.q2} in the technology industry provides excellent career opportunities and job market potential`,
        `Online Learning Resources: ${answers.q7} including video tutorials, coding courses, and educational resources for continuous skill enhancement`,
        `Practice Platforms: ${answers.q8} for regular practice and skill improvement through hands-on coding and problem-solving exercises`,
        `Professional Certifications: Opportunity to obtain industry-recognized certifications that enhance employability and demonstrate expertise in specific technologies`,
        `Skill Development: Opportunities to improve confidence, technical proficiency, and conceptual clarity through structured learning and consistent practice`
    ];
}

// Generate detailed threats
function generateDetailedThreats(answers) {
    const threats = answers.q9.split(',').map(s => s.trim());
    
    return [
        `High Competition: ${threats[0] || 'Intense competition in the technology field'} with a large number of qualified graduates entering the job market annually`,
        `Differentiation Challenge: Pressure to differentiate oneself and stand out among numerous qualified candidates through unique skills and projects`,
        `Rapid Technological Changes: ${threats[1] || 'Fast-paced technological advancements'} requiring constant upskilling and adaptation to new tools and frameworks`,
        `Self-Discipline Requirements: Need for strong discipline, confidence, and self-motivation to sustain continuous growth and learning in competitive environment`,
        `Professional Networking: Importance of building and maintaining professional connections and networking relationships for career advancement and opportunities`
    ];
}

// Generate detailed challenges
function generateDetailedChallenges(answers) {
    return {
        time: `${answers.q6} significantly impacts the ability to manage time effectively for personal study and skill development activities`,
        subjects: `Managing multiple subjects within academic schedule requires careful planning and creates challenges in maintaining focus across different topics`,
        practice: `Limited time availability for regular coding practice and hands-on implementation of programming concepts due to academic workload`,
        balance: `Difficulty in balancing academic requirements, technical skill development, and personal self-improvement goals simultaneously`
    };
}

// Function to copy speech to clipboard
function copySpeech() {
    const speechText = generatedSpeech || document.getElementById('speechBox').textContent;
    
    navigator.clipboard.writeText(speechText).then(function() {
        const status = document.getElementById('speechCopyStatus');
        status.textContent = '✅ Speech copied successfully!';
        status.style.color = '#27ae60';
        
        setTimeout(function() {
            status.textContent = '';
        }, 3000);
    }).catch(function(err) {
        const status = document.getElementById('speechCopyStatus');
        status.textContent = '❌ Failed to copy. Please select and copy manually.';
        status.style.color = '#e74c3c';
    });
}

// Function to download speech as text file
function downloadSpeech() {
    const speechText = generatedSpeech || document.getElementById('speechBox').textContent;
    
    const blob = new Blob([speechText], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Presentation_Speech_${studentData.studentName.replace(/\s+/g, '_')}.txt`;
    
    document.body.appendChild(a);
    a.click();
    
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
    
    const status = document.getElementById('speechCopyStatus');
    status.textContent = '✅ Speech downloaded successfully!';
    status.style.color = '#27ae60';
    
    setTimeout(function() {
        status.textContent = '';
    }, 3000);
}

// Function to start a new CA
function startNew() {
    if (confirm('This will clear all your data and start fresh. Are you sure?')) {
        localStorage.removeItem('studentDetails');
        localStorage.removeItem('swotAnswers');
        window.location.href = 'index.html';
    }
}

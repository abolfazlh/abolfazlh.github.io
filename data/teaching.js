/**
 * data/teaching.js
 * Courses, slide/note PDFs, YouTube lectures, and prior teaching assistantships.
 */
window.SITE_DATA = window.SITE_DATA || {};

window.SITE_DATA.teaching = {
  "featured": [
    {
      "code": "ECE 695",
      "accent": "amber",
      "title": "Optimization for Deep Learning (OPT4DL)",
      "courseUrl": "https://engineering.purdue.edu/ECE/Academics/Undergraduates/UGO/CourseInfo/courseInfo?courseid=818&show=true&type=grad",
      "description": "Graduate course developed at Purdue covering the mathematical foundations and practice of modern deep learning optimization—stochastic gradient methods, adaptivity, generalization, distributed learning, and nonconvex loss surfaces.",
      "links": [
        {
          "label": "Course Info",
          "url": "https://engineering.purdue.edu/ECE/Academics/Undergraduates/UGO/CourseInfo/courseInfo?courseid=818&show=true&type=grad"
        },
        {
          "label": "Concatenated Slides (PDF)",
          "url": "teaching/OPT4DL_Slides.pdf"
        },
        {
          "label": "Recorded Lectures (YouTube)",
          "url": "https://www.youtube.com/@opt4xl"
        }
      ]
    },
    {
      "code": "ECE 302",
      "accent": "cyan",
      "title": "Probabilistic Methods in ECE",
      "courseUrl": "https://engineering.purdue.edu/ECE/Academics/Undergraduates/UGO/UGO/CourseInfo/courseInfo?courseid=34&show=true&type=undergrad",
      "description": "Undergraduate probability foundations in ECE, based on Bertsekas & Tsitsiklis and the companion MIT OCW course.",
      "links": [
        {
          "label": "Course Info",
          "url": "https://engineering.purdue.edu/ECE/Academics/Undergraduates/UGO/UGO/CourseInfo/courseInfo?courseid=34&show=true&type=undergrad"
        },
        {
          "label": "Concatenated Slides (PDF)",
          "url": "teaching/Slides_ECE302.pdf"
        },
        {
          "label": "Concatenated Notes (PDF)",
          "url": "teaching/Notes_ECE302.pdf"
        },
        {
          "label": "Bertsekas & Tsitsiklis",
          "url": "http://athenasc.com/probbook.html"
        },
        {
          "label": "MIT OCW",
          "url": "https://ocw.mit.edu/courses/res-6-012-introduction-to-probability-spring-2018/"
        }
      ]
    }
  ],
  "otherPurdue": [
    {
      "code": "ECE 20001",
      "title": "Electrical Engineering Fundamentals I",
      "url": "https://engineering.purdue.edu/ECE/Academics/Undergraduates/UGO/CourseInfo/courseInfo?courseid=716&show=true&type=undergrad"
    },
    {
      "code": "VIP",
      "title": "Vertically Integrated Projects: Team RoboMaster (voluntary outreach activity)",
      "url": "https://engineering.purdue.edu/VIP/teams/rbm"
    }
  ],
  "priorTA": [
    {
      "institution": "Graduate TA · UT Austin",
      "courses": [
        "Statistical Machine Learning (Fall 2019)",
        "Estimation Theory (Fall 2017)",
        "Digital Signal Processing (Fall 2014, Spring 2015)"
      ]
    },
    {
      "institution": "Undergraduate TA · Sharif University",
      "courses": [
        "Digital Signal Processing (Fall 2013)",
        "Communication Systems (Fall 2013)",
        "Principles of Electronics (Spring 2013, Fall 2013)",
        "Computer Architecture (Spring 2013)",
        "Logic Circuits (Spring 2013)",
        "Analog Circuits (Spring 2013)",
        "Electromagnetism (Fall 2012)"
      ]
    }
  ]
};
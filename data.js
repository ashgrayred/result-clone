const student = {
  rollno: "23EX10040",
  name: "Vaibhav Abhay Pachpor",
  programme: "BS Exploration Geophysics",

  semesters: {

    /* ================= SEMESTER 1 ================= */
    1: {
      subjects: [
        { code: "BS10003", name: "Science of Living Systems", credits: 2, grade: "D", sem: 1 },
        { code: "CE13003", name: "Engineering Drawing and Computer Graphics", credits: 3, grade: "C", sem: 1 },
        { code: "CS10003", name: "Programming and Data Structures", credits: 3, grade: "C", sem: 1 },
        { code: "CS19003", name: "Programming and Data Structures Laboratory", credits: 2, grade: "P", sem: 1 },
        { code: "CY11003", name: "Chemistry", credits: 4, grade: "C", sem: 1 },
        { code: "CY19003", name: "Chemistry Laboratory", credits: 2, grade: "B", sem: 1 },
        { code: "EA10007", name: "Extra Academic Activity-I", credits: 1, grade: "A", sem: 1 },
        { code: "HS13003", name: "English for Communication", credits: 3, grade: "D", sem: 1 },
        { code: "MA11003", name: "Advanced Calculus", credits: 4, grade: "D", sem: 1 }
      ]
    },

    /* ================= SEMESTER 2 ================= */
    2: {
      subjects: [
        { code: "EA10008", name: "Extra Academic Activity-II", credits: 1, grade: "F", sem: 2 },
        { code: "DY17003", name: "DIY Project", credits: 2, grade: "F", sem: 2 },
        { code: "EE11003", name: "Electrical Technology", credits: 4, grade: "P", sem: 2 },
        { code: "EN19003", name: "Engineering Laboratory", credits: 2, grade: "P", sem: 2 },
        { code: "EV10003", name: "Environmental Science", credits: 2, grade: "C", sem: 2 },
        { code: "MA11004", name: "Linear Algebra, Numerical and Complex Analysis", credits: 4, grade: "C", sem: 2 },
        { code: "ME11003", name: "Basic Engineering Mechanics", credits: 4, grade: "D", sem: 2 },
        { code: "PH11003", name: "Physics of Waves", credits: 4, grade: "P", sem: 2 },
        { code: "PH19003", name: "Physics Laboratory", credits: 2, grade: "B", sem: 2 }
      ]
    },

    /* ================= SEMESTER 3 ================= */
    3: {
      subjects: [
        { code: "EA10009", name: "Extra Academic Activity-III", credits: 1, grade: "F", sem: 3 },
        { code: "MA20205", name: "Probability and Statistics", credits: 3, grade: "C", sem: 3 },
        { code: "GG20211", name: "Mineralogy", credits: 3, grade: "D", sem: 3 },
        { code: "MA20203", name: "Theory of Partial Differential Equations", credits: 3, grade: "B", sem: 3 },
        { code: "GG20005", name: "Introduction to Earth Science", credits: 4, grade: "C", sem: 3 },
        { code: "GG29005", name: "Introduction to Earth Science Lab", credits: 2, grade: "D", sem: 3 },
        { code: "EX30004", name: "Geophysical Field Theory", credits: 4, grade: "B", sem: 3 },
        { code: "GG20205", name: "Introductory Geophysics", credits: 3, grade: "P", sem: 3 }
      ]
    },

    /* ================= SEMESTER 4 ================= */
    4: {
      subjects: [
        { code: "EA10010", name: "Extra Academic Activity-IV", credits: 1, grade: "F", sem: 4 },
        { code: "HS21201", name: "Economics", credits: 4, grade: "B", sem: 4 },
        { code: "MA20202", name: "Transform Calculus", credits: 3, grade: "B", sem: 4 },
        { code: "GG21204", name: "Structural Geology", credits: 4, grade: "B", sem: 4 },
        { code: "GG21202", name: "Geophysical Signal Processing", credits: 4, grade: "F", sem: 4 },
        { code: "GG20210", name: "Paleontology & Stratigraphy", credits: 3, grade: "C", sem: 4 },
        { code: "GG20216", name: "Petrology", credits: 3, grade: "C", sem: 4 },
        { code: "GG28204", name: "Field Geology I", credits: 4, grade: "A", sem: 4 }
      ]
    },

    /* ================= SEMESTER 5 ================= */
    5: {
      subjects: [
        { code: "GG49207", name: "Radiometric Methods of Prospecting Lab", credits: 2, grade: "B", sem: 5 },
        { code: "GG31201", name: "Seismology", credits: 4, grade: "A", sem: 5 },
        { code: "GG30203", name: "Electrical Methods of Prospecting", credits: 3, grade: "C", sem: 5 },
        { code: "GG39209", name: "Electrical Methods Lab", credits: 2, grade: "A", sem: 5 },
        { code: "GG40223", name: "Radiometric Methods of Prospecting", credits: 3, grade: "B", sem: 5 },
        { code: "GG31203", name: "Seismic Methods of Prospecting", credits: 4, grade: "A", sem: 5 },
        { code: "GG39205", name: "Seismic Methods of Prospecting Lab", credits: 2, grade: "C", sem: 5 },
        { code: "GG40229", name: "Borehole Geophysics", credits: 3, grade: "B", sem: 5 },
        { code: "GG39207", name: "Borehole Geophysics Lab", credits: 2, grade: "C", sem: 5 }
      ]
    },

    /* ================= SEMESTER 6 ================= */
    6: {
      subjects: [
        { code: "GG31202", name: "Geophysical Inverse Theory", credits: 4, grade: "F", sem: 6 },
        { code: "GG31204", name: "Gravity and Magnetic Methods of Prospecting", credits: 4, grade: "P", sem: 6 },
        { code: "GG39210", name: "Gravity and Magnetic Methods of Prospecting (Lab)", credits: 2, grade: "F", sem: 6 },
        { code: "GG30212", name: "Electromagnetic Methods of Prospecting", credits: 3, grade: "F", sem: 6 },
        { code: "GG39208", name: "Electromagnetic Methods Laboratory", credits: 2, grade: "F", sem: 6 },
        { code: "EX38202", name: "Field Geophysics I", credits: 3, grade: "A", sem: 6 },
        { code: "AT60010", name: "Distributed Real-Time Systems", credits: 3, grade: "F", sem: 6 },
        { code: "GG30220", name: "Pattern Recognition in Geophysics", credits: 3, grade: "F", sem: 6 }
      ]
    }

  }
};

export const universityData = {
  IT: {
    id: 'IT',
    title: 'Information Technology',
    icon: '💻',
    semesters: {
      1: [
        { id: 'it_1_em1', title: 'Engineering Mathematics-I', credits: 4, type: 'Core' },
        { id: 'it_1_phy', title: 'Engineering Physics-I', credits: 3, type: 'Core' },
        { id: 'it_1_chem', title: 'Engineering Chemistry-I', credits: 3, type: 'Core' },
        { id: 'it_1_mech', title: 'Engineering Mechanics', credits: 4, type: 'Core' },
        { id: 'it_1_bee', title: 'Basic Electrical Eng', credits: 4, type: 'Core' }
      ],
      2: [
        { id: 'it_2_em2', title: 'Engineering Mathematics-II', credits: 4, type: 'Core' },
        { id: 'it_2_phy2', title: 'Engineering Physics-II', credits: 3, type: 'Core' },
        { id: 'it_2_chem2', title: 'Engineering Chemistry-II', credits: 3, type: 'Core' },
        { id: 'it_2_ed', title: 'Engineering Drawing', credits: 4, type: 'Core' },
        { id: 'it_2_cprog', title: 'C Programming', credits: 4, type: 'Core' },
        { id: 'it_2_comm', title: 'Professional Communication', credits: 2, type: 'Theory' }
      ],
      3: [
        { id: 'it_3_em3', title: 'Engineering Mathematics-III', credits: 4, type: 'Core' },
        { id: 'it_3_dsa', title: 'Data Structures and Analysis', credits: 4, type: 'Core' },
        { id: 'it_3_dbms', title: 'Database Management Systems', credits: 4, type: 'Core' },
        { id: 'it_3_pc', title: 'Principle of Communications', credits: 3, type: 'Core' },
        { id: 'it_3_ptp', title: 'Paradigms and Computer Programming', credits: 3, type: 'Core' }
      ],
      4: [
        { id: 'it_4_em4', title: 'Engineering Mathematics-IV', credits: 4, type: 'Core' },
        { id: 'it_4_cn', title: 'Computer Networks', credits: 4, type: 'Core' },
        { id: 'it_4_os', title: 'Operating Systems', credits: 4, type: 'Core' },
        { id: 'it_4_coa', title: 'Computer Organization & Architecture', credits: 3, type: 'Core' },
        { id: 'it_4_at', title: 'Automata Theory', credits: 3, type: 'Theory' }
      ],
      5: [
        { id: 'it_5_ip', title: 'Internet Programming', credits: 4, type: 'Core' },
        { id: 'it_5_cns', title: 'Cryptography & Network Security', credits: 4, type: 'Core' },
        { id: 'it_5_ee', title: 'Entrepreneurship & E-business', credits: 3, type: 'Core' },
        { id: 'it_5_se', title: 'Software Engineering', credits: 4, type: 'Core' }
      ],
      6: [
        { id: 'it_6_dmbi', title: 'Data Mining & Business Intel', credits: 4, type: 'Core' },
        { id: 'it_6_wt', title: 'Web X.0', credits: 4, type: 'Core' },
        { id: 'it_6_wn', title: 'Wireless Networks', credits: 3, type: 'Core' },
        { id: 'it_6_ai', title: 'Artificial Intelligence', credits: 4, type: 'Core' }
      ],
      7: [
        { id: 'it_7_ea', title: 'Enterprise Network Design', credits: 4, type: 'Core' },
        { id: 'it_7_is', title: 'Infrastructure Security', credits: 4, type: 'Core' },
        { id: 'it_7_stqa', title: 'Software Testing & QA', credits: 3, type: 'Theory' },
        { id: 'it_7_proj1', title: 'Major Project I', credits: 3, type: 'Practical' }
      ],
      8: [
        { id: 'it_8_bda', title: 'Big Data Analytics', credits: 4, type: 'Core' },
        { id: 'it_8_ioe', title: 'Internet of Everything', credits: 4, type: 'Core' },
        { id: 'it_8_proj2', title: 'Major Project II', credits: 6, type: 'Practical' }
      ]
    }
  },
  CS: {
    id: 'CS',
    title: 'Computer Engineering',
    icon: '⚙️',
    semesters: {
      1: [ { id: 'cs_1_em1', title: 'Engineering Mathematics-I', credits: 4, type: 'Core' } ],
      2: [ { id: 'cs_2_em2', title: 'Engineering Mathematics-II', credits: 4, type: 'Core' } ],
      3: [ { id: 'cs_3_ds', title: 'Data Structures', credits: 4, type: 'Core' }, { id: 'cs_3_cg', title: 'Computer Graphics', credits: 3, type: 'Core' } ],
      4: [ { id: 'cs_4_aoa', title: 'Analysis of Algorithms', credits: 4, type: 'Core' } ],
      5: [ { id: 'cs_5_tcs', title: 'Theory of Computer Science', credits: 4, type: 'Core' } ],
      6: [ { id: 'cs_6_spcc', title: 'System Programming & Compiler', credits: 4, type: 'Core' } ],
      7: [ { id: 'cs_7_mcc', title: 'Mobile Computing', credits: 4, type: 'Core' } ],
      8: [ { id: 'cs_8_hmi', title: 'Human Machine Interaction', credits: 4, type: 'Core' } ]
    }
  },
  AIML: {
    id: 'AIML',
    title: 'AI & Data Science',
    icon: '🧠',
    semesters: {
      1: [ { id: 'ai_1_em1', title: 'Engineering Mathematics-I', credits: 4, type: 'Core' } ],
      2: [ { id: 'ai_2_em2', title: 'Engineering Mathematics-II', credits: 4, type: 'Core' } ],
      3: [ { id: 'ai_3_dsa', title: 'Data Structures', credits: 4, type: 'Core' } ],
      4: [ { id: 'ai_4_ml', title: 'Machine Learning Fundamentals', credits: 4, type: 'Core' } ],
      5: [ { id: 'ai_5_dl', title: 'Deep Learning', credits: 4, type: 'Core' } ],
      6: [ { id: 'ai_6_nlp', title: 'Natural Language Processing', credits: 4, type: 'Core' } ],
      7: [ { id: 'ai_7_cv', title: 'Computer Vision', credits: 4, type: 'Core' } ],
      8: [ { id: 'ai_8_rl', title: 'Reinforcement Learning', credits: 4, type: 'Core' } ]
    }
  }
}
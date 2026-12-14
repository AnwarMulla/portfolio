import { Award } from 'lucide-react';

const educationData = [
  {
    degree: 'Bachelor of Engineering (B.E.)',
    institute: 'BVVS Bagalkot',
    board: 'VTU Belagavi',
    year: '2023',
    score: '72.3%',
    coursework: ['Data Structures', 'OOP', 'DBMS', 'Web Development', 'Software Engineering'],
  },
  {
    degree: 'Higher Secondary (H.S.C)',
    institute: 'T.I.P.S.C Vijayapura',
    board: 'Karnataka State Board',
    year: '2019',
    score: '83.67%',
    coursework: ['Physics', 'Chemistry', 'Mathematics', 'Computer Science'],
  },
  {
    degree: 'Secondary School (S.S.C)',
    institute: 'M.D.M.R.S Lachyan',
    board: 'Karnataka State Board',
    year: '2017',
    score: '83.68%',
    coursework: ['Mathematics', 'Science', 'English', 'Information Technology'],
  },
];

function Education() {
  return (
    <section className="section" id="education">
      <div className="container">
        <div className="section-head" data-reveal>
          <span className="section-kicker"><i>06</i> Education</span>
          <h2 className="section-title">The <em>foundation.</em></h2>
          <p className="section-sub">
            Formal training in computer science, followed by a lot of deliberate practice in
            real codebases.
          </p>
        </div>

        <div className="edu-grid">
          {educationData.map((item, index) => (
            <article
              className="edu-card"
              key={item.degree}
              data-reveal
              style={{ '--delay': `${index * 90}ms` }}
            >
              <div className="edu-top">
                <span className="edu-year">{item.year}</span>
                <span className="edu-score">
                  <Award size={11} />
                  {item.score}
                </span>
              </div>

              <h3 className="edu-degree">{item.degree}</h3>
              <p className="edu-institute">{item.institute}</p>
              <p className="edu-board">{item.board}</p>

              <div className="edu-coursework">
                {item.coursework.map((course) => (
                  <span key={course}>{course}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;

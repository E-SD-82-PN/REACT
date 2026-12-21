import Grade from './Grade.jsx';
import './Student.css';

const Student = ({ student }) => {
  const { firstName, lastName, age, course, city, picture, gpa, graduate } = student;
  const fullName = `${firstName} ${lastName}`;

  return (
    <article className="student-card">
      <img className="student-card__img" src={picture} alt={fullName} />
      <h2 className="student-card__name">{fullName}</h2>
      <span className="student-card__badge">{course}</span>

      {graduate ? (
        <p className="status status--graduated">🎓 Graduated</p>
      ) : (
        <p className="status status--enrolled">📚 Actively enrolled</p>
      )}

      <ul className="student-card__details">
        <li>
          <span className="student-card__label">Age</span>
          <span>{age}</span>
        </li>
        <li>
          <span className="student-card__label">City</span>
          <span>{city}</span>
        </li>
        <li>
          <span className="student-card__label">GPA</span>
          <span>{gpa}</span>
        </li>
        <li>
          <span className="student-card__label">Grade</span>
          <Grade gpa={gpa} />
        </li>
      </ul>
    </article>
  );
};

export default Student;

import Grade from './Grade.jsx';
import './Student.css';

const studentData = {
  firstName: 'Testy',
  lastName: 'McTest',
  age: 42,
  course: 'Web Development',
  city: 'Berlin',
  picture: 'https://randomuser.me/api/portraits/men/1.jpg',
  gpa: 50,
  graduate: false,
};

const Student = () => {
  const fullName = `${studentData.firstName} ${studentData.lastName}`;

  return (
    <article className="student-card">
      <img className="student-card__img" src={studentData.picture} alt={fullName} />
      <h2 className="student-card__name">{fullName}</h2>
      <span className="student-card__badge">{studentData.course}</span>

      {studentData.graduate ? (
        <p className="status status--graduated">🎓 Graduated</p>
      ) : (
        <p className="status status--enrolled">📚 Actively enrolled</p>
      )}

      <ul className="student-card__details">
        <li>
          <span className="student-card__label">Age</span>
          <span>{studentData.age}</span>
        </li>
        <li>
          <span className="student-card__label">City</span>
          <span>{studentData.city}</span>
        </li>
        <li>
          <span className="student-card__label">GPA</span>
          <span>{studentData.gpa}</span>
        </li>
        <li>
          <span className="student-card__label">Grade</span>
          <Grade gpa={studentData.gpa} />
        </li>
      </ul>
    </article>
  );
};

export default Student;

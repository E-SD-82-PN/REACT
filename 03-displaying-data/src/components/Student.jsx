import './Student.css';

const studentData = {
  id: 1,
  firstName: 'Testy',
  lastName: 'McTest',
  age: 42,
  course: 'Web Development',
  city: 'Berlin',
  picture: 'https://randomuser.me/api/portraits/men/1.jpg',
};

const Student = () => {
  const fullName = `${studentData.firstName} ${studentData.lastName}`;

  return (
    <article className="student-card">
      <img className="student-card__img" src={studentData.picture} alt={fullName} />
      <h2 className="student-card__name">{fullName}</h2>
      <span className="student-card__badge">{studentData.course}</span>
      <ul className="student-card__details">
        <li>
          <span className="student-card__label">ID</span>
          <span>#{studentData.id}</span>
        </li>
        <li>
          <span className="student-card__label">Age</span>
          <span>{studentData.age}</span>
        </li>
        <li>
          <span className="student-card__label">City</span>
          <span>{studentData.city}</span>
        </li>
      </ul>
    </article>
  );
};

export default Student;

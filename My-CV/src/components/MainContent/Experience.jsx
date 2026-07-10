export default function Experience() {
  const experiences = [
    { title: "Content Leader", company: "Công ty Công nghệ NTD Tech", time: "2023 - Nay" },
    { title: "Content Executive", company: "Agency NDS", time: "2019 - 2023" }
  ];

  return (
    <section>
      <h2 style={{ borderBottom: '2px solid #4a3737', paddingBottom: '5px' }}>Kinh nghiệm làm việc</h2>
      {experiences.map((exp, index) => (
        <div key={index} style={{ marginBottom: '20px' }}>
          <h3 style={{ margin: '5px 0' }}>{exp.title}</h3>
          <p style={{ fontStyle: 'italic', color: '#666' }}>{exp.company} | {exp.time}</p>
        </div>
      ))}
    </section>
  );
}
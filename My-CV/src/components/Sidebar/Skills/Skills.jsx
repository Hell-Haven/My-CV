import './Skills.css';

export default function Skills() {
  const skillsList = [
    "Kỹ năng giao tiếp",
    "Kỹ năng làm việc nhóm",
    "Kỹ năng giải quyết vấn đề",
    "Kỹ năng quản lý thời gian",
    "Kỹ năng tin học",
    "Kỹ năng ngoại ngữ"
  ];

  return (
    <div className="skills-section">
      <div className="section-header">
        <span className="title-bg">Kỹ năng</span>
        <div className="line"></div>
      </div>
      
      <ul className="skills-list">
        {skillsList.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </div>
  );
}
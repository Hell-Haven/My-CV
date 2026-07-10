import './Profile.css';

export default function Profile() {
  return (
    <div className="profile">
      {/* Hãy đặt ảnh của bạn vào public/avatar.png */}
      <img src="https://tse3.mm.bing.net/th/id/OIP.r6IRsbSm7IjvQ1_cpf0lIgHaJ1?r=0&pid=Api&P=0&h=180" alt="Võ Công Trí" className="avatar-img" />
      <h2>Võ Công Trí</h2>
      <p>Kỹ sư phần mềm</p>
    </div>
  );
}
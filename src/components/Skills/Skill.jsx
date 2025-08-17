import React from 'react'
import './Skill.css'

const images = [
    {
        src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQChl3FkpuPFwlR4wnK2ptXXUi9VtAYOklqA&s",
        alt: "MongoDB Logo",
        label: "MongoDB"
    },
    {
        src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRYHYVMzKeuj2iOkMz4Qb7scDzXp6ChkP1yA&s",
        alt: "Express Logo",
        label: "Express.js"
    }
    ,
    {
        src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjYtWv0OjDfryUje8aXchgApGzly1v1R45BQ&s",
        alt: "React Logo",
        label: "React.js"
    }
    ,
    {
        src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmNDptlnKmJye3a0T37snL0lb_cHvKYMZqzQ&s",
        alt: "Node Logo",
        label: "Node.js"
    }
];





const Skill = () => {
  return (
    <div id="skills" className="skills-section">
      <h1 className="heading">Skills</h1>

     <div className="img-container-wrapper">

  <div className="img-container">
    {images.map((img, index) => (
      <div className="image-wrapper" key={index}>
        <img src={img.src} alt={img.alt} />
        <span className="hover-text">{img.label}</span>
      </div>
    ))}
  </div>
</div>
    </div>
  );
};

export default Skill;



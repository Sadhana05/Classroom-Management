import React from 'react';
import "./testimonials.css";

const Testimonials = () => {
  const testimonialsData = [
     {
      id: 1,
      name: "John Doe",
      position: "Student",
      message: "This platform helped me learn so effectively. The courses are amazing and the instructors are top-notch.",
      image: "https://tse4.mm.bing.net/th?id=OIP.nMBxS0yQcyVfKAtCEnCBtgHaIA&pid=Api&P=0&h=180",
     },

     {
      id: 2,
      name: "Jane Smith",
      position: "Student",
      message: "I've learned more here than in any other place. The intractive lessons and quizzes make learing enjoyable.",
      image: "https://tse4.mm.bing.net/th?id=OIP.dQKmLGYl3kucD13lv2QOuAHaJQ&pid=Api&P=0&h=180",
     },

      {
        id: 3,
        name: "James Brown",
        position: "Student",
        message: "I've been able to learn so much and improve my skills. I'm so grateful for this platform.",
        image: "https://tse3.mm.bing.net/th?id=OIP.ilnLtTNKQcLXCQdkOoksZwAAAA&pid=Api&P=0&h=180",
      },
     
      {
        id: 4,
        name: "Jane Smith",
        position: "Student",
        message: "I've learned more here than in any other place. The intractive lessons and quizzes make learing enjoyable.",
        image: "https://tse4.mm.bing.net/th?id=OIP.KF4yUEnxCE4QAUsg_hrUgwHaHa&pid=Api&P=0&h=180"
       },
    ];
  return (
    <section className="testimonials">
      <h2>What our students say</h2>
      <div className="testimonials-cards">
        {
          testimonialsData.map((e)=>(
            <div className="testimonial-card" key={e.id}>
              <div className="student-image">
                <img src={e.image} alt="" />
              </div>
              <p className="message">{e.message}</p>
              <div className="info">
                <p className="name">{e.name}</p>
                <p className="position">{e.position}</p>
              </div>
            </div>
          ))
        }

      </div>
    </section>
  )
}

export default Testimonials;
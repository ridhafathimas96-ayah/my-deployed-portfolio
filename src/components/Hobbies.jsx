import React from "react";

const Hobbies = () => {
  const hobbies = [
    { title: "Photography", description: "I love capturing moments with my camera." },
    { title: "Reading", description: "Books help me relax and learn new things." },
    { title: "Gaming", description: "I enjoy strategy and adventure games." },
    { title: "Cooking", description: "Experimenting with recipes is fun!" }
  ];

  return (
    <section className="section">
      <h2>My Hobbies</h2>
      <div className="hobby-list">
        {hobbies.map((hobby, index) => (
          <div key={index} className="hobby-card">
            <h3>{hobby.title}</h3>
            <p>{hobby.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Hobbies;
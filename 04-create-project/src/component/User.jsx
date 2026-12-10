import React from 'react';
import Card from './Card';

const User = () => {

  const jobs = [
    {
      id: 1,
      company: "Amazon",
      logo: "https://i.pinimg.com/1200x/3a/b5/92/3ab592044ca880f91e97773f739d8398.jpg",
      posted: "5 days ago",
      position: "Senior UI/UX Designer",
      type: "Part Time",
      level: "Senior Level",
      salary: "$120/hr",
      location: "Remote, India",
    },
    {
      id: 2,
      company: "Google",
      logo: "https://i.pinimg.com/736x/45/20/dd/4520ddfc56208707045c56232e946f7f.jpg",
      posted: "2 days ago",
      position: "Frontend Developer",
      type: "Full Time",
      level: "Mid Level",
      salary: "$100/hr",
      location: "Bangalore, India",
    },
    {
      id: 3,
      company: "Microsoft",
      logo: "https://i.pinimg.com/736x/f1/93/74/f19374abb5f6c89476c077776a8f7f39.jpg",
      posted: "1 day ago",
      position: "React Developer",
      type: "Full Time",
      level: "Senior Level",
      salary: "$110/hr",
      location: "Remote",
    },
    {
      id: 4,
      company: "Netflix",
      logo: "https://i.pinimg.com/1200x/8c/74/0b/8c740bc13bd5a0a19c24d28dff98cbdd.jpg",
      posted: "3 days ago",
      position: "Product Designer",
      type: "Part Time",
      level: "Mid Level",
      salary: "$90/hr",
      location: "Mumbai, India",
    },
    {
      id: 5,
      company: "Apple",
      logo: "https://i.pinimg.com/736x/60/6b/c0/606bc0717982547e555a514b479365a0.jpg",
      posted: "4 days ago",
      position: "iOS Developer",
      type: "Full Time",
      level: "Senior Level",
      salary: "$130/hr",
      location: "Remote, India",
    },
    {
      id: 6,
      company: "Meta",
      logo: "https://i.pinimg.com/236x/79/9e/5f/799e5fdeee5d841eef36cc853bad548b.jpg",
      posted: "6 days ago",
      position: "UI Designer",
      type: "Part Time",
      level: "Junior Level",
      salary: "$75/hr",
      location: "Hyderabad, India",
    },
    {
      id: 7,
      company: "Adobe",
      logo: "https://i.pinimg.com/736x/4c/da/0b/4cda0b662effeca9c714884a3bc47ce1.jpg",
      posted: "2 days ago",
      position: "Graphic Designer",
      type: "Full Time",
      level: "Mid Level",
      salary: "$85/hr",
      location: "Delhi, India",
    },
    {
      id: 8,
      company: "Spotify",
      logo: "https://i.pinimg.com/1200x/14/8b/28/148b28a3992349e8db92184c65d24bbd.jpg",
      posted: "7 days ago",
      position: "Backend Developer",
      type: "Full Time",
      level: "Senior Level",
      salary: "$115/hr",
      location: "Remote",
    },
    {
      id: 9,
      company: "Tesla",
      logo: "https://i.pinimg.com/736x/df/00/b1/df00b1d8590dba5b570420e96809b5c6.jpg",
      posted: "3 days ago",
      position: "Software Engineer",
      type: "Full Time",
      level: "Mid Level",
      salary: "$105/hr",
      location: "Pune, India",
    },
    {
      id: 10,
      company: "IBM",
      logo: "https://i.pinimg.com/236x/5d/81/58/5d8158dd3f293036543580e682b33bbd.jpg",
      posted: "1 day ago",
      position: "Data Analyst",
      type: "Part Time",
      level: "Junior Level",
      salary: "$70/hr",
      location: "Remote, India",
    },
  ];

  return (
    <div className="parent">

      {jobs.map((elm) => {
        return <Card key={elm.id} job={elm} />;
      })}

    </div>
  );
};

export default User;
import react from 'react'
import './App.css'
import Section1 from './component/Section1/Section1'
import Section2 from './component/Section2/Section2'
import Section3 from './component/Section3/Section3';

function App() {
  // data.js  (or inside same file)

 const users = [
  {
    id: 1,
    title: "Young Professionals",
    description: "Tech-savvy individuals looking for smart digital banking solutions.",
    status: "Satisfied",
    image: "https://i.pinimg.com/736x/6e/41/ac/6e41ac6f1b3afc59fb5d6099ce9bf374.jpg",
  },
  {
    id: 2,
    title: "Business Owners",
    description: "Entrepreneurs managing daily transactions and payroll digitally.",
    status: "Growing",
    image: "https://images.unsplash.com/photo-1556740749-887f6717d7e4",
  },
  {
    id: 3,
    title: "Students",
    description: "Students who prefer easy mobile banking and low fees.",
    status: "Active",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
  },
  {
    id: 4,
    title: "Freelancers",
    description: "Remote workers handling international payments online.",
    status: "Premium",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf",
  },
  {
    id: 5,
    title: "Senior Citizens",
    description: "Simple and secure banking for everyday needs.",
    status: "Trusted",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
  },
];

  return (
     <div className="min-h-screen bg-gray-200 flex items-center justify-center  p-12">
      
      {/* White Card Container */}
      <div className="w-full max-w-6xl  flex flex-col justify-between">
        
        <Section1 users={users} />
        <Section2 />
        <Section3 />
      </div>

    </div>
  );
}

export default App

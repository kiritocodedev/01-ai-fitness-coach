

import { useState } from 'react';
import StatCard from "./StatCard";
import './App.css';

function App() {
const [protein, setProtein] = useState(160);
const proteinGoal = 180;
const progress = Math.round((protein / proteinGoal) * 100);
const [water, setWater] = useState(3500);
const [steps, setSteps] = useState(10000);

  return (
    <div className="App">
      
    <h1>AI FITNESS COACH</h1>
  
    <h2>Today's Progress</h2>
    <StatCard
  title="Protein"
  value={protein}
  unit="g"
  buttonText="Add 20g Protein"
  onClick={()=>setProtein(protein +20)}
  />
  <p>Progress: {progress}%</p>
  <StatCard
  title="Water"
  value={water}
  unit="ml"
  buttonText="Add 500ml water"
  onClick={()=>setWater(water+500)}
  />
  < StatCard
  title="Steps"
  value={steps}
  unit="steps"
  buttonText="Add 1000 steps"
  onClick={()=>setSteps(steps+1000)}
  />
    
  </div>
  );
}

export default App;
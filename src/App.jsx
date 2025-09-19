import { Suspense } from 'react';
import './App.css';
import Countries from './componet/Countries/Countries';


const countrisePromise = fetch('https://openapi.programming-hero.com/api/all')
.then((res) => res.json());

function App() {
  return (
    <>
    <Suspense fallback ={<p>Data loading....</p>}>
        <Countries countrisePromise ={countrisePromise}></Countries>
    </Suspense>
    </>
  );
}

export default App;

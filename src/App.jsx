// import { useState } from "react"
// import Btn from "./components/Btn"

// function App(){
//   const [mount , setMount] = useState(true)
//   return (
//     <>
//     <h1>Hello world</h1>
//     <button onClick={()=>setMount(!mount)}>Button component {mount ? 'unmount' : 'mount'}</button>
//     {/* {mount ? <Btn/> : null} */}
//     {mount && <Btn/>}
//     </>
//   )
// }

// export default App


// // use effect



// import React, { useEffect, useState } from 'react'

// const App = () => {
//   const [users , setUsers] = useState(null);
//   const [loading , setLoading] = useState(true);
//   const [error , setError] = useState(false);
//   useEffect(() => {
//     fetch('https://jsonplaceholder.typicode.com/users')
//       .then(res => res.json())
//       .then(res => {
//         console.log(res);
//         setUsers(res)
//       })
//       .catch((err) => {
//         console.log(err);
//         setError(true)

//       }).finally(()=>{
//         setLoading(false)
//       })
//   }, [])
//   return (
//     <>
//       <h1>Hello world</h1>
//       {loading && <h1>Loading...</h1>}
//       {error && <h1>Error occured.</h1>}
//       {users && users.map(item => {
//         return <h3 key={item.id}>{item.name}</h3>
//       })}
// {/* 
//       {loading ? <h1>Loading...</h1> : null}
//       {error ? <h1>Error occured.</h1> : null}
//       {users ? users.map(item => {
//         return <h3 key={item.id}>{item.name}</h3>
//       // }) : null} */}

//     </>
//   )
// }

// export default App


// falsy values in js

// '' , 0 , null , undefined , false



// import React, { useEffect, useState } from 'react'

// const App = () => {
//   const [product, setProduct] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(false);

//   useEffect(() => {
//     fetch('https://fakestoreapi.com/products')
//       .then(res => res.json())
//       .then((res) => {
//         console.log(res);
//         setProduct(res)

//       })
//       .catch((err) => {
//         console.log(err);
//         setError(true)

//       }).finally(() => {
//         setLoading(false);
//       })
//   }, [])
//   return (
//     <>
//     {loading && <h1>Loading...</h1>}
//     {error && <h1>error occured...</h1>}
//     {product && product.map(item => {
//       return <div key={item.id}>

//         <h1>{item.title}</h1>
//         <hr/>
//       </div>
//     })}
//     <div>App</div>
//     </>
//   )
// }

// export default App

// import "./index.css";
// import axios from 'axios'
// import React, { useEffect, useRef, useState } from 'react'
// import shuffleArray from 'shuffle-array';

// const App = () => {
//   const [question, setQuestion] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(false);
//   const [index, setIndex] = useState(0);
//   const [result, setResult] = useState(false);
//   const [marks, setMarks] = useState(0)


//   const input = useRef([]);
//   useEffect(() => {
//     axios('https://the-trivia-api.com/v2/questions')
//       .then(res => {
//         console.log(res.data);
//         setQuestion(res.data)

//       }).catch((err) => {
//         console.log(err);
//         setError(true)

//       }).finally(() => {
//         setLoading(false)
//       })
//   }, [])


//   // next question

//   const nextQuestion = () => {
//     const selectedOption = input.current.find(item => item && item.checked);
//     console.log(selectedOption.value);
//     console.log(question[index].correctAnswer);

//     question[index].correctAnswer === selectedOption.value ? setMarks(marks + 10) : null
    

//     index < 9 ? setIndex(index + 1) : setResult(true)
//   }
//   return (
//     <>
//       <h1>Quiz App {marks}</h1>
//       {loading && <h1>Loading...</h1>}
//       {error && <h1>Error occured</h1>}
//       {result && <h1>You got  {marks} / 100</h1>}
//       {question && !result && <div className="question" key={question[index].id}>
//         <h1>Q{index + 1}: {question[index].question.text}</h1>
//         {shuffleArray([...question[index].incorrectAnswers, question[index].correctAnswer]).map((item, index) => {
//           return <div key={`option${index}`}>
//             <input type="radio" name='question' value={item} id={index} ref={el => input.current[index] = el} />
//             <label htmlFor={index}>{item}</label>
//           </div>
//         })}
//         <br /><br />
//         <button onClick={nextQuestion}>Next</button>
//       </div>}
//     </>
//   )
// }

// export default App



// vercel ka uper react + vite app kaisa deploy krskta hain










//chat gpt vesion

import axios from "axios";
import React, { useEffect, useRef, useState } from "react";
import shuffleArray from "shuffle-array";
import "./index.css";

const App = () => {
  const [question, setQuestion] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [index, setIndex] = useState(0);
  const [result, setResult] = useState(false);
  const [marks, setMarks] = useState(0);

  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);

  useEffect(() => {
    axios("https://the-trivia-api.com/v2/questions")
      .then((res) => setQuestion(res.data))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  const handleSelect = (option) => {
    if (answered) return;
    setSelected(option);
  };

  const nextQuestion = () => {
    if (!selected) {
      alert("Please select an option!");
      return;
    }

    const correct = question[index].correctAnswer;

    if (selected === correct) {
      setMarks((prev) => prev + 10);
    }

    setAnswered(true);

    setTimeout(() => {
      setSelected(null);
      setAnswered(false);

      if (index < 9) {
        setIndex(index + 1);
      } else {
        setResult(true);
      }
    }, 800);
  };

  if (loading) return <h2 className="loading">Loading...</h2>;
  if (error) return <h2 className="error">Error occurred</h2>;

  const current = question[index];

  const options = shuffleArray([
    ...current.incorrectAnswers,
    current.correctAnswer,
  ]);

  const progress = ((index + 1) / 10) * 100;

  return (
    <div className="quiz-card">
      <h1 className="title">🧠 Pro Quiz App</h1>

      <div className="score">Score: {marks}</div>

      {/* Progress Bar */}
      <div className="progress-bar">
        <div style={{ width: `${progress}%` }}></div>
      </div>

      {result ? (
        <div className="result">
          <h1>🎉 Quiz Completed</h1>
          <h2>You scored {marks} / 100</h2>
        </div>
      ) : (
        <div className="question">
          <div className="question-number">
            Question {index + 1} / 10
          </div>

          <h2>{current.question.text}</h2>

          <div className="options">
            {options.map((item, i) => {
              const isCorrect = item === current.correctAnswer;
              const isSelected = item === selected;

              let className = "option";

              if (answered) {
                if (isCorrect) className += " correct";
                else if (isSelected) className += " wrong";
              } else if (isSelected) {
                className += " selected";
              }

              return (
                <div
                  key={i}
                  className={className}
                  onClick={() => handleSelect(item)}
                >
                  {item}
                </div>
              );
            })}
          </div>

          <button onClick={nextQuestion}>
            {index === 9 ? "Finish Quiz" : "Next Question"}
          </button>
        </div>
      )}
    </div>
  );
};

export default App;
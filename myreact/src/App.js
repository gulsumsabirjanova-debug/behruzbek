
import { useState } from 'react';
import './App.css';

//2

function App() {
  const [rang,setRang] = useState("blue")
  function rangniAlmashtir() {
    setRang(rang === "blue" ? "red" : "blue");
  }
  return (
    <div style={{Backgroundcolor:rang,padding:"40px"}}>
<h1 >Fon rangi:{rang}</h1>
<button onClick={rangniAlmashtir}>rangni almashtir</button>
    </div>
  )
}



 function   App() {
  const [text, setText] = useState("Boshlang'ich matn");

  return (
    <>
      <h1>{text}</h1>

      <button onClick={() => setText("Birinchi matn")}>1-tugma</button>
      <button onClick={() => setText("Ikkinchi matn")}>2-tugma</button>
    </>
  );
}
//3

 function App() {
  const [password] = useState("123456");
  const [show, setShow] = useState(false);

  return (
    <>
      <h2>{show ? password : "********"}</h2>

      <button onClick={() => setShow(!show)}>
        Korsat/Yashir
      </button>
    </>
  );
}
//4


 function App() {
  const [text, setText] = useState("Salom");

  const toggle = () => {
    setText(text === "Salom" ? "Hello" : "Salom");
  };

  return (
    <>
      <h1>{text}</h1>
      <button onClick={toggle}>Almashtir</button>
    </>
  );
}


//5
 function App() {
  const [text, setText] = useState("frontend");

  const toggleCase = () => {
    setText(text === "frontend" ? "FRONTEND" : "frontend");
  };

  return (
    <>
      <h1>{text}</h1>
      <button onClick={toggleCase}>Toggle Case</button>
    </>
  );
}


//6
 function App() {
  const [text, setText] = useState("frontend");

  const toggleCase = () => {
    setText(text === "frontend" ? "FRONTEND" : "frontend");
  };

  return (
    <>
      <h1>{text}</h1>
      <button onClick={toggleCase}>Toggle Case</button>
    </>
  );
}
//7
 function App() {
  const [size, setSize] = useState("100px");

  const toggleSize = () => {
    setSize(size === "100px" ? "200px" : "100px");
  };

  return (
    <>
      <div 
        style={{
          width: size,
          height: size,
          background: "lightgreen",
          transition: "0.3s"
        }}
      ></div>

      <button onClick={toggleSize}>Hajmni o'zgartir</button>
    </>
  );
}
//8
 function App() {
  const [label, setLabel] = useState("Yoqish");

  const toggleText = () => {
    setLabel(label === "Yoqish" ? "O'chirish" : "Yoqish");
  };

  return (
    <>
      <button onClick={toggleText}>{label}</button>
    </>
  );
}

export default App;

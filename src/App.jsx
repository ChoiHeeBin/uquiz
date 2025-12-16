import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Quiz from "./pages/Quiz";
import Result from "./pages/Result";


function App() {
return (
<BrowserRouter>
<Routes>
<Route path="/" element={<Home />} />
<Route path="/quiz/:nickname" element={<Quiz />} />
<Route path="/results/:nickname" element={<Result />} />
</Routes>
</BrowserRouter>
);
}


export default App;
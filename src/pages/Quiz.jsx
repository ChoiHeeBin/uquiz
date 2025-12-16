import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import questions from "../data/questions.json";


function Quiz() {
const { nickname } = useParams();
const navigate = useNavigate();


const [currentIndex, setCurrentIndex] = useState(0);
const [selectedOption, setSelectedOption] = useState(null);
const [score, setScore] = useState(0);


const currentQuestion = questions[currentIndex];


const nextQuestion = () => {
if (selectedOption === null) {
alert("선택지를 선택해주세요.");
return;
}


if (selectedOption === currentQuestion.answer) {
setScore(prev => prev + 1);
}


if (currentIndex === questions.length - 1) {
navigate(`/results/${nickname}`, {
state: { score: score + (selectedOption === currentQuestion.answer ? 1 : 0) }
});
} else {
setCurrentIndex(prev => prev + 1);
setSelectedOption(null);
}
};


return (
<div>
<h2>{currentQuestion.question}</h2>
{currentQuestion.options.map((opt, idx) => (
<button
key={idx}
onClick={() => setSelectedOption(idx)}
style={{ background: selectedOption === idx ? "#ddd" : "#fff" }}
>
{opt}
</button>
))}
<br />
<button onClick={nextQuestion}>다음</button>
</div>
);
}


export default Quiz;
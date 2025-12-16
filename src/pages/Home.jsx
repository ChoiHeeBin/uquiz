import { useState } from "react";
import { useNavigate } from "react-router-dom";


function Home() {
const [nickname, setNickname] = useState("");
const navigate = useNavigate();


const startQuiz = () => {
if (!nickname.trim()) {
alert("닉네임을 입력해주세요.");
return;
}
navigate(`/quiz/${nickname}`);
};


return (
<div>
<h1>UQuiz</h1>
<input
value={nickname}
onChange={e => setNickname(e.target.value)}
placeholder="닉네임 입력"
/>
<button onClick={startQuiz}>시작하기</button>
</div>
);
}


export default Home;